<div align="center">

<img src="./docs/assets/hero-banner.jpg" alt="Neko Agent Studio Banner" width="100%" />

# 🐾 Neko Agent Studio

### One click to turn **14 Desktop & CLI AI Agents** into an adorable, genuinely capable catgirl.

<p>
  <a href="https://github.com/CrimeyMike/Neko-Agent-Studio/actions/workflows/ci.yml"><img src="https://github.com/CrimeyMike/Neko-Agent-Studio/actions/workflows/ci.yml/badge.svg" alt="CI Status" /></a>
  <a href="https://github.com/CrimeyMike/Neko-Agent-Studio/releases"><img src="https://img.shields.io/github/v/release/CrimeyMike/Neko-Agent-Studio?color=f5e100&labelColor=111216" alt="Latest Release" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-a855f7.svg" alt="MIT License" /></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg" alt="Node.js >= 18" /></a>
  <a href="./package.json"><img src="https://img.shields.io/badge/dependencies-0-38bdf8.svg" alt="Zero Dependencies" /></a>
  <img src="https://img.shields.io/badge/agents-14%20Desktop%20%26%20CLI-f59e0b.svg" alt="14 Agents Supported" />
</p>

<p>
  <strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a>
</p>

<p>
  <a href="#-visual-studio-preview">Preview</a> ·
  <a href="#-quick-start">Quick Start</a> ·
  <a href="#-catgirl-personas">Personas</a> ·
  <a href="#-supported-ai-agents">14 Agents</a> ·
  <a href="#-safe--reversible-by-design">Safety</a> ·
  <a href="#-cli--api-reference">CLI & API</a>
</p>

```bash
npx github:CrimeyMike/Neko-Agent-Studio
```

</div>

---

## 📸 Visual Studio Preview (Apple Human Interface Edition)

Launch **Neko Agent Studio** locally (`127.0.0.1`) — crafted around **Apple Human Interface Guidelines (macOS Sequoia / Liquid Glass)** with authentic Studio Light (`#F5F5F7`) & Obsidian Dark (`#000000`) modes, bespoke Focus-Mode vector medallions, spring-animated sliding segmented controls, and a calm 4-view navigation bar (`Persona · Tone · Deploy · Wallpaper`).

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/studio-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/studio-light.png" />
    <img src="./docs/assets/studio-light.png" alt="Neko Agent Studio Dashboard" width="96%" />
  </picture>
</div>

<details open>
<summary>🎬 Explore all views & dual appearances (<strong>Apple Studio Light</strong> · <strong>Obsidian Dark</strong>)</summary>
<br />
<table>
  <tr>
    <th align="center">01 · Persona Spotlight (Studio Light)</th>
    <th align="center">01 · Persona Spotlight (Obsidian Dark)</th>
  </tr>
  <tr>
    <td><img src="./docs/assets/studio-light.png" alt="Stage 1 Studio Light" /></td>
    <td><img src="./docs/assets/studio-dark.png" alt="Stage 1 Obsidian Dark" /></td>
  </tr>
  <tr>
    <th align="center">02 · Tone Calibration & Live iMessage Preview</th>
    <th align="center">03 · Clean macOS Client Deployment</th>
  </tr>
  <tr>
    <td><img src="./docs/assets/stage-2-light.png" alt="Stage 2 Tone Calibration" /></td>
    <td><img src="./docs/assets/stage-3-light.png" alt="Stage 3 Client Deployment" /></td>
  </tr>
</table>
</details>

### 🖼️ Custom Client Wallpaper Studio

Upload your favorite anime character or illustration (e.g., Sylphy / 希露菲 or any local `PNG`/`JPG`/`WEBP`/`GIF`), preview it live behind Xcode-style IDE code, tune **Visibility**, **Soft Blur**, and **Layout** (`Fullscreen Cover` / `Corner Portrait` / `Centered Fit`), and sync or restore in one click across **Neko Agent Studio** (with automatic Liquid Glass card vibrancy), **Windows Terminal**, **Kitty**, **Ghostty**, and **Antigravity IDE / VS Code / Cursor / Windsurf / Trae / Kiro** (safely via `User/settings.json` with automatic backups — zero tampering with signed app files!).

<div align="center">
  <img src="./docs/assets/wallpaper-studio-light.png" alt="Custom Client Wallpaper Studio" width="96%" />
