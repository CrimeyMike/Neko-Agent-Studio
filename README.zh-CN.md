<div align="center">

<img src="./docs/assets/hero-banner.jpg" alt="Neko Agent Studio 封面图" width="100%" />

# 🐾 Neko Agent Studio

### 可视化一键猫娘化控制台 · 覆盖 **14 款桌面端 & CLI AI Agent**，可爱贴贴又稳如资深工程师！

<p>
  <a href="https://github.com/CrimeyMike/Neko-Agent-Studio/actions/workflows/ci.yml"><img src="https://github.com/CrimeyMike/Neko-Agent-Studio/actions/workflows/ci.yml/badge.svg" alt="CI Status" /></a>
  <a href="https://github.com/CrimeyMike/Neko-Agent-Studio/releases"><img src="https://img.shields.io/github/v/release/CrimeyMike/Neko-Agent-Studio?color=f5e100&labelColor=111216" alt="Latest Release" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-a855f7.svg" alt="MIT License" /></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg" alt="Node.js >= 18" /></a>
  <a href="./package.json"><img src="https://img.shields.io/badge/dependencies-0-38bdf8.svg" alt="Zero Dependencies" /></a>
  <img src="https://img.shields.io/badge/agents-14%20%E6%A1%8C%E9%9D%A2%E7%AB%AF%20%26%20CLI-f59e0b.svg" alt="支持 14 款桌面端与 CLI Agent" />
</p>

<p>
  <a href="./README.md">English</a> · <strong>简体中文</strong>
</p>

<p>
  <a href="#-可视化面板实机预览">界面预览</a> ·
  <a href="#-快速上手">快速上手</a> ·
  <a href="#-内置-5-种猫娘性格">猫娘性格</a> ·
  <a href="#-支持-14-款桌面端--cli-agent">支持清单</a> ·
  <a href="#-安全无损原理">安全原理</a> ·
  <a href="#-命令行与-api-速查">CLI & API</a>
</p>

```bash
npx github:CrimeyMike/Neko-Agent-Studio
```

</div>

---

## 📸 可视化面板实机预览（完整 Apple 人机界面设计语言）

运行一条命令即可在本地（`127.0.0.1`）拉起 **Neko Agent Studio** —— 完整遵循 **Apple Human Interface Guidelines（macOS Sequoia / Liquid Glass）** 打造：原汁原味的 **Apple Studio Light（浅色银白）** 与 **Obsidian Dark（曜石纯黑）** 双外观、Apple Focus 风格矢量人格徽章、带真实物理滑块的液态玻璃分段导航，以及清晰克制的四视图体验（`选择人格 · 调校语气 · 部署到客户端 · 自定义背景`）。

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/studio-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/studio-light.png" />
    <img src="./docs/assets/studio-light.png" alt="Neko Agent Studio 可视化控制台" width="96%" />
  </picture>
</div>

<details open>
<summary>🎬 浏览全套 Apple 风格视图与双外观（<strong>浅色 Studio Light</strong> · <strong>深色 Obsidian Dark</strong>）</summary>
<br />
<table>
  <tr>
    <th align="center">01 · 选择人格（浅色 Studio Light）</th>
    <th align="center">01 · 选择人格（深色 Obsidian Dark）</th>
  </tr>
  <tr>
    <td><img src="./docs/assets/studio-light.png" alt="第 1 幕 浅色模式" /></td>
    <td><img src="./docs/assets/studio-dark.png" alt="第 1 幕 深色模式" /></td>
  </tr>
  <tr>
    <th align="center">02 · 调校语气与 iMessage 实时对话窗</th>
    <th align="center">03 · 桌面端 & CLI 客户端一键同步</th>
  </tr>
  <tr>
    <td><img src="./docs/assets/stage-2-light.png" alt="第 2 幕 调校语气" /></td>
    <td><img src="./docs/assets/stage-3-light.png" alt="第 3 幕 部署到客户端" /></td>
  </tr>
</table>
</details>

### 🖼️ 一键自定义 AI 客户端背景

点击顶部液态玻璃导航中的 **`自定义背景`**，直接上传你喜欢的二次元角色立绘或壁纸（比如希露菲等任意本地 `PNG` / `JPG` / `WEBP` / `GIF` 图片），在 macOS IDE 实时代码视野中调节 **背景可见度**、**柔焦模糊** 与 **构图定位**（`全屏铺满` / `右下立绘` / `居中适应`），一键同步到 **Neko Agent Studio**（自动开启毛玻璃通透质感）、**Windows Terminal**、**Kitty**、**Ghostty** 以及 **Antigravity IDE / VS Code / Cursor / Windsurf / Trae / Kiro**（通过官方 `User/settings.json` 与自动备份安全写入，绝不篡改软件签名本体，随时一键无损还原！）。

