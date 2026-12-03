## 🍎🐾 Neko Agent Studio v2.0.0 — Complete Apple Human Interface Edition!

A ground-up visual, graphic, typographic, interactive, and motion redesign crafted around **Apple Human Interface Guidelines (macOS Sequoia / Liquid Glass)** — featuring buttery-smooth 120Hz GPU-compositor spring physics, bespoke Apple Focus-Mode vector medallions, Studio Light & Obsidian Dark appearances, and Custom Client Wallpaper Studio!

从平面设计、视觉材质、交互控件、120Hz 原生合成层弹簧动效、文案编排到空间排布全面重构的 **完整版 Apple 人机界面设计语言**！丝滑流畅，双外观自由切换，同时完整保留 14 款桌面端与 CLI AI Agent 一键猫娘化 + 自定义客户端背景（希露菲等二次元立绘）全部功能！

---

### 📦 Which File Should I Download? / 我该下载哪个包？

| Download File | Platform | Requirements | How to Launch / 启动方式 |
| :--- | :--- | :--- | :--- |
| **`Neko-Agent-Studio-win-x64.zip`** *(Recommended)* | 🪟 **Windows (64-bit)** | **None (免装 Node.js)** | Unzip → double-click **`Neko-Agent-Studio.exe`** (optional: **`Create-Desktop-Shortcut.bat`** for a Desktop icon!) |
| **`Neko-Agent-Studio-macos-arm64.zip`** | 🍎 **macOS (Apple Silicon)** | **None (免装 Node.js)** | Unzip → open **`Neko Agent Studio.app`** or **`Start-Neko-Agent-Studio.command`** |
| **`Neko-Agent-Studio-linux-x64.tar.gz`** | 🐧 **Linux (x64)** | **None (免装 Node.js)** | Extract → run `./neko-agent-studio` (or `./install-desktop-shortcut.sh` for app menu icon) |
| **`Neko-Agent-Studio-portable.zip`** *(~80 KB)* | 🌐 **All OS (Ultra-Light)** | Node.js >= 18 | Unzip → double-click **`Start-Neko-Agent-Studio.bat`** / **`Start-Neko-Agent-Studio.command`** / **`start-neko-studio.sh`** |
| **`neko-agent-2.0.0.tgz`** | 💻 **Developers / npm** | Node.js >= 18 | `npm i -g ./neko-agent-2.0.0.tgz` or `npx github:CrimeyMike/Neko-Agent-Studio` |

---

### ✨ What's New in v2.0.0 / 更新亮点

- 🎨 **Complete Apple Human Interface Visual System**:
  - **Apple Studio Light** (`#F5F5F7` canvas, `#FFFFFF` cards, `#0071E3` Apple Blue CTA) & **Obsidian Dark** (`#000000` OLED canvas, `#1C1C1E` specular cards, `#0A84FF` Dark Blue), with automatic **Liquid Glass** vibrancy whenever a custom wallpaper is active.
  - **5 Bespoke Apple Focus-Mode Vector Medallions** & macOS Squircle app icon — crisp on Windows, macOS, and Linux alike.
  - **Unified 4-View Liquid Glass Top Navigation**: `Persona · Tone · Deploy · Wallpaper` (`选择人格 · 调校语气 · 部署到客户端 · 自定义背景`), plus authentic iMessage live dialogue preview and macOS Xcode-style wallpaper overlay canvas.
- ⚡ **120Hz Native Compositor Spring Physics & Zero-Reflow Fluidity**:
  - Exact 32-point analytical Apple damped-spring `linear(...)` curve (`--ease-apple-spring`) running off the main thread on the GPU compositor.
  - 0ms-overlap directional crossfade stage transitions, 100% in-place state toggling with SVG checkmark stroke drawing (`stroke-dashoffset`), interruptible **View Transitions API** appearance switching, `@property` smooth ambient color interpolation, locked `minmax(0, ...)` grids, and background preview warm-caching.
- 📝 **Refined Apple Editorial Copywriting**: Rewritten bilingual Chinese & English headlines and controls with calm clarity and zero clutter.
- ✅ **Fully Verified**: 20/20 automated tests green + full multi-stage & rapid-interaction browser stress testing passed.