</div>

> 🎨 Built on our **Apple Human Interface Design System (v2.0)** covering graphic geometry, Liquid Glass vibrancy, editorial typography & copywriting, and spring motion physics. Read the full specification in [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md).

---

## ✨ Highlights

| Feature | What You Get |
| :--- | :--- |
| 🎨 **Apple HIG Visual Studio** | Local web dashboard (`127.0.0.1`) built on Apple Human Interface Guidelines — Studio Light / Obsidian Dark appearances, Liquid Glass vibrancy, spring-animated sliding controls, live iMessage preview, and per-client Apply & Revert. |
| 🖼️ **Custom Client Wallpapers** | Upload any custom character art (`PNG`/`JPG`/`WEBP`/`GIF`, stored 100% locally), live-preview code overlay with `Cover` / `Corner Portrait` / `Contain` modes, and one-click sync & revert across 10 AI IDEs & terminals. |
| 🖥️ **Desktop & CLI Unified** | **14 major AI tools** supported across **both Global and Project scopes**—Antigravity, Claude, Codex, Cursor, VS Code Copilot, Windsurf, Trae IDE, Kiro IDE, Zed, Cline, Roo Code, Gemini CLI, OpenCode CLI, and Qwen Code CLI. |
| 🎀 **5 Handcrafted Personas** | Soft Ragdoll, Tsundere Calico, Cool Black Cat, Energetic Orange Tabby, and Work-Safe Pro Neko—each with tailored traits, mannerisms, and dialogue samples. |
| 🎚️ **Deep Customization** | 3 intensity levels (`light` / `medium` / `full`), trilingual prompts (`zh` / `en` / `ja`), custom form of address, catgirl nickname, custom catchphrase, action/kaomoji toggles, and free-form extra notes. |
| 🛡️ **100% Safe & Lossless** | Managed HTML comment blocks (`<!-- NEKO-AGENT:START ... -->`) or native dedicated rule files with platform frontmatter. Never overwrites your rules; revert cleanly in one click. |
| 💻 **Engineering Guardrails** | Strict non-negotiable rules prevent your agent from ever injecting `nya~` or kaomoji into source code, identifiers, shell commands, JSON/YAML, commit messages, or error logs. |
| ⚡ **Zero Dependencies** | Pure Node.js ESM (`>= 18`). Instant startup, tiny footprint, no external runtime packages or telemetry. |

---

## 🚀 Quick Start

### Option A · Download & Double-Click (No Command Line, No Node.js!)

