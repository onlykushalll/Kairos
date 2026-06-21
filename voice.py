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
    import chatterbox
    CHATTERBOX_AVAILABLE = True
except ImportError:
    CHATTERBOX_AVAILABLE = False
    logger.warning("[Voice] chatterbox-tts not installed — offline TTS disabled. Run: pip install chatterbox-tts")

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

    def __init__(self, voice: Optional[str] = None):
        self.voice = voice
        self._speaking = False
        
        # Local model state (loaded lazily to save startup time & RAM)
        self.local_model = None
        self.ref_voice_path = None

        logger.info("[Voice] Output initialized (Local Jarvis Voice Clone Primary | Online edge-tts Fallback)")

    def _init_local_model(self):
        """Lazy load the local ChatterboxTTS model and locate our reference audio."""
        if self.local_model is not None:
            return

        if not CHATTERBOX_AVAILABLE:
            raise RuntimeError("chatterbox-tts is not available for offline voice cloning.")

        logger.info("[Voice] Loading local Jarvis voice clone model (ChatterboxTTS)...")
        from chatterbox import ChatterboxTTS

        self.local_model = ChatterboxTTS.from_pretrained(device="cpu")

        base_dir = os.path.dirname(os.path.abspath(__file__))
        self.ref_voice_path = os.path.join(base_dir, "models", "jarvis_ref.mp3")
        if not os.path.exists(self.ref_voice_path):
            raise FileNotFoundError(f"Reference voice not found at {self.ref_voice_path}. Please record/copy it.")

        logger.info("[Voice] Cloned Jarvis voice model loaded successfully.")

    def speak(self, text: str, block: bool = False):
        """
        Convert text to speech and play it.
        block=False: play in background thread (default)
        block=True: wait until audio finishes
        """
        if not text or not text.strip():
            return

        thread = threading.Thread(
            target=self._speak_sync,
            args=(text,),
            daemon=True
        )
        thread.start()
        if block:
            thread.join()

    def _speak_sync(self, text: str):
        """Synchronous TTS — runs in thread, tries edge-tts first, fallback to ChatterboxTTS."""
        self._speaking = True

        # ─── 1. Attempt Online edge-tts (Primary) ───────────────────────────
        if EDGETTS_AVAILABLE:
            tmp_path = None
            try:
                with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tmp:
                    tmp_path = tmp.name

                asyncio.run(self._generate_speech_edge(text, tmp_path))
                self._play_audio_mp3(tmp_path)
                self._speaking = False
                return  # Online success!
            except Exception as e:
                logger.warning(f"[Voice] Online TTS failed: {e}. Attempting local fallback...")
            finally:
                if tmp_path and os.path.exists(tmp_path):
                    try:
                        os.unlink(tmp_path)
                    except Exception:
                        pass

        # ─── 2. Attempt Offline ChatterboxTTS Voice Cloning (Fallback) ─────────
        if CHATTERBOX_AVAILABLE:
            tmp_path = None
            try:
                self._init_local_model()
                with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
                    tmp_path = tmp.name

                audio_tensor = self.local_model.generate(text, audio_prompt_path=self.ref_voice_path)
                arr = audio_tensor.cpu().numpy()
                # Squeeze the mono dimension from (1, N) to (N,) to avoid soundfile/libsndfile format errors
                if len(arr.shape) > 1 and arr.shape[0] == 1:
                    arr = arr[0]
                elif len(arr.shape) > 1 and arr.shape[1] == 1:
                    arr = arr[:, 0]

                sf.write(tmp_path, arr, self.local_model.sr)
                self._play_audio_wav(tmp_path)
                self._speaking = False
                return  # Offline success!
            except Exception as e:
                logger.error(f"[Voice] Local clone failed: {e}.")
            finally:
                if tmp_path and os.path.exists(tmp_path):
                    try:
                        os.unlink(tmp_path)
                    except Exception:
                        pass

        logger.error("[Voice] All TTS backends failed to speak.")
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
        print("  jarvis-clone    — Custom cloned voice of Jarvis (loaded from models/jarvis_ref.mp3 via ChatterboxTTS)")
        print("\nFallback Online Voice:")
        print(f"  edge-tts        — {self.ONLINE_VOICE} (British male neural, rate {self.ONLINE_RATE})")