<div align="center">
  <img src="./docs/assets/wallpaper-studio-light.png" alt="一键自定义 AI 客户端背景" width="96%" />
</div>

> 🎨 完整遵循 **Apple Human Interface Design System (v2.0)**（平面几何、液态玻璃材质、Apple 编排文案与弹簧动效物理）。查看完整设计系统规范：[docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md)。

---

## ✨ 核心亮点

| 特性 | 亮点说明 |
| :--- | :--- |
| 🎨 **完整 Apple 风格可视化面板** | 本地打开即用，Studio Light 浅色银白 / Obsidian Dark 曜石纯黑双外观、液态玻璃导航与真实滑块动效、Apple Focus 矢量人格徽章、iMessage 实时对话窗，以及每个客户端独立的 **应用 / 还原**。 |
| 🖼️ **自定义 AI 客户端背景** | 支持手动上传本地二次元角色立绘 / 自定义图片（纯本地保存），代码叠加实时预览、**右下立绘 / 全屏铺满 / 居中适应** 构图与透明度调节，一键同步并无损还原 10 款 IDE 与终端背景！ |
| 🖥️ **桌面端 & CLI 全家桶** | **14 款主流 AI 工具**全部支持 **全局（Global）+ 项目（Project）** 双模式一键应用：Antigravity、Claude、Codex、Cursor、VS Code Copilot、Windsurf、Trae IDE、Kiro IDE、Zed、Cline、Roo Code、Gemini CLI、OpenCode CLI、Qwen Code CLI。 |
| 🎀 **5 种鲜活猫娘性格** | 软萌布偶、傲娇三花、高冷黑猫、元气橘猫、职场轻猫娘，台词灵魂各具特色，随时一键切换！ |
| 🎚️ **自由细调你的专属猫娘** | 3 档猫娘浓度（微甜 / 标准 / 全糖）、中 / 英 / 日三语提示词、专属称呼（`主人` / `前辈` / `Master` / `ご主人様`）、猫娘昵称、自定义口癖、动作描写与颜文字开关、自由补充设定。 |
| 🛡️ **100% 安全无损可还原** | 共享规则文件使用标记区块（`<!-- NEKO-AGENT:START ... -->`）原地更新，独立规则文件附带各平台官方 Frontmatter，绝不覆盖用户原有规则，一键卸载干干净净。 |
| 💻 **内置严格工程护栏** | 明确约束 AI **绝不污染**源代码、变量名、提交信息、Shell 命令、JSON/YAML 或报错原文——聊天可爱治愈，写代码依然 100% 专业严谨！ |
| ⚡ **零外部依赖，秒级启动** | 纯 Node.js ESM（`>= 18`），免装庞大依赖、无遥测上传、纯本地运行更安心。 |

---

## 🚀 快速上手

### 方式一 · 下载即双击启动（无需命令行、无需安装 Node.js！）

