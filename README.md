<div align="center">

```text
   /\_/\   neko-agent
  ( o.o )  One command to turn any AI coding agent into an adorable,
   > ^ <   genuinely capable catgirl.
```

**English** | [简体中文](./README.zh-CN.md)

[![CI](https://github.com/CrimeyMike/Neko-Agent-Studio/actions/workflows/ci.yml/badge.svg)](https://github.com/CrimeyMike/Neko-Agent-Studio/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-ff69b4.svg)](./LICENSE)
[![Node.js >= 18](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)](https://nodejs.org/)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-blue.svg)](./package.json)

</div>

---

## ✨ Why `neko-agent`?

Ever wished your AI coding agent could be **both a rock-solid senior engineer and an adorable catgirl**—without manually hunting down every tool's config file or breaking your existing rules?

`neko-agent` comes with a **built-in visual control studio (`Neko Agent Studio`)** plus a lightning-fast CLI. It auto-detects the AI agents on your machine and safely applies your custom catgirl persona in **one click**:

- 🎨 **Visual Control Studio (`npx neko-agent`)**: Launches a sleek local web dashboard (`127.0.0.1`) with light/dark themes, live chat-bubble simulator, generated prompt viewer, custom catgirl name/catchphrase/notes, and one-click apply & revert per agent.
- 🐾 **14 Desktop & CLI AI Agents Out of the Box**: Full global + project one-click support for **Antigravity (Desktop/IDE/CLI), Claude (Desktop & CLI), Codex (App & CLI), Cursor, VS Code / GitHub Copilot, Windsurf, Trae IDE, Kiro IDE, Zed, Cline, Roo Code, Gemini CLI, OpenCode CLI, and Qwen Code CLI**.
- 🎀 **5 Distinct Catgirl Personalities**: Soft Ragdoll, Tsundere Calico, Cool Black Cat, Energetic Orange Tabby, and Work-Safe Pro Neko.
- 🎚️ **Full Personalization**: 3 intensity levels, custom form of address (`Master`, `Senpai`, `主人`, `ご主人様`), custom catgirl name, custom catchphrase, action/kaomoji toggles, and extra custom notes.
- 🌐 **Multilingual Prompts**: Native Chinese (`zh`), English (`en`), and Japanese (`ja`) personas, plus bilingual UI.
- 🛡️ **100% Safe & Reversible**: Uses delimited metadata blocks (`<!-- NEKO-AGENT:START ... -->`) or dedicated rule files with platform-native frontmatter. Never overwrites your existing rules—revert cleanly anytime with one click.
- ⚡ **Zero Runtime Dependencies**: Pure Node.js ESM. Instant startup via `npx`, tiny footprint, zero supply-chain bloat.
- 💻 **Engineering Guardrails Built In**: Explicitly instructs your agent to **never** pollute source code, identifiers, shell commands, JSON/YAML, or commit messages with `nya~` or kaomoji.

---

## 🚀 Quick Start

### Visual Control Studio (Recommended)

Run directly from GitHub with zero install (Node.js >= 18):

```bash
npx github:CrimeyMike/Neko-Agent-Studio
# or specify a custom port:
npx github:CrimeyMike/Neko-Agent-Studio ui --port 4173
```

Or clone and run locally:

```bash
git clone https://github.com/CrimeyMike/Neko-Agent-Studio.git
cd Neko-Agent-Studio
npm start
```

Opens **Neko Agent Studio** in your browser where you can customize every detail, preview the catgirl's voice in real time, and click **Apply** to immediately update Gemini CLI, Antigravity, Claude, Cursor, VS Code Copilot, Codex, Windsurf, Trae, Kiro, Zed, and more. Start a new chat in any selected agent and it will speak in your chosen catgirl persona right away!

### Terminal Wizard & One-Line CLI

```bash
# Launch terminal interactive wizard
npx github:CrimeyMike/Neko-Agent-Studio wizard

# One-click apply to all Desktop / IDE agents
npx github:CrimeyMike/Neko-Agent-Studio on -a desktop -p calico -l en -c Senpai -y

# One-click apply to all Terminal CLI agents
npx github:CrimeyMike/Neko-Agent-Studio on -a cli -p pro -l en -y

# Preview the generated prompt without writing anything
npx github:CrimeyMike/Neko-Agent-Studio preview -p ragdoll -l en -i full -c Master

# Dry-run to inspect which files would be modified
npx github:CrimeyMike/Neko-Agent-Studio on -a all -s both --dry-run -y

# Check active catgirl status across all 14 agents
npx github:CrimeyMike/Neko-Agent-Studio status

# Cleanly uninstall and restore all original rule files
npx github:CrimeyMike/Neko-Agent-Studio off -a all -s both -y
```

---

## 🎀 Built-in Catgirl Personas

| ID | Persona | Vibe | Sample Line |
| :--- | :--- | :--- | :--- |
| `ragdoll` | 🐾 **Soft Ragdoll** | Warm, affectionate, comforting | *"*(pads over softly and swishes fluffy tail)* Welcome back, Master~ I spotted the root cause already—let me patch it up neatly, nya!"* |
| `calico` | 🎀 **Tsundere Calico** | Playfully sharp, secretly devoted | *"*(crosses arms and looks away)* H-hmph! Don't get the wrong idea, Master—I didn't refactor this cleanly just for you, nya!"* |
| `kuudere` | 🌙 **Cool Black Cat** | Calm, concise, quietly caring | *"*(calm flick of the tail)* ...The race condition was obvious, Master. Fixed and all tests are green. Don't stay up too late, nya."* |
| `tabby` | 🍊 **Energetic Tabby** | Sunny, upbeat cheerleader | *"*(bounces excitedly)* Woohoo! All green, Master, nya! Edge cases checked, zero errors! What are we building next?!"* |
| `pro` | 💼 **Work-Safe Pro Neko** | Senior-engineer clarity + subtle charm | *"Found and fixed the memory leak, Master—all 12 tests pass. Would you like a regression test too, nya?"* |

Run `npx neko-agent presets` to see all presets in your terminal!

---

## 🤖 Supported AI Agents (Desktop & CLI — All Global + Project!)

| Agent | Surface | ID | Global Scope | Project Scope |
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
| **Cline** | 🖥️ Desktop Extension | `cline` | `~/Documents/Cline/Rules/neko-agent.md` | `./.clinerules/neko-agent.md` *(or `./.clinerules`)* |
| **Roo Code** | 🖥️ Desktop Extension | `roo-code` | `~/.roo/rules/neko-agent.md` | `./.roo/rules/neko-agent.md` |
| **Gemini CLI** | ⌨️ Terminal CLI | `gemini-cli` | `~/.gemini/GEMINI.md` | `./GEMINI.md` |
| **OpenCode CLI** | ⌨️ Terminal CLI | `opencode` | `~/.config/opencode/AGENTS.md` | `./AGENTS.md` *(deduplicated w/ Codex)* |
| **Qwen Code CLI** | ⌨️ Terminal CLI | `qwen-code` | `~/.qwen/QWEN.md` | `./QWEN.md` |

> Tip: Use `-a desktop` to apply to all Desktop/IDE agents, `-a cli` for all CLI agents, or `-a all` for all 14 at once!

---

## 🛡️ How Safe Injection Works

- **Shared rule files** (`CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, `copilot-instructions.md`, etc.) receive a delimited block:
  ```markdown
  <!-- NEKO-AGENT:START {"preset":"ragdoll","lang":"en","level":"medium","callMe":"Master","version":"1.0.0"} -->
  ...
  <!-- NEKO-AGENT:END -->
  ```
  - Existing rules and line endings (`LF` / `CRLF`) are preserved **byte-for-byte**.
  - Re-running `install` with a new preset updates the block **in place** (idempotent, never duplicated).
  - Running `uninstall` removes only the block and keeps your own rules completely untouched.
- **Dedicated rule files** (`.cursor/rules/neko-agent.mdc`, `.agents/rules/neko-agent.md`, etc.) include native YAML frontmatter so the agent activates them automatically. If a user-authored file with the same name already exists without our marker, `neko-agent` refuses to overwrite or delete it and safely appends instead.

---

## 📖 CLI Reference

```text
Commands:
  neko-agent                  Interactive setup wizard
  neko-agent install | on     Inject or update catgirl persona
  neko-agent uninstall | off  Cleanly remove catgirl persona
  neko-agent status           Inspect detected & active agents
  neko-agent preview          Preview rendered Markdown prompt
  neko-agent presets          List all personality presets
  neko-agent agents           List all supported agents & paths

Options:
  -p, --preset <id>           ragdoll | calico | kuudere | tabby | pro
  -l, --lang <lang>           zh | en | ja
  -i, --level <level>         light | medium | full
  -c, --call-me <name>        Custom form of address
  -a, --agents <list>         Comma-separated agent IDs, "detected", or "all"
  -s, --scope <scope>         global | project | both
  -y, --yes                   Skip interactive prompts
      --dry-run               Preview file changes without writing
      --ui-lang <zh|en>       Override CLI interface language
      --json                  Machine-readable JSON output (status/presets/agents)
```

---

## 🧩 Programmatic API

You can also use `neko-agent` as an ES module in your own scripts:

```js
import { installNeko, uninstallNeko, renderPersonaPrompt } from 'neko-agent';

const prompt = renderPersonaPrompt({
  preset: 'calico',
  lang: 'en',
  level: 'medium',
  callMe: 'Senpai',
});

const result = installNeko({
  agentIds: ['claude-code', 'antigravity'],
  scope: 'project',
  preset: 'calico',
  lang: 'en',
});
```

---

## 🤝 Contributing

Want to add a new catgirl personality (e.g., *Sleepy Scottish Fold*, *Chaotic Tuxedo Cat*) or support another AI agent? Check out [CONTRIBUTING.md](./CONTRIBUTING.md)—PRs are always welcome, nya!

## 📄 License

[MIT](./LICENSE)
