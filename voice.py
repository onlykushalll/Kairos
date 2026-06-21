"""
voice.py — Voice input/output for Jarvis.

STT: Groq Whisper (cloud, free, fastest in world)
TTS: Hybrid (Online edge-tts 'en-GB-RyanNeural' Jarvis voice | Offline PocketTTS lazy fallback)
Recording: sounddevice (microphone capture, no PyAudio needed)

Usage:
  from voice import VoiceInput, VoiceOutput
  mic = VoiceInput()
  speaker = VoiceOutput()

  text = mic.listen()           # push-to-talk: Enter to start, Enter to stop
  speaker.speak("Hello Kushal") # async TTS playback
"""

import os
import logging
import asyncio
import tempfile
import threading
import time
import re
from typing import Optional

logger = logging.getLogger(__name__)

# ── Check dependencies ────────────────────────────────────────────────────────
try:
    import sounddevice as sd
    import soundfile as sf
    import numpy as np
    SOUNDDEVICE_AVAILABLE = True
except ImportError:
    SOUNDDEVICE_AVAILABLE = False
    logger.warning("[Voice] sounddevice/soundfile not available — mic input disabled")

try:
    import edge_tts
    EDGETTS_AVAILABLE = True
except ImportError:
    EDGETTS_AVAILABLE = False
    logger.warning("[Voice] edge-tts not available — online TTS disabled")

try:
    import piper
    PIPER_AVAILABLE = True
except ImportError:
    PIPER_AVAILABLE = False
    logger.warning("[Voice] piper-tts not installed — offline TTS disabled. Run: pip install piper-tts")

try:
    import playsound
    PLAYSOUND_AVAILABLE = True
except ImportError:
    PLAYSOUND_AVAILABLE = False


# ─── Voice Input (STT via Groq Whisper) ──────────────────────────────────────

class VoiceInput:
    SAMPLE_RATE   = 16000  # Whisper expects 16kHz
    CHANNELS      = 1      # mono
    MAX_DURATION  = 60     # seconds max recording

    def __init__(self):
        if not SOUNDDEVICE_AVAILABLE:
            raise RuntimeError("sounddevice not installed. Run: pip install sounddevice soundfile")

        groq_key = os.environ.get("GROQ_API_KEY", "")
        if not groq_key:
            raise RuntimeError("GROQ_API_KEY not set — needed for Whisper STT")

        from groq import Groq
        self.groq = Groq(api_key=groq_key)
        self._recording = False
        self._frames = []

    def listen(self) -> Optional[str]:
        """
        Push-to-talk recording.
        Press Enter to START recording, press Enter again to STOP.
        Returns transcribed text or None if empty/failed.
        """
        print("\n🎤 Press [Enter] to start recording...", end="", flush=True)
        input()  # wait for Enter

        return self.listen_after_start()

    def listen_after_start(self) -> Optional[str]:
        """Start recording immediately and wait for Enter to stop."""
        print("🔴 Recording... Press [Enter] to stop.", flush=True)
        self._frames = []
        self._recording = True

        # Start recording in background thread
        stop_event = threading.Event()
        record_thread = threading.Thread(
            target=self._record_audio,
            args=(stop_event,),
            daemon=True
        )
        record_thread.start()

        input()  # wait for second Enter
        stop_event.set()
        record_thread.join(timeout=3)
        self._recording = False

        if not self._frames:
            print("⚠️  No audio captured.")
            return None

        # Combine frames and transcribe
        audio_data = np.concatenate(self._frames, axis=0)
        duration = len(audio_data) / self.SAMPLE_RATE
        print(f"⏹️  Recorded {duration:.1f}s — transcribing...", flush=True)

        return self._transcribe(audio_data)

    def _record_audio(self, stop_event: threading.Event):
        """Record from microphone until stop_event is set."""
        def callback(indata, frames, time_info, status):
            if status:
                logger.warning(f"[Voice] Audio status: {status}")
            if not stop_event.is_set():
                self._frames.append(indata.copy())

        with sd.InputStream(
            samplerate=self.SAMPLE_RATE,
            channels=self.CHANNELS,
            dtype="float32",
            callback=callback
        ):
            while not stop_event.is_set():
                time.sleep(0.1)

    def _transcribe(self, audio_data: "np.ndarray") -> Optional[str]:
        """Send audio to Groq Whisper and return transcription."""
        # Save to temp WAV file
        with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
            tmp_path = tmp.name

        try:
            sf.write(tmp_path, audio_data, self.SAMPLE_RATE)

            with open(tmp_path, "rb") as f:
                result = self.groq.audio.transcriptions.create(
                    file=("audio.wav", f, "audio/wav"),
                    model="whisper-large-v3-turbo",  # fastest + best free Whisper
                    language="en",
                    response_format="text"
                )

            text = result.strip() if isinstance(result, str) else result.text.strip()
            if text:
                print(f"📝 You said: {text}")
                return text
            else:
                print("⚠️  Could not transcribe audio.")
                return None

        except Exception as e:
            logger.error(f"[Voice] Transcription failed: {e}")
            return None
        finally:
            try:
                os.unlink(tmp_path)
            except Exception:
                pass


