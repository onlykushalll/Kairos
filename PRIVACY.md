# Privacy Policy — Kairos

**Last Updated:** September 7, 2026

Kairos ("we", "our", or "the software") is an open-source, local-first autonomous desktop voice assistant designed with a strict privacy architecture.

---

## 1. Audio Processing & Microphone Privacy

- **On-Device Wake Word & Audio Capture:** Microphone audio is sampled locally on your workstation solely to detect wake words and process spoken instructions.
- **Local Speech Synthesis (Piper TTS):** All text-to-speech voice generation executes entirely on your workstation using local ONNX neural voice models. Your text prompts and generated audio NEVER leave your machine.
- **No Background Audio Uploads:** Kairos does not stream, upload, or record your ambient background audio to any cloud server.

---

## 2. Conversation Memory & SQLite Storage

- **Local Storage Only:** Conversation history, episodic memory, and user preferences are stored locally in an SQLite database (`jarvis_memory.db` / `kairos_memory.db`) on your system drive.
- **User Deletion Rights:** You can inspect, query, export, or permanently delete your entire conversation memory at any time by deleting the SQLite database file or issuing the reset memory command.
- **No Model Training:** We do not collect or harvest your conversation logs to train commercial AI models.

---

## 3. Third-Party AI Model APIs

- When configured to use external cloud language models (e.g., Groq, OpenAI, OpenRouter), your text prompt and relevant tool context are transmitted directly to that provider using your personal API key.
- If configured to use local models (Ollama / LocalAI), zero data leaves your local network.

---

## 4. System Tool Execution

Kairos executes local system tools (file reading, command execution, web browsing) strictly within the security boundaries and user permissions of your operating system.

---

## 5. Contact

For inquiries regarding Kairos privacy safeguards, please open an issue on our GitHub repository:
https://github.com/onlykushalll/Kairos
