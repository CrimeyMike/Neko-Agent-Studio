## 🐾 Neko Agent Studio v1.3.0 — Custom Client Wallpaper Studio! / 一键自定义 AI 客户端背景！

Upload your favorite anime character or illustration (e.g., Sylphy / 希露菲 or any custom artwork), preview it live behind real IDE code, tune opacity, blur & fit mode (`Cover` / `Corner Portrait` / `Contain`), and apply or revert in one click across your AI workspace!

上传你喜欢的二次元角色立绘或壁纸（比如希露菲等任意自定义图片），实时预览代码叠加效果，自由调节透明度、模糊度与构图模式（`全屏铺满` / `右下立绘` / `居中适应`），一键同步到你的 AI 客户端并支持随时无损还原！

---

### 📦 Which File Should I Download? / 我该下载哪个包？

| Download File | Platform | Requirements | How to Launch / 启动方式 |
| :--- | :--- | :--- | :--- |
| **`Neko-Agent-Studio-win-x64.zip`** *(Recommended)* | 🪟 **Windows (64-bit)** | **None (免装 Node.js)** | Unzip → double-click **`Neko-Agent-Studio.exe`** (optional: **`Create-Desktop-Shortcut.bat`** for a Desktop icon!) |
| **`Neko-Agent-Studio-macos-arm64.zip`** | 🍎 **macOS (Apple Silicon)** | **None (免装 Node.js)** | Unzip → open **`Neko Agent Studio.app`** or **`Start-Neko-Agent-Studio.command`** |
| **`Neko-Agent-Studio-linux-x64.tar.gz`** | 🐧 **Linux (x64)** | **None (免装 Node.js)** | Extract → run `./neko-agent-studio` (or `./install-desktop-shortcut.sh` for app menu icon) |
| **`Neko-Agent-Studio-portable.zip`** *(~76 KB)* | 🌐 **All OS (Ultra-Light)** | Node.js >= 18 | Unzip → double-click **`Start-Neko-Agent-Studio.bat`** / **`Start-Neko-Agent-Studio.command`** / **`start-neko-studio.sh`** |
| **`neko-agent-1.3.0.tgz`** | 💻 **Developers / npm** | Node.js >= 18 | `npm i -g ./neko-agent-1.3.0.tgz` or `npx github:CrimeyMike/Neko-Agent-Studio` |

---

### ✨ What's New in v1.3.0 / 更新内容

- 🖼️ **Custom Client Wallpaper Studio (`背景定制` / `Wallpaper`)**:
  - Drag & drop or click to upload custom local images (`PNG` / `JPG` / `WEBP` / `GIF`, up to 15 MB, stored purely locally in `~/.neko-agent/wallpapers/`).
  - **Live IDE Code Overlay Preview**: Test character positioning & text legibility in real time before writing a single byte.
  - **3 Layout Modes**: `全屏铺满 / Fullscreen Cover`, `右下立绘 / Corner Portrait` (tailored for anime character art!), and `居中适应 / Centered Contain`, plus **Opacity** (`5%–65%`) & **Blur** (`0–16px`) sliders.
- 🖥️ **10 Supported Client Targets**:
  - **Native Instant**: Neko Agent Studio itself, Windows Terminal (`profiles.defaults.backgroundImage`), Kitty (`kitty.conf`), and Ghostty (`config`).
  - **AI IDEs (Zero Core-File Tampering)**: Antigravity IDE, VS Code, Cursor, Windsurf, Trae IDE, and Kiro IDE — safely writes standard `background.fullscreen` keys into `User/settings.json` (paired with the official `shalldie.background` extension, with a one-click copy ID button in Studio) plus `~/.neko-agent/styles/neko-wallpaper.css`.
- 🛡️ **Safe, Reversible & Backed Up**:
  - Automatic first-time config backup under `~/.neko-agent/backups/`, comment-preserving JSONC parser, Dry Run preview mode, and one-click Revert that restores your original settings cleanly.
- ✅ **Full Automated Test Coverage**: Expanded unit & integration test suite (`test/wallpaper.test.js`, 20/20 passing across Node.js 18 / 20 / 22+).
