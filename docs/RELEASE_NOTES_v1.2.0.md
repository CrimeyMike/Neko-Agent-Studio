## 🐾 Neko Agent Studio v1.2.0 — Double-Click Standalone Apps & Desktop Shortcuts!

**Zero command line needed!** Download the standalone archive for your OS, unzip, and **double-click to open Neko Agent Studio right in your browser** — no Node.js installation required!

**彻底告别命令行！** 从本版本起，直接下载对应系统的独立压缩包，解压后**双击即刻打开 Neko Agent Studio 可视化控制台**——无需安装 Node.js，并附带一键创建桌面快捷方式！

---

### 📦 Which File Should I Download? / 我该下载哪个包？

| Download File | Platform | Requirements | How to Launch / 启动方式 |
| :--- | :--- | :--- | :--- |
| **`Neko-Agent-Studio-win-x64.zip`** *(Recommended)* | 🪟 **Windows (64-bit)** | **None (免装 Node.js)** | Unzip → double-click **`Neko-Agent-Studio.exe`** (optional: double-click **`Create-Desktop-Shortcut.bat`** to add a Desktop icon!) |
| **`Neko-Agent-Studio-macos-arm64.zip`** | 🍎 **macOS (Apple Silicon)** | **None (免装 Node.js)** | Unzip → open **`Neko Agent Studio.app`** or **`Start-Neko-Agent-Studio.command`** |
| **`Neko-Agent-Studio-linux-x64.tar.gz`** | 🐧 **Linux (x64)** | **None (免装 Node.js)** | Extract → run `./neko-agent-studio` (or `./install-desktop-shortcut.sh` for app menu icon) |
| **`Neko-Agent-Studio-portable.zip`** *(~67 KB)* | 🌐 **All OS (Ultra-Light)** | Node.js >= 18 | Unzip → double-click **`Start-Neko-Agent-Studio.bat`** / **`Start-Neko-Agent-Studio.command`** / **`start-neko-studio.sh`** |
| **`neko-agent-1.2.0.tgz`** | 💻 **Developers / npm** | Node.js >= 18 | `npm i -g ./neko-agent-1.2.0.tgz` or `npx github:CrimeyMike/Neko-Agent-Studio` |

---

### ✨ What's New in v1.2.0 / 更新内容

- 🚀 **True Standalone Executables (Node SEA)**: Self-contained binaries for Windows (`.exe`), macOS (`.app` + `.command`), and Linux with all Studio UI assets (`web/`) embedded directly inside — zero external files, zero Node.js setup!
- 🖥️ **One-Click Desktop Shortcut Creators**:
  - Windows: Double-click `Create-Desktop-Shortcut.bat` to place a **`Neko Agent Studio`** shortcut right on your Desktop.
  - Linux: Run `./install-desktop-shortcut.sh` to register an application launcher entry.
- 🎒 **Ultra-Light Portable Edition (~67 KB)**: Includes ready-to-click `.bat`, `.command`, and `.sh` launchers for users who already have Node.js.
- ✅ **Full 9/9 Cross-Platform CI Green**: Verified across Ubuntu, macOS, and Windows on Node.js 18, 20, and 22.
