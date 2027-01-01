# TIZOKU AI — Multi-Provider Open AI Agent

A ChatGPT / Claude-inspired mobile-first AI Agent PWA for **iPhone, Android, and Desktop** supporting both **free-tier phone-direct models** (no computer needed) and **local open-source Ollama models**.

- **Live HTTPS App:** https://kanbre.github.io/tizoku-ai-agent/

## Supported AI Backends (Switch Anytime in Settings)

1. **Google Gemini (Free Tier — Recommended for iPhone/Android)** — Direct browser streaming via [Google AI Studio](https://aistudio.google.com/apikey) (`gemini-2.5-flash`, `gemini-2.5-pro`, `gemini-2.0-flash`).
2. **Groq (Ultra-Fast Free Tier)** — Open-source `llama-3.3-70b-versatile`, `llama-3.1-8b-instant`, and `deepseek-r1-distill-llama-70b` via [Groq Console](https://console.groq.com/keys).
3. **OpenRouter Free Models** — Free community-hosted open models (`llama-3.3-70b:free`, `gemma-3-27b:free`, `deepseek-r1:free`, `qwen-2.5-72b:free`).
4. **Local Ollama (Zero API Key)** — Run open-source models privately on your own Mac/Windows/Linux (`OLLAMA_ORIGINS="*" ollama serve`).

> All API keys, conversations, memories, and tasks stay privately in your device's browser `localStorage`—never stored on any third-party backend.

## Built-In Agentic Tools
- `web_search` — Live Wikipedia knowledge search
- `calculate` — Precision safe math & percentage/GST evaluator
- `save_memory` / `list_memories` — Persistent long-term memory across chats
- `manage_tasks` — Create, view, and complete to-do tasks
- `get_datetime` — Current IST & local date/time