# ─── Voice Output (Hybrid TTS Online/Offline Fallback) ──────────────────────

class VoiceOutput:
    # Fallback configuration
    ONLINE_VOICE = "en-GB-RyanNeural"  # Deep, clean British male voice (Jarvis style)
    ONLINE_RATE  = "+25%"              # Faster rate for energetic response

    # Class-level variables to share the loaded model and state across all instances
    _local_model_instance = None
    _local_model_loading = False
    _local_model_lock = threading.Lock()
    _current_session_id = 0

    def __init__(self, voice: Optional[str] = None):
        self.voice = voice
        self._speaking = False
        
        # Determine paths
        base_dir = os.path.dirname(os.path.abspath(__file__))
        self.ref_voice_path = os.path.join(base_dir, "models", "jarvis_ref.mp3")

        # ElevenLabs configuration
        self.api_keys = [k.strip() for k in os.environ.get("ELEVENLABS_KEYS", "").split(",") if k.strip()]
        self.current_key_idx = 0
        self.voice_id_cache = {}

        # Start loading local model in background if not already loaded or loading
        if PIPER_AVAILABLE:
            threading.Thread(target=self._init_local_model, daemon=True).start()

        logger.info("[Voice] Output initialized (Local Piper TTS Primary | ElevenLabs Voice Clone Fallback | Online edge-tts Fallback)")

    def _get_or_create_elevenlabs_voice(self, api_key: str) -> str:
        """Get the ID of the 'Jarvis' voice, or programmatically create it from jarvis_ref.mp3 if it doesn't exist."""
        if api_key in self.voice_id_cache:
            return self.voice_id_cache[api_key]

        import requests

        headers = {"xi-api-key": api_key}
        logger.info("[Voice] Querying ElevenLabs voices...")
        try:
            r = requests.get("https://api.elevenlabs.io/v1/voices", headers=headers, timeout=10)
            r.raise_for_status()
            voices_data = r.json()
            for voice_item in voices_data.get("voices", []):
                if voice_item.get("name") == "Jarvis":
                    voice_id = voice_item.get("voice_id")
                    self.voice_id_cache[api_key] = voice_id
                    logger.info(f"[Voice] Found existing ElevenLabs Jarvis voice: {voice_id}")
                    return voice_id
        except Exception as e:
            logger.warning(f"[Voice] Failed to query ElevenLabs voices: {e}")

        # If we got here, it doesn't exist, so upload it
        if not os.path.exists(self.ref_voice_path):
            raise FileNotFoundError(f"Reference voice not found at {self.ref_voice_path}. Cannot create ElevenLabs voice clone.")

        logger.info("[Voice] Programmatically creating ElevenLabs Jarvis voice clone from local reference audio...")
        try:
            with open(self.ref_voice_path, "rb") as audio_file:
                files = {
                    "files": ("jarvis_ref.mp3", audio_file, "audio/mpeg")
                }
                data = {
                    "name": "Jarvis",
                    "description": "Custom cloned Jarvis voice"
                }
                r = requests.post("https://api.elevenlabs.io/v1/voices/add", headers=headers, data=data, files=files, timeout=30)
                r.raise_for_status()
                voice_id = r.json().get("voice_id")
                self.voice_id_cache[api_key] = voice_id
                logger.info(f"[Voice] Successfully cloned ElevenLabs Jarvis voice: {voice_id}")
                return voice_id
        except Exception as e:
            logger.error(f"[Voice] Failed to clone voice on ElevenLabs: {e}")
            raise

    def _generate_speech_elevenlabs(self, api_key: str, voice_id: str, text: str, output_path: str) -> bool:
        """Call ElevenLabs API to generate MP3 audio."""
        import requests

        headers = {
            "xi-api-key": api_key,
            "Content-Type": "application/json"
        }
        payload = {
            "text": text,
            "model_id": "eleven_monolingual_v1",
            "voice_settings": {
                "stability": 0.5,
                "similarity_boost": 0.75
            }
        }
        try:
            r = requests.post(
                f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}",
                headers=headers,
                json=payload,
                timeout=25
            )
            if r.status_code == 200:
                with open(output_path, "wb") as f:
                    f.write(r.content)
                return True
            else:
                logger.warning(f"[Voice] ElevenLabs API error {r.status_code}: {r.text}")
                return False
        except Exception as e:
            logger.warning(f"[Voice] ElevenLabs API call failed: {e}")
            return False

    def _play_elevenlabs_stream(self, api_key: str, voice_id: str, text: str) -> bool:
        """Stream raw PCM audio from ElevenLabs and play it instantly using sounddevice."""
        import requests

        headers = {
            "xi-api-key": api_key,
            "Content-Type": "application/json"
        }
        payload = {
            "text": text,
            "model_id": "eleven_monolingual_v1",
            "voice_settings": {
                "stability": 0.5,
                "similarity_boost": 0.75
            }
        }
        # Use pcm_24000 format for 24kHz 16-bit mono raw PCM streaming
        url = f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}/stream?output_format=pcm_24000"

        try:
            r = requests.post(url, headers=headers, json=payload, stream=True, timeout=10)
            if r.status_code != 200:
                logger.warning(f"[Voice] ElevenLabs stream API error {r.status_code}: {r.text}")
                return False

            import sounddevice as sd
            # Start RawOutputStream
            stream = sd.RawOutputStream(samplerate=24000, channels=1, dtype='int16')
            stream.start()

            for chunk in r.iter_content(chunk_size=4096):
                if chunk:
                    stream.write(chunk)

            stream.stop()
            stream.close()
            return True
        except Exception as e:
            logger.warning(f"[Voice] ElevenLabs streaming failed: {e}")
            return False

    @classmethod
    def stop_all(cls):
        """Stop all active speech playbacks immediately."""
        cls._current_session_id += 1
        try:
            import sounddevice as sd
            sd.stop()
        except Exception:
            pass

    def _split_into_sentences(self, text: str) -> list[str]:
        """Split text into sentences while merging common abbreviations to prevent weird pauses."""
        raw_sentences = re.split(r'(?<=[.!?])\s+', text)
        sentences = []
        current_sentence = ""
        for s in raw_sentences:
            s = s.strip()
            if not s:
                continue
            # Check for common abbreviations or numbers
            if (s.endswith(('Mr.', 'Mrs.', 'Dr.', 'Ms.', 'Vs.', 'vs.', 'i.e.', 'e.g.')) or 
                (len(s) <= 3 and not s.endswith(('.', '!', '?')))):
                current_sentence += " " + s
            else:
                if current_sentence:
                    sentences.append((current_sentence + " " + s).strip())
                    current_sentence = ""
                else:
                    sentences.append(s)
        if current_sentence:
            sentences.append(current_sentence.strip())
        return [s for s in sentences if s.strip()]

    def _init_local_model(self):
        """Load the local Jarvis voice model (Piper ONNX) and download from Hugging Face if missing."""
        if VoiceOutput._local_model_instance is not None:
            return

        with VoiceOutput._local_model_lock:
            # Check again under lock
            if VoiceOutput._local_model_instance is not None or VoiceOutput._local_model_loading:
                return
            VoiceOutput._local_model_loading = True

        try:
            if not PIPER_AVAILABLE:
                raise RuntimeError("piper-tts is not available for offline voice synthesis.")

            base_dir = os.path.dirname(os.path.abspath(__file__))
            model_path = os.path.join(base_dir, "models", "piper", "en", "en_GB", "jarvis", "medium", "jarvis-medium.onnx")
            config_path = os.path.join(base_dir, "models", "piper", "en", "en_GB", "jarvis", "medium", "jarvis-medium.onnx.json")

            # Download from Hugging Face if missing
            if not os.path.exists(model_path) or not os.path.exists(config_path):
                logger.info("[Voice] Piper Jarvis voice model not found locally. Downloading from Hugging Face...")
                from huggingface_hub import hf_hub_download
                
                os.makedirs(os.path.dirname(model_path), exist_ok=True)
                hf_hub_download(
                    repo_id='jgkawell/jarvis',
                    filename='en/en_GB/jarvis/medium/jarvis-medium.onnx',
                    local_dir=os.path.join(base_dir, "models", "piper"),
                    local_dir_use_symlinks=False
                )
                hf_hub_download(
                    repo_id='jgkawell/jarvis',
                    filename='en/en_GB/jarvis/medium/jarvis-medium.onnx.json',
                    local_dir=os.path.join(base_dir, "models", "piper"),
                    local_dir_use_symlinks=False
                )

            logger.info("[Voice] Loading local Jarvis voice model (Piper ONNX)...")
            from piper.voice import PiperVoice
            model = PiperVoice.load(model_path, config_path=config_path)

            # Warmup generation to compile engine caches
            try:
                list(model.synthesize("Warmup"))
                logger.info("[Voice] Piper local model warmup complete!")
            except Exception as e:
                logger.warning(f"[Voice] Warmup failed: {e}")

            VoiceOutput._local_model_instance = model
            logger.info("[Voice] Piper voice model loaded successfully.")
        except Exception as e:
            logger.error(f"[Voice] Failed to load local Piper model: {e}")
        finally:
            VoiceOutput._local_model_loading = False

    def speak(self, text: str, block: bool = False):
        """
        Convert text to speech and play it.
        block=False: play in background thread (default)
        block=True: wait until audio finishes
        """
        if not text or not text.strip():
            return

        # Increment session ID to cancel any ongoing speech playback immediately
        VoiceOutput._current_session_id += 1
        session_id = VoiceOutput._current_session_id

        thread = threading.Thread(
            target=self._speak_sync,
            args=(text, session_id),
            daemon=True
        )
        thread.start()
        if block:
            thread.join()

    def _speak_sync(self, text: str, session_id: int):
        """Synchronous TTS — runs in thread, tries Piper local first, then ElevenLabs, then edge-tts."""
        self._speaking = True

        # ─── 0. Attempt Local Piper ONNX (Primary) ───────────────────────────
        if PIPER_AVAILABLE:
            try:
                # Wait if model is currently loading
                wait_start = time.time()
                while VoiceOutput._local_model_loading and VoiceOutput._local_model_instance is None:
                    if time.time() - wait_start > 5.0:  # 5 seconds timeout
                        logger.warning("[Voice] Timeout waiting for Piper model to load. Falling back...")
                        break
                    time.sleep(0.05)

                if VoiceOutput._local_model_instance is None and not VoiceOutput._local_model_loading:
                    self._init_local_model()

                if VoiceOutput._local_model_instance is not None:
                    import sounddevice as sd
                    sentences = self._split_into_sentences(text)
                    logger.info(f"[Voice] Synthesizing offline via Piper (Primary): '{text}'")

                    for sentence in sentences:
                        if VoiceOutput._current_session_id != session_id:
                            break

                        for chunk in VoiceOutput._local_model_instance.synthesize(sentence):
                            if VoiceOutput._current_session_id != session_id:
                                break

                            # Normalize int16 array to float32 [-1.0, 1.0] to prevent audio clipping/distortion
                            audio_data = chunk.audio_int16_array.astype(np.float32) / 32768.0
                            sd.play(audio_data, samplerate=chunk.sample_rate)

                            # Wait with checking interruption flag
                            duration = len(chunk.audio_int16_array) / chunk.sample_rate
                            t_start = time.time()
                            while time.time() - t_start < duration:
                                if VoiceOutput._current_session_id != session_id:
                                    sd.stop()
                                    break
                                time.sleep(0.02)

                            if VoiceOutput._current_session_id == session_id:
                                sd.wait()

                    # Only set _speaking to False if this session wasn't interrupted
                    if VoiceOutput._current_session_id == session_id:
                        self._speaking = False
                        return  # Success!
            except Exception as e:
                logger.error(f"[Voice] Local Piper synthesis/playback failed: {e}. Falling back...")

        # ─── 1. Attempt ElevenLabs Cloned Voice (Rotator) ───────────────────
        if self.api_keys and VoiceOutput._current_session_id == session_id:
            num_keys = len(self.api_keys)
            for _ in range(num_keys):
                if VoiceOutput._current_session_id != session_id:
                    break
                api_key = self.api_keys[self.current_key_idx]
                try:
                    voice_id = self._get_or_create_elevenlabs_voice(api_key)
                    # Try raw PCM real-time stream first!
                    success = self._play_elevenlabs_stream(api_key, voice_id, text)
                    if success:
                        if VoiceOutput._current_session_id == session_id:
                            self._speaking = False
                            return  # ElevenLabs stream success!

                    # Fallback to standard MP3 file download if stream fails
                    logger.warning("[Voice] ElevenLabs stream failed. Trying file download fallback...")
                    tmp_path = None
                    with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tmp:
                        tmp_path = tmp.name

                    success = self._generate_speech_elevenlabs(api_key, voice_id, text, tmp_path)
                    if success and VoiceOutput._current_session_id == session_id:
                        self._play_audio_mp3(tmp_path)
                        if tmp_path and os.path.exists(tmp_path):
                            try:
                                os.unlink(tmp_path)
                            except Exception:
                                pass
                        self._speaking = False
                        return  # ElevenLabs file success!
                except Exception as e:
                    logger.warning(f"[Voice] ElevenLabs error using key index {self.current_key_idx}: {e}. Rotating key...")
                    self.current_key_idx = (self.current_key_idx + 1) % num_keys
            logger.warning("[Voice] All ElevenLabs API keys failed or exhausted. Falling back to edge-tts...")

        # ─── 2. Attempt Online edge-tts (Secondary) ───────────────────────────
        if EDGETTS_AVAILABLE and VoiceOutput._current_session_id == session_id:
            tmp_path = None
            try:
                with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tmp:
                    tmp_path = tmp.name

                asyncio.run(self._generate_speech_edge(text, tmp_path))
                if VoiceOutput._current_session_id == session_id:
                    self._play_audio_mp3(tmp_path)
                    self._speaking = False
                    return  # Online success!
            except Exception as e:
                logger.warning(f"[Voice] Online TTS failed: {e}.")
            finally:
                if tmp_path and os.path.exists(tmp_path):
                    try:
                        os.unlink(tmp_path)
                    except Exception:
                        pass

        logger.error("[Voice] All TTS backends failed to speak or request was cancelled.")
        self._speaking = False

    async def _generate_speech_edge(self, text: str, output_path: str):
        """Generate MP3 using edge-tts (Online)."""
        communicate = edge_tts.Communicate(text, self.ONLINE_VOICE, rate=self.ONLINE_RATE)
        await communicate.save(output_path)

    def _play_audio_mp3(self, path: str):
        """Play MP3 audio file headlessly on Windows."""
        # Method 1: playsound (if available)
        if PLAYSOUND_AVAILABLE:
            try:
                playsound.playsound(path, block=True)
                return
            except Exception:
                pass

        # Method 2: PowerShell PresentationCore MediaPlayer (totally headless, supports MP3)
        try:
            import subprocess
            ps_script = (
                "[void][System.Reflection.Assembly]::LoadWithPartialName('PresentationCore'); "
                "$player = New-Object System.Windows.Media.MediaPlayer; "
                f"$player.Open('{path}'); "
                "$player.Play(); "
                "Start-Sleep -Milliseconds 300; "
                "while ($player.NaturalDuration.HasTimeSpan -eq $false) { Start-Sleep -Milliseconds 50 }; "
                "$duration = $player.NaturalDuration.TimeSpan.TotalSeconds; "
                "Start-Sleep -Seconds ($duration + 0.5)"
            )
            subprocess.run(
                ["powershell", "-c", ps_script],
                timeout=45,
                capture_output=True
            )
        except Exception as e:
            logger.error(f"[Voice] Playback of MP3 failed: {e}")

    def _play_audio_wav(self, path: str):
        """Play WAV audio file natively on Windows."""
        try:
            import subprocess
            subprocess.run(
                ["powershell", "-c", f"(New-Object System.Media.SoundPlayer '{path}').PlaySync()"],
                timeout=45,
                capture_output=True
            )
        except Exception as e:
            logger.error(f"[Voice] Playback of WAV failed: {e}")

    def list_voices(self):
        """Print available voices."""
        print("Primary Offline Voice:")
        print("  jarvis-clone    — Custom cloned voice of Jarvis (loaded from HuggingFace via Piper ONNX)")
        print("\nFallback Online Voice:")
        print(f"  edge-tts        — {self.ONLINE_VOICE} (British male neural, rate {self.ONLINE_RATE})")