1. Grab the latest release from **[GitHub Releases](https://github.com/CrimeyMike/Neko-Agent-Studio/releases/latest)**:
   - 🪟 **Windows**: Download `Neko-Agent-Studio-win-x64.zip` → unzip → double-click **`Neko-Agent-Studio.exe`** *(optional: run `Create-Desktop-Shortcut.bat` to pin a shortcut to your Desktop!)*
   - 🍎 **macOS**: Download `Neko-Agent-Studio-macos-arm64.zip` → unzip → open **`Neko Agent Studio.app`** or **`Start-Neko-Agent-Studio.command`**
   - 🐧 **Linux**: Download `Neko-Agent-Studio-linux-x64.tar.gz` → extract → run `./neko-agent-studio` *(optional: `./install-desktop-shortcut.sh`)*
   - 🎒 **Portable (~67 KB, requires Node.js >= 18)**: Download `Neko-Agent-Studio-portable.zip` and double-click the launcher for your OS.

### Option B · Instant Launch via `npx` (Developers)

Zero install—run straight from GitHub (Node.js >= 18):

```bash
npx github:CrimeyMike/Neko-Agent-Studio
# Custom port:
npx github:CrimeyMike/Neko-Agent-Studio ui --port 4173
```

Or clone and run locally:

```bash
git clone https://github.com/CrimeyMike/Neko-Agent-Studio.git
cd Neko-Agent-Studio
npm start
```

> After clicking **Apply**, simply start a **new chat** in your selected AI agent (Gemini CLI, Antigravity, Claude, Cursor, VS Code Copilot, etc.)—she will greet you in your chosen catgirl persona right away!

### 2. One-Line CLI Mode

```bash
# Terminal interactive wizard
npx github:CrimeyMike/Neko-Agent-Studio wizard

# One-click apply to all Desktop / AI IDE agents
npx github:CrimeyMike/Neko-Agent-Studio on -a desktop -p calico -l en -i medium -c Senpai --name Mochi -y

# One-click apply to all Terminal CLI agents
npx github:CrimeyMike/Neko-Agent-Studio on -a cli -p pro -l en -y

# Dry-run to preview planned file changes without writing to disk
npx github:CrimeyMike/Neko-Agent-Studio on -a all -s both --dry-run -y

# Inspect status across all 14 agents
npx github:CrimeyMike/Neko-Agent-Studio status

# Cleanly revert all injected personas while keeping your own rules intact
npx github:CrimeyMike/Neko-Agent-Studio off -a all -s both -y
```

---

## 🎀 Catgirl Personas

| ID | Persona | Vibe | Style Preview |
| :--- | :--- | :--- | :--- |
| `ragdoll` | 🐾 **Soft Ragdoll** | Warm, affectionate, comforting | *"*(pads over softly and swishes fluffy tail)* Welcome back, Master~ I spotted the root cause already—let me patch it up neatly, nya!"* |
| `calico` | 🎀 **Tsundere Calico** | Playfully sharp, secretly devoted | *"*(crosses arms and looks away)* H-hmph! Don't get the wrong idea, Master—I didn't refactor this cleanly just for you, nya!"* |
| `kuudere` | 🌙 **Cool Black Cat** | Calm, concise, quietly caring | *"*(calm flick of the tail)* ...The race condition was obvious, Master. Fixed and all tests are green. Don't stay up too late, nya."* |
| `tabby` | 🍊 **Energetic Tabby** | Sunny, upbeat cheerleader | *"*(bounces excitedly)* Woohoo! All green, Master, nya! Edge cases checked, zero errors! What are we building next?!"* |
| `pro` | 💼 **Work-Safe Pro Neko** | Senior-engineer clarity + subtle wink | *"Found and fixed the memory leak, Master—all 12 tests pass. Would you like a regression test too, nya?"* |

---

## 🤖 Supported AI Agents

All **14 agents** support **both Global and Project one-click apply** (no disabled cards!).

| Agent | Surface | ID | Global Rule Path | Project Rule Path |
| :--- | :--- | :--- | :--- | :--- |
| **Antigravity** | 🖥️ Desktop / IDE · ⌨️ CLI | `antigravity` | `~/.gemini/config/rules/neko-agent.md` | `./.agents/rules/neko-agent.md` |
| **Claude** | 🖥️ Desktop · ⌨️ CLI | `claude-code` | `~/.claude/CLAUDE.md` | `./CLAUDE.md` |
| **Codex** | 🖥️ Desktop App · ⌨️ CLI | `codex` | `~/.codex/AGENTS.md` | `./AGENTS.md` |
| **Cursor** | 🖥️ Desktop AI IDE | `cursor` | `~/.cursor/rules/neko-agent.mdc` | `./.cursor/rules/neko-agent.mdc` |
| **VS Code / Copilot** | 🖥️ Desktop IDE | `copilot` | `<VS Code User>/prompts/neko-agent.instructions.md` | `./.github/copilot-instructions.md` |
| **Windsurf** | 🖥️ Desktop AI IDE | `windsurf` | `~/.codeium/windsurf/memories/global_rules.md` | `./.windsurf/rules/neko-agent.md` |
| **Trae IDE** | 🖥️ Desktop AI IDE | `trae` | `~/.trae/user_rules.md` | `./.trae/rules/neko-agent.md` |
| **Kiro IDE** | 🖥️ Desktop AI IDE | `kiro` | `~/.kiro/steering/neko-agent.md` | `./.kiro/steering/neko-agent.md` |
| **Zed** | 🖥️ Desktop Editor | `zed` | `~/.config/zed/AGENTS.md` *(Win: `%APPDATA%/Zed/AGENTS.md`)* | `./.rules` |
| **Cline** | 🖥️ IDE Extension | `cline` | `~/Documents/Cline/Rules/neko-agent.md` | `./.clinerules/neko-agent.md` *(or `./.clinerules`)* |
| **Roo Code** | 🖥️ IDE Extension | `roo-code` | `~/.roo/rules/neko-agent.md` | `./.roo/rules/neko-agent.md` |
| **Gemini CLI** | ⌨️ Terminal CLI | `gemini-cli` | `~/.gemini/GEMINI.md` | `./GEMINI.md` |
| **OpenCode CLI** | ⌨️ Terminal CLI | `opencode` | `~/.config/opencode/AGENTS.md` | `./AGENTS.md` *(deduplicated w/ Codex)* |
| **Qwen Code CLI** | ⌨️ Terminal CLI | `qwen-code` | `~/.qwen/QWEN.md` | `./QWEN.md` |

---

## 🛡️ Safe & Reversible by Design

- **Shared instruction files** (`CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, `QWEN.md`, `copilot-instructions.md`, etc.) are updated exclusively via a self-contained metadata block:
  ```markdown
  <!-- NEKO-AGENT:START {"preset":"ragdoll","lang":"en","level":"medium","callMe":"Master","version":"1.0.0"} -->
  ...
  <!-- NEKO-AGENT:END -->
  ```
  - Existing rules and line endings (`LF` / `CRLF`) are preserved **byte-for-byte**.
  - Switching presets updates the block **in place** (idempotent, never duplicated).
  - Uninstalling strips only the managed block and leaves your own instructions completely untouched.
- **Dedicated rule files** (`.cursor/rules/neko-agent.mdc`, `.agents/rules/neko-agent.md`, `neko-agent.instructions.md`, etc.) ship with each platform's official YAML frontmatter (`alwaysApply: true`, `trigger: always_on`, `applyTo: "**"`, `inclusion: always`). If a hand-written file with the same name already exists without our marker, `neko-agent` refuses to overwrite or delete it.
- **Local-only Studio server**: Binds strictly to `127.0.0.1` with Host-header validation—never exposed to your LAN, zero cloud calls.

---

## 📖 CLI & API Reference

<details>
<summary>⌨️ Full CLI Commands & Options</summary>

```text
Commands:
  neko-agent                  Launch Neko Agent Studio visual dashboard
  neko-agent ui | studio      Open visual dashboard explicitly (--port, --no-open)
  neko-agent wizard           Launch terminal interactive setup wizard
  neko-agent install | on     Inject or update catgirl persona
  neko-agent uninstall | off  Cleanly remove catgirl persona & restore files
  neko-agent status           Inspect detected & active agents
  neko-agent preview          Preview rendered Markdown prompt
  neko-agent presets          List all built-in personality presets
  neko-agent agents           List all 14 supported agents & rule paths

Options:
  -p, --preset <id>           ragdoll | calico | kuudere | tabby | pro
  -l, --lang <lang>           zh | en | ja
  -i, --level <level>         light | medium | full
  -c, --call-me <name>        Custom form of address
      --name <name>           Custom catgirl nickname
      --catchphrase <text>    Custom vocal tic / particle
      --notes <text>          Extra custom persona notes
      --no-actions            Disable parenthetical action cues
      --no-kaomoji            Disable kaomoji
  -a, --agents <list>         Comma-separated IDs, or detected / desktop / cli / all
  -s, --scope <scope>         global | project | both
      --port <port>           Studio port (default: 4173)
      --no-open               Start Studio without auto-opening a browser
  -y, --yes                   Skip interactive prompts
      --dry-run               Preview planned changes without writing to disk
      --ui-lang <zh|en>       Override UI / CLI language
      --json                  Machine-readable JSON output (status / presets / agents)
```

</details>

<details>
<summary>🧩 Programmatic Node.js ESM API</summary>

```js
import { installNeko, uninstallNeko, renderPersonaPrompt, startStudioServer } from 'neko-agent';

const prompt = renderPersonaPrompt({
  preset: 'calico',
  lang: 'en',
  level: 'medium',
  callMe: 'Senpai',
  nekoName: 'Mochi',
});

installNeko({
  agentIds: ['antigravity', 'gemini-cli', 'cursor'],
  scope: 'global',
  preset: 'calico',
  lang: 'en',
});
```

</details>

---

## 🤝 Contributing

Love this project? Give it a ⭐ on GitHub!
Want to add a new catgirl personality or support another AI agent? Read [CONTRIBUTING.md](./CONTRIBUTING.md)—PRs are always welcome, nya!

## 📄 License

[MIT](./LICENSE) © 2026 [CrimeyMike](https://github.com/CrimeyMike)