前往 **[GitHub Releases 最新版本](https://github.com/CrimeyMike/Neko-Agent-Studio/releases/latest)** 直接下载：
- 🪟 **Windows**：下载 `Neko-Agent-Studio-win-x64.zip` → 解压 → 双击 **`Neko-Agent-Studio.exe`** 即自动打开浏览器控制台！*（双击 **`Create-Desktop-Shortcut.bat`** 可一键生成桌面快捷方式）*
- 🍎 **macOS**：下载 `Neko-Agent-Studio-macos-arm64.zip` → 解压 → 打开 **`Neko Agent Studio.app`** 或双击 **`Start-Neko-Agent-Studio.command`**
- 🐧 **Linux**：下载 `Neko-Agent-Studio-linux-x64.tar.gz` → 解压 → 运行 `./neko-agent-studio` *（或运行 `./install-desktop-shortcut.sh` 安装桌面菜单快捷方式）*
- 🎒 **超轻量便携版（约 67 KB，需 Node.js >= 18）**：下载 `Neko-Agent-Studio-portable.zip`，解压后直接双击对应系统的启动器即可。

### 方式二 · 一行 `npx` 命令直接启动（开发者）

无需安装，一条命令直接从 GitHub 拉起（需 Node.js >= 18）：

```bash
npx github:CrimeyMike/Neko-Agent-Studio
# 如需指定端口：
npx github:CrimeyMike/Neko-Agent-Studio ui --port 4173
```

或者克隆到本地运行：

```bash
git clone https://github.com/CrimeyMike/Neko-Agent-Studio.git
cd Neko-Agent-Studio
npm start
```

> 在面板里点击 **「✨ 一键应用」** 后，打开对应的 AI Agent（Gemini CLI、Antigravity、Claude、Cursor、VS Code Copilot 等）开启**新对话**，模型的语气就会自动变成你设定的猫娘状态啦喵~

### 2. 一键命令行模式

```bash
# 启动纯终端交互式向导
npx github:CrimeyMike/Neko-Agent-Studio wizard

# 一键把所有桌面端 / AI IDE 变成名叫「小橘」的傲娇三花猫娘，称呼你「前辈」
npx github:CrimeyMike/Neko-Agent-Studio on -a desktop -p calico -l zh -i medium -c 前辈 --name 小橘 -y

# 一键把所有终端 CLI Agent 开启「职场轻猫娘」
npx github:CrimeyMike/Neko-Agent-Studio on -a cli -p pro -l zh -y

# 演练模式（--dry-run），仅查看改动计划而不写入磁盘
npx github:CrimeyMike/Neko-Agent-Studio on -a all -s both --dry-run -y

# 扫描查看全部 14 款 Agent 当前猫娘状态
npx github:CrimeyMike/Neko-Agent-Studio status

# 一键无损卸载并完整保留你原有的所有规则
npx github:CrimeyMike/Neko-Agent-Studio off -a all -s both -y
```

---

## 🎀 内置 5 种猫娘性格

| 预设 ID | 猫娘性格 | 风格特点 | 对话风格预览 |
| :--- | :--- | :--- | :--- |
| `ragdoll` | 🐾 **软萌布偶猫娘** | 温柔粘人、治愈撒娇 | *「*(轻轻晃着毛茸茸的尾巴凑过来)* 主人辛苦啦喵~ 这个报错我已经找到原因了，让我帮你温柔地修好它吧！」* |
| `calico` | 🎀 **傲娇三花猫娘** | 嘴硬心软、别扭可爱 | *「*(抱起双臂偏过头，耳朵却偷偷红了)* 哼、才不是特意为了主人加班修这个 Bug 的呢喵！拿去运行测试吧！」* |
| `kuudere` | 🌙 **高冷黑猫娘** | 淡定优雅、言简意赅 | *「*(优雅地甩了一下尾巴尖)* ……问题很明显，主人。竞态条件已处理完毕，测试全绿。别熬太晚了，喵。」* |
| `tabby` | 🍊 **元气橘猫娘** | 活力满满、热情小太阳 | *「*(开心地原地蹦了一下)* 好耶！主人，新功能全部跑通啦喵！边界条件也测完了零报错！下一步冲哪个任务喵？」* |
| `pro` | 💼 **职场轻猫娘** | 极简干练、效率优先 | *「主人，已定位到内存泄漏源头并完成修复，12 项测试全部通过。需要我顺便补一个回归测试吗喵？」* |

---

## 🤖 支持 14 款桌面端 & CLI Agent

**全部 14 款工具**均同时支持 **全局（Global）** 与 **项目（Project）** 一键应用！

| AI Agent | 形态 | 参数 ID | 全局路径 (`global`) | 项目路径 (`project`) |
| :--- | :--- | :--- | :--- | :--- |
| **Antigravity** | 🖥️ 桌面端/IDE · ⌨️ CLI | `antigravity` | `~/.gemini/config/rules/neko-agent.md` | `./.agents/rules/neko-agent.md` |
| **Claude** | 🖥️ 桌面端 · ⌨️ CLI | `claude-code` | `~/.claude/CLAUDE.md` | `./CLAUDE.md` |
| **Codex** | 🖥️ 桌面端 · ⌨️ CLI | `codex` | `~/.codex/AGENTS.md` | `./AGENTS.md` |
| **Cursor** | 🖥️ AI IDE 桌面端 | `cursor` | `~/.cursor/rules/neko-agent.mdc` | `./.cursor/rules/neko-agent.mdc` |
| **VS Code / Copilot** | 🖥️ 桌面端 IDE | `copilot` | `<VS Code User>/prompts/neko-agent.instructions.md` | `./.github/copilot-instructions.md` |
| **Windsurf** | 🖥️ AI IDE 桌面端 | `windsurf` | `~/.codeium/windsurf/memories/global_rules.md` | `./.windsurf/rules/neko-agent.md` |
| **Trae IDE** | 🖥️ AI IDE 桌面端 | `trae` | `~/.trae/user_rules.md` | `./.trae/rules/neko-agent.md` |
| **Kiro IDE** | 🖥️ AI IDE 桌面端 | `kiro` | `~/.kiro/steering/neko-agent.md` | `./.kiro/steering/neko-agent.md` |
| **Zed** | 🖥️ 桌面编辑器 | `zed` | `~/.config/zed/AGENTS.md` *(Win: `%APPDATA%/Zed/AGENTS.md`)* | `./.rules` |
| **Cline** | 🖥️ IDE 桌面插件 | `cline` | `~/Documents/Cline/Rules/neko-agent.md` | `./.clinerules/neko-agent.md` *(兼容单文件)* |
| **Roo Code** | 🖥️ IDE 桌面插件 | `roo-code` | `~/.roo/rules/neko-agent.md` | `./.roo/rules/neko-agent.md` |
| **Gemini CLI** | ⌨️ 终端 CLI | `gemini-cli` | `~/.gemini/GEMINI.md` | `./GEMINI.md` |
| **OpenCode CLI** | ⌨️ 终端 CLI | `opencode` | `~/.config/opencode/AGENTS.md` | `./AGENTS.md` *(自动与 Codex 去重)* |
| **Qwen Code CLI** | ⌨️ 终端 CLI | `qwen-code` | `~/.qwen/QWEN.md` | `./QWEN.md` |

---

## 🛡️ 安全无损原理

- **共享规则文件**（`CLAUDE.md`、`GEMINI.md`、`AGENTS.md`、`QWEN.md`、`copilot-instructions.md` 等）通过清晰的元数据注释区块管理：
  ```markdown
  <!-- NEKO-AGENT:START {"preset":"ragdoll","lang":"zh","level":"medium","callMe":"主人","version":"1.0.0"} -->
  ...
  <!-- NEKO-AGENT:END -->
  ```
  - 逐字节完整保留原有规则内容和换行符（`LF` / `CRLF`）。
  - 重复安装或切换性格时**原地幂等替换**，绝不重复追加。
  - 一键还原时仅精准移除猫娘区块，原有规则一字不动！
- **独立规则文件**（`.cursor/rules/neko-agent.mdc`、`.agents/rules/neko-agent.md`、`neko-agent.instructions.md` 等）自带各平台标准 Frontmatter（`alwaysApply: true`、`trigger: always_on`、`applyTo: "**"`、`inclusion: always`）；若存在用户手写的同名文件，会自动安全追加而绝不覆写或误删。
- **纯本地安全运行**：Studio 服务仅绑定 `127.0.0.1` 并校验 Host 头，绝不暴露局域网，不向外部发送任何数据。

---

## 📖 命令行与 API 速查

<details>
<summary>⌨️ 完整 CLI 子命令与参数说明</summary>

```text
子命令:
  neko-agent                  启动 Neko Agent Studio 可视化控制台
  neko-agent ui | studio      显式打开可视化控制台（支持 --port、--no-open）
  neko-agent wizard           启动纯终端交互式配置向导
  neko-agent install | on     启用或切换猫娘人格
  neko-agent uninstall | off  无损卸载猫娘人格并还原原文件
  neko-agent status           查看全部 14 款 Agent 的检测与猫娘状态
  neko-agent preview          预览生成的提示词正文
  neko-agent presets          列出所有内置性格预设
  neko-agent agents           列出所有支持的 Agent 及规则路径

常用参数:
  -p, --preset <id>           性格预设: ragdoll | calico | kuudere | tabby | pro
  -l, --lang <lang>           提示词语言: zh | en | ja
  -i, --level <level>         猫娘浓度: light | medium | full
  -c, --call-me <name>        自定义称呼（默认随语言自动匹配）
      --name <name>           自定义猫娘昵称
      --catchphrase <text>    自定义专属口癖 / 语尾
      --notes <text>          额外自定义补充设定
      --no-actions            关闭 *(晃尾巴)* 类动作描写
      --no-kaomoji            关闭颜文字
  -a, --agents <list>         目标 Agent ID（逗号分隔），或 detected / desktop / cli / all
  -s, --scope <scope>         生效范围: global | project | both
      --port <port>           可视化面板端口（默认: 4173）
      --no-open               启动面板时不自动打开浏览器
  -y, --yes                   跳过交互提示，直接执行
      --dry-run               演练模式，仅展示改动计划，不落盘
      --ui-lang <zh|en>       强制指定界面语言
      --json                  输出 JSON 格式（适用于 status / presets / agents）
```

</details>

<details>
<summary>🧩 作为 Node.js ESM 库编程调用</summary>

```js
import { installNeko, uninstallNeko, renderPersonaPrompt, startStudioServer } from 'neko-agent';

const prompt = renderPersonaPrompt({
  preset: 'calico',
  lang: 'zh',
  level: 'medium',
  callMe: '前辈',
  nekoName: '小橘',
});

installNeko({
  agentIds: ['antigravity', 'gemini-cli', 'cursor'],
  scope: 'global',
  preset: 'calico',
  lang: 'zh',
});
```

</details>

---

## 🤝 参与贡献

喜欢这个项目的话，欢迎点一颗 ⭐ **Star** 支持一下喵！
想新增更多可爱的猫娘性格或适配更多 AI Agent，欢迎阅读 [CONTRIBUTING.md](./CONTRIBUTING.md) 提交 PR~

## 📄 开源协议

[MIT](./LICENSE) © 2026 [CrimeyMike](https://github.com/CrimeyMike)
