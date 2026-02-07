# MemoVault Desktop

Desktop client for [MemoVault](https://github.com/jasonblvck/memovault) — a personal memory system for AI assistants.

Built with React, TypeScript, Tailwind CSS, and Tauri.

![Version](https://img.shields.io/badge/version-0.1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

![MemoVault Dashboard](screenshot/dashborad.png)

## What it does

MemoVault Desktop gives you a visual interface to manage your AI memory system. Instead of working through the CLI or MCP tools, you get a dashboard to browse, search, add, and delete memories, manage your profile, and handle sessions — all from one place.

### Tabs

- **Dashboard** — Stats overview, memory type distribution charts, and recent memories at a glance
- **Memories** — Full memory list with search, add, delete, and consolidation controls
- **Profile** — View and update your user profile fields
- **Sessions** — Start/end sessions with context loading and summary generation
- **Settings** — API connection config and system info

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [MemoVault](https://github.com/jasonblvck/memovault) installed (`pip install memovault`)
- MemoVault backend configured (Qdrant, Ollama/OpenAI — see MemoVault docs)

## Setup

```bash
# Clone and install dependencies
git clone https://github.com/jasonblvck/memovault-app.git
cd memovault-app
npm install
```

## Running

Two processes need to run simultaneously:

**1. Start the MemoVault API server**

```bash
memovault api
```

This starts the REST API on `http://localhost:8080`. The desktop app talks to this.

**2. Start the frontend**

```bash
npm run dev
```

Opens at `http://localhost:1420`.

### Custom API URL

If your API server runs on a different host or port:

```bash
memovault api --host 0.0.0.0 --port 9090
```

Then update the API URL in the app's Settings tab, or it defaults to `http://localhost:8080`.

## Project structure

```
src/
├── api/
│   └── client.ts           # REST client, type definitions
├── components/
│   ├── dashboard/           # Stats cards, charts
│   ├── layout/              # App shell, header, sidebar
│   ├── memories/            # Memory list, search, cards, add modal
│   ├── profile/             # Profile editor
│   ├── sessions/            # Session start/end controls
│   └── settings/            # API config, system info
├── hooks/
│   └── useMemovault.ts      # React Query hooks wrapping the API
├── pages/                   # Route-level page components
├── lib/
│   └── utils.ts             # Helpers (cn, truncate, formatDate)
├── styles/
│   └── globals.css
├── App.tsx                  # Router setup
└── main.tsx                 # Entry point, QueryClient provider
```

## API endpoints used

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/stats` | Dashboard stats |
| GET | `/memories` | List memories |
| POST | `/memories` | Add a memory |
| POST | `/memories/search` | Semantic search |
| DELETE | `/memories/{id}` | Delete a memory |
| POST | `/memories/consolidate` | Merge duplicates |
| GET | `/profile` | Get profile |
| PUT | `/profile/{field}` | Update profile field |
| POST | `/session/start` | Start session |
| POST | `/session/end` | End session |

## Tech stack

- **React 18** + **TypeScript** — UI framework
- **Tailwind CSS 3** — Styling
- **TanStack React Query 5** — Server state management and caching
- **Recharts** — Dashboard charts
- **Lucide React** — Icons
- **Vite 5** — Dev server and bundler
- **Tauri 2** — Desktop packaging (optional, works fine as a web app)

## Building for production

```bash
npm run build
```

Output goes to `dist/`. For Tauri desktop builds:

```bash
npm run tauri build
```

## Troubleshooting

**App shows loading spinner forever / "Failed to load" errors**
The MemoVault API server isn't running. Start it with `memovault api`.

**Session buttons don't respond**
Same cause — the REST API needs to be running on port 8080 (or wherever your Settings point to).

**Memories aren't showing up**
Check that your MemoVault backend (Qdrant, embedder) is properly configured. Run `memovault shell` and try `list` to verify.

## License

MIT
