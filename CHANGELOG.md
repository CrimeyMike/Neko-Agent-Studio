# Changelog

All notable changes to **Neko Agent Studio** are documented in this file.

## [1.2.0] - 2026-12-03

### Added
- **Standalone Double-Click Executables (No Node.js Required)**: Built via Node.js Single Executable Applications (SEA) with embedded `web/` UI assets for Windows (`Neko-Agent-Studio.exe`), macOS (`Neko Agent Studio.app` + `.command`), and Linux (`neko-agent-studio`).
- **One-Click Desktop Shortcut Installers**: Added `Create-Desktop-Shortcut.bat` (Windows) and `install-desktop-shortcut.sh` (Linux) so users can launch Neko Agent Studio directly from their desktop or app menu.
- **Ultra-Light Cross-Platform Portable Zip (~67 KB)**: Ships ready-to-click `.bat`, `.command`, and `.sh` launchers alongside zero-dependency sources.
- **Multi-Platform Release Pipeline**: Upgraded `.github/workflows/release.yml` to build Windows, macOS, Linux standalone binaries + Portable zip + npm tarball automatically on every `v*` tag.

### Fixed
- Cross-platform `npm test` execution on Windows Node 18/20 (`node --test test`).

## [1.1.0] - 2026-12-03

### Added
- **Endfield Neko Protocol (ENP v3.0) Design System** ([docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md)): Complete tactical industrial UI & guided interaction language inspired by *Arknights* and *Arknights: Endfield*, featuring full-viewport SVG topographic contours, Swiss survey grids, 45° chamfered geometry, and a strict Single Focal CTA rule.
- **3-Stage Guided Focus Console**: Redesigned Neko Agent Studio from a dense single-page form into three calm, single-viewport stages (`01 Archetype` → `02 Calibrate` → `03 Deploy`) with a clickable top progress rail.
- **Dual Industrial Themes**: Switch instantly between **⚡ Endfield Carbon** (Dark) and **📐 Talos Paper** (Light), with persona-calibrated WCAG AA protocol accent colors (`OP-01`–`OP-05`).
- **Dual-Scenario Live Comms Simulator**: Preview both **Debug / Coding** and **Daily Greeting** dialogues in real time alongside full Markdown rule source and token estimates.
- **Smart Layered Agent Deployment**: Highlights detected agents on the user's machine in a spacious 2-column primary view while neatly tucking remaining desktop & CLI agents into an expandable drawer; conditionally hides project path controls when Global scope is selected.
- **Automated GitHub Release Workflow** (`.github/workflows/release.yml`): Runs tests, builds the zero-dependency npm tarball, and publishes tagged GitHub Releases automatically.
- **Showcase Media**: Added hero banner illustration and crisp dark/light screenshots for all 3 guided stages.

## [1.0.0] - 2026-12-01

### Added
- Zero-dependency Node.js ESM CLI & local **Neko Agent Studio** web console (`127.0.0.1`).
- One-click Global & Project support across **14 Desktop & CLI AI Agents**: Antigravity, Claude (Desktop & CLI), Codex (App & CLI), Cursor, VS Code / GitHub Copilot, Windsurf, Trae IDE, Kiro IDE, Zed, Cline, Roo Code, Gemini CLI, OpenCode CLI, and Qwen Code CLI.
- **5 Catgirl Personalities** (`ragdoll`, `calico`, `kuudere`, `tabby`, `pro`) × **3 Languages** (`zh`, `en`, `ja`) × **3 Intensity Levels** (`light`, `medium`, `full`), plus custom call-me name, catgirl nickname, catchphrase, action/kaomoji toggles, and extra notes.
- Lossless, idempotent injection via `<!-- NEKO-AGENT:START ... -->` blocks and native dedicated rule files with built-in engineering guardrails and one-click revert.
