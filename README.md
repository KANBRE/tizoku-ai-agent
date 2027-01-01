# TIZOKU AI — Open-Source AI Agent (Ollama Edition)

A ChatGPT / Claude-inspired mobile-first AI Agent PWA powered by **local open-source Ollama models** with **zero API fees**.

- **Live Web App (iPhone & Android):** https://kanbre.github.io/tizoku-ai-agent/

## Features

- **ChatGPT & Claude-style Interface**: Clean warm-paper Light & charcoal Dark themes, streaming token replies, rich Markdown (headings, lists, tables, blockquotes, syntax-styled code blocks with 1-tap Copy), multi-conversation history sidebar, and Markdown export.
- **Multi-Step Agentic Tool Loop**: Your local Ollama model can reason and invoke real tools automatically, with collapsible **Agent Steps** cards showing every tool call and observation:
  - `web_search` — Live open-web knowledge lookup (Wikipedia & Wikidata, zero API key)
  - `calculate` — Precision safe math & percentage evaluator
  - `save_memory` / `recall_memory` — Persistent personal memory across conversations
  - `manage_tasks` — Create, list, and complete tasks directly from chat
  - `get_datetime` — Exact local & IST date/time
- **Offline Local Tool Mode**: Works immediately on iPhone & Android even before connecting Ollama—all built-in tools, memory, task planner, voice input, and read-aloud work out of the box.
- **Mobile Voice Input & Read-Aloud**: Hands-free speech-to-text microphone input and per-message text-to-speech playback with speed control.

## Connecting Local Ollama (Zero API Cost)

1. Install [Ollama](https://ollama.com/) on your Mac, Windows, or Linux computer and pull an open-source model:
   ```bash
   ollama pull llama3.2
   # Other great open models: qwen2.5:7b, gemma3:4b, mistral, deepseek-r1:8b
   ```
2. Start Ollama with browser CORS enabled:
   ```bash
   # macOS / Linux
   OLLAMA_ORIGINS="*" ollama serve

   # Windows (PowerShell)
   $env:OLLAMA_ORIGINS="*"; ollama serve
   ```
3. *(Optional, for phone access over HTTPS)* Expose Ollama securely using a free quick tunnel (e.g., `cloudflared tunnel --url http://localhost:11434`) or run our included CORS proxy (`node server/ollama-proxy.js`), then paste the URL into **Settings → Ollama Server URL** inside TIZOKU AI and tap **Test & Load Models**.
