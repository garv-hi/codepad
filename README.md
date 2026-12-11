<div align="center">

<br />

<img src="public/logo.svg" alt="CodePad Logo" width="84" height="84" />

# CodePad

### Multi-Language Compiler & Editor
<sub>with built-in AI assistant</sub>

<br />

<p align="center">
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 16" /></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS v4" /></a>
  <a href="https://ai.google.dev/"><img src="https://img.shields.io/badge/Google_Gemini-AI-1A1B26?style=for-the-badge&logo=googlegemini&logoColor=7AA2F7" alt="Google Gemini" /></a>
</p>

<p align="center">
  <strong>Try it live:</strong> <a href="https://codepad-web.vercel.app">codepad</a>
</p>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#supported-runtimes">Runtimes</a> ·
  <a href="#getting-started">Getting Started</a> ·
  <a href="#project-structure">Project Structure</a>
</p>

<br />

<img src="public/demo/codepad_home.png" alt="CodePad Home Page" width="92%" />

<br />

<sub>13+ languages &nbsp;·&nbsp; isolated runtimes &nbsp;·&nbsp; live HTML5 preview &nbsp;·&nbsp; streaming AI assistant</sub>

</div>

---

## Overview

**CodePad** is an open-source, browser-based multi-language compiler, HTML5 sandbox, and AI-assisted IDE styled in Tokyo Night. Write code in Monaco Editor, execute it against isolated cloud runtimes with interactive `stdin` support, preview HTML5/CSS/JS live in a double-buffered iframe, and collaborate with a built-in Gemini AI Assistant that streams edits directly into your editor.

---

## Features

- **Multi-Language Cloud Execution:** Compile and run code across 13+ languages with real-time `stdout`/`stderr`, exit codes, execution timing, and interactive `stdin` prompt detection.
- **Live HTML5 Sandbox Preview:** Double-buffered iframe preview with optional auto-refresh, manual reload, and one-click open-in-new-tab.
- **Built-in AI Assistant:** Powered by Google Gemini (`@google/genai`), the assistant reads your active editor buffer, answers questions in Markdown, and streams `<code_edit>` patches directly into Monaco with a typewriter effect.
- **Monaco Editor Core:** Tokyo Night theme, syntax highlighting, word wrap, and `Ctrl+Enter` / `Cmd+Enter` execution shortcut.
- **Persistent Cloud Workspaces:** Sign in with **GitHub** or **Google** (Better Auth + Neon PostgreSQL + Drizzle ORM) to sync per-language code snippets and AI chat history across sessions.

---

## Supported Runtimes

| Language | Runtime | Language | Runtime |
| :--- | :--- | :--- | :--- |
| **Python** | `python-3.14` | **Rust** | `rust-1.93` |
| **C** | `gcc-15` | **Go** | `go-1.26` |
| **C++** | `g++-15` | **PHP** | `php-8.5` |
| **Java** | `openjdk-25` | **Ruby** | `ruby-4.0` |
| **C#** | `dotnet-csharp-9` | **Haskell** | `haskell-9.12` |
| **F#** | `dotnet-fsharp-9` | **TypeScript** | `typescript-deno` |
| **HTML5** | Live DOM Sandbox | | |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router), React 19, TypeScript 5 |
| **Styling & Motion** | Tailwind CSS v4, Motion (`framer-motion`), Lenis, `ogl` |
| **Editor** | Monaco Editor (`@monaco-editor/react`), `react-resizable-panels` |
| **AI Engine** | Google Gemini (`@google/genai`) |
| **Database & ORM** | Neon Serverless PostgreSQL, Drizzle ORM |
| **Authentication** | Better Auth (GitHub & Google OAuth) |
| **Code Execution** | OnlineCompiler API |

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (or 20+)
- **PostgreSQL** database (e.g., [Neon](https://neon.tech))
- **Google Gemini API key** ([Google AI Studio](https://aistudio.google.com/))
- **OnlineCompiler API key** ([OnlineCompiler.io](https://onlinecompiler.io))
- **GitHub / Google OAuth credentials** (for cloud workspace sign-in)

### 1. Clone & Install

```bash
git clonehttps://github.com/garv-hi/codepad
cd codepad
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

```env
# Database (Neon / PostgreSQL)
DATABASE_URL="postgresql://user:password@ep-project.region.neon.tech/neondb?sslmode=require"

# Application URL & Auth
NEXT_PUBLIC_APP_URL="http://localhost:3000"
BETTER_AUTH_URL="http://localhost:3000"
BETTER_AUTH_SECRET="your-better-auth-secret-key-here"

# AI Assistant (Google Gemini)
GEMINI_API_KEY="your-gemini-api-key"

# Code Execution Engine (OnlineCompiler API)
COMPILER_API_KEY="your-onlinecompiler-api-key"

# OAuth Providers
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
```

### 3. Push Database Schema

```bash
npx drizzle-kit push
```

### 4. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```text
codepad/
├── app/
│   ├── actions/              # Server actions (compiler execution, workspace persistence)
│   ├── api/
│   │   ├── agent/            # Streaming Gemini AI assistant endpoint
│   │   └── auth/[...all]/    # Better Auth API handler
│   ├── components/
│   │   ├── auth/             # OAuth modal, account settings modal, user menu
│   │   ├── editor/           # Monaco editor, terminal, live preview, AI chat
│   │   ├── hero/             # Hero section, content, and interactive terminal preview
│   │   ├── sections/         # Runtimes, code generation, reasoning, and open-source CTA
│   │   ├── site/             # Navigation bar and footer
│   │   └── ui/               # Shared UI primitives & WebGL MicroSlats backdrop
│   ├── editor/               # Main IDE workspace route
│   └── page.tsx              # Landing page
├── lib/
│   ├── data/                 # Language definitions, starter snippets, and demo data
│   ├── db/                   # Drizzle schema and Neon client
│   ├── hooks/                # Custom React hooks
│   ├── types/                # Shared TypeScript interfaces
│   ├── auth.ts               # Better Auth server configuration
│   └── auth-client.ts        # Better Auth client helpers
├── public/
│   ├── assets/languages/     # Language SVG icons
│   ├── demo/                 # Screenshots used in README
│   └── logo.svg              # CodePad logo
└── drizzle.config.ts         # Drizzle Kit configuration
```

---

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Ctrl + Enter` / `Cmd + Enter` | Run code in cloud runtime or refresh HTML5 preview |
| `Enter` (in Assistant input) | Send prompt to CodePad Assistant (`Shift + Enter` for newline) |

---

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for more information.
