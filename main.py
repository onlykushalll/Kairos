"""
main.py — Entry point.

Usage:
  python main.py

Set your GitHub token in .env:
  GITHUB_TOKEN=your_token_here
"""

import logging
import sys
import os
from pipeline import Pipeline
from voice import VoiceInput, VoiceOutput

logger = logging.getLogger(__name__)

# ─── Logging Setup ───────────────────────────────────────────────────────────
# Set LOG_LEVEL=DEBUG in .env to see full internal flow
log_level = os.environ.get("LOG_LEVEL", "INFO").upper()
logging.basicConfig(
    level=getattr(logging, log_level, logging.INFO),
    format="%(message)s"
)

BANNER = """
╔══════════════════════════════════════════╗
║      Jarvis  —  Thinker + Actor          ║
║  GPT-4o Thinker  |  Llama-3B Actor      ║
╚══════════════════════════════════════════╝
Commands:
  'clear'            — reset session memory
  'memory'           — show memory stats + learned facts
  'remember X Y Z'   — manually store a fact
  'voice'            — enable voice mode (mic + TTS)
  'voice off'        — disable voice mode
  'voices'           — list available TTS voices
  'quit'             — exit
"""


def main():
    print(BANNER)

    try:
        pipeline = Pipeline()
    except ValueError as e:
        print(f"[Error] {e}")
        sys.exit(1)

    # Voice setup (optional — graceful if packages missing)
    voice_input  = None
    voice_output = None
    voice_mode   = False

    try:
        voice_input  = VoiceInput()
        voice_output = VoiceOutput()
        logger.info("[Jarvis] Voice ready. Type 'voice' to enable.")
    except Exception as e:
        logger.warning(f"[Jarvis] Voice unavailable: {e}")

    while True:
        try:
            if voice_mode and voice_input:
                user_input = input("\nYou [Press Enter to speak, or type command/text]: ").strip()
                if not user_input:
                    user_input = voice_input.listen_after_start()
                    if not user_input:
                        continue
            else:
                user_input = input("\nYou: ").strip()

            if not user_input:
                continue

            if user_input.lower() in ("quit", "exit", "q"):
                pipeline.memory.end_session()
                print("Bye.")
                break

            if user_input.lower() == "clear":
                pipeline.clear_history()
                print("[Session memory cleared]")
                continue

            if user_input.lower() == "memory":
                stats = pipeline.memory.get_stats()
                facts = pipeline.memory.recall_all_formatted()
                print(f"\n[Memory Stats]")
                print(f"  Sessions: {stats['total_sessions']} | Turns: {stats['total_turns']} | Tool calls: {stats['total_tool_executions']} | Facts: {stats['learned_facts']}")
                print(f"  DB: {stats['db_path']}")
                if facts:
                    print(f"\n{facts}")
                continue

            if user_input.lower().startswith("remember "):
                parts = user_input[9:].strip().split(" ", 2)
                if len(parts) >= 3:
                    pipeline.memory.remember(parts[0], parts[1], parts[2])
                    print(f"[Remembered] [{parts[0]}] {parts[1]} = {parts[2]}")
                else:
                    print("Usage: remember <category> <key> <value>")
                    print("Example: remember contact mom +91XXXXXXXXXX")
                continue

            if user_input.lower() == "voice":
                if voice_input and voice_output:
                    voice_mode = True
                    print("[Voice mode ON] — I'll listen and speak.")
                    voice_output.speak("Voice mode activated. I'm listening.")
                else:
                    print("[Voice unavailable] — check GROQ_API_KEY and run: pip install sounddevice soundfile pocket-tts")
                continue

            if user_input.lower() == "voice off":
                voice_mode = False
                print("[Voice mode OFF]")
                continue

            if user_input.lower() == "voices":
                if voice_output:
                    print("Available English voices:")
                    voice_output.list_voices()
                else:
                    print("[Voice unavailable]")
                continue

            response = pipeline.run(user_input)
            print(f"\nAssistant: {response}")
            if voice_mode and voice_output:
                voice_output.speak(response)

        except KeyboardInterrupt:
            pipeline.memory.end_session()
            print("\nBye.")
            break
        except Exception as e:
            logging.exception(f"Unexpected error: {e}")
            print(f"\n[Error] Something went wrong: {e}")


if __name__ == "__main__":
    main()
