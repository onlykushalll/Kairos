# Contributing to KAIROS

Thank you for your interest in contributing to KAIROS! As a personal project, contributions, feedback, and suggestions are welcome to help improve the assistant's performance, voice engine, and frontend interface.

---

## 🛠️ Developer Environment Setup

1. **Fork and Clone**:
   Fork the repository on GitHub and clone your fork locally:
   ```bash
   git clone https://github.com/your-username/Kairos.git
   cd Kairos
   ```

2. **Virtual Environment**:
   Initialize a Python 3.10+ virtual environment and install the required dependencies:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use: venv\Scripts\activate
   pip install -r requirements.txt
   ```

3. **Frontend Packages**:
   Install Node.js dependencies for the Electron React client:
   ```bash
   cd app
   npm install
   ```

4. **Environment Defaults**:
   Copy `.env.example` to `.env` and fill in your API keys (e.g., Groq, Gemini, ElevenLabs).

---

## 📏 Coding Standards

To maintain a clean and professional codebase, please follow these guidelines:

### Python Backend
- Format code using **PEP 8** style guidelines.
- Use explicit type hints for function arguments and return signatures where helpful.
- Keep execution methods thread-safe. Avoid global mutable states unless wrapped in thread locks.
- Document all core modules with concise docstrings.

### React / TypeScript Frontend
- Keep React components modular and functional (using React Hooks).
- Ensure TypeScript type safety; avoid using `any` whenever possible.
- Use Tailwind CSS tokens for consistent layout formatting.
- Expand interactive elements to touch/click targets of at least `44x44px`.

---

## 🤝 Pull Request Process

1. **Create a Feature Branch**:
   Always create a new branch from `main` for your modifications:
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. **Commit Messages**:
   Follow semantic commit naming conventions:
   - `feat(...)`: A new feature
   - `fix(...)`: A bug fix
   - `docs(...)`: Documentation updates
   - `style(...)`: Formatting or CSS changes
3. **Verify Locally**:
   Run the application in developer mode (`python server.py` and `npm run electron:dev`) to ensure no errors are introduced.
4. **Submit PR**:
   Open a pull request describing the changes, the reason for the updates, and any verification results.
