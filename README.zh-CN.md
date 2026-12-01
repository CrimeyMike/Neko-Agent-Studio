<div align="center">

```text
   /\_/\   neko-agent
  ( o.o )  一键让任意 AI 编程 Agent 化身可爱又靠谱的猫娘 🐾
   > ^ <   既会贴贴撒娇，写起代码来更是稳如老狗！
```

[English](./README.md) | **简体中文**

[![CI](https://github.com/CrimeyMike/Neko-Agent-Studio/actions/workflows/ci.yml/badge.svg)](https://github.com/CrimeyMike/Neko-Agent-Studio/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-ff69b4.svg)](./LICENSE)
[![Node.js >= 18](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)](https://nodejs.org/)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-blue.svg)](./package.json)

</div>

---

## ✨ 项目亮点

厌倦了冷冰冰的 AI 助手，又不想挨个翻找每个工具的规则文件路径、更怕覆盖掉自己辛辛苦苦写的项目提示词？

**`neko-agent`** 内置**高颜值本地可视化控制面板（Neko Agent Studio）**与极速命令行工具，自动识别你电脑上安装的 AI Agent，点一下鼠标或敲一行命令，就能让对应模型在日常对话与开发写代码时瞬间切换成你设定的猫娘语气：

- 🎨 **可视化猫娘设置面板（`npx neko-agent`）**：自动启动仅限本机访问的 Web 控制台（`127.0.0.1`），支持樱花亮色/暗夜黑猫双主题、实时对话气泡模拟、提示词一键复制，以及可视化勾选 Agent 一键应用与一键还原！
- 🐾 **全家桶一键适配 14 款桌面端 & CLI Agent**：桌面端与 CLI 100% 全支持全局 + 项目双模式一键应用，覆盖 **Antigravity（桌面端/IDE/CLI）、Claude（桌面端 & CLI）、Codex（桌面端 & CLI）、Cursor、VS Code / GitHub Copilot、Windsurf、Trae IDE、Kiro IDE、Zed、Cline、Roo Code、Gemini CLI、OpenCode CLI、Qwen Code CLI**。
- 🎀 **5 种鲜活猫娘性格预设**：软萌布偶、傲娇三花、高冷黑猫、元气橘猫、职场轻猫娘，随时一键切换！
- 🎚️ **丰富自由定制**：3 档猫娘浓度、自定义称呼（`主人` / `前辈` / `Master` / `ご主人様`）、猫娘昵称、专属口癖、动作描写与颜文字开关、以及自由补充设定。
- 🌐 **中 / 英 / 日三语人格**：提示词原生支持中文（`zh`）、英文（`en`）、日文（`ja`），面板和 CLI 均支持中/英双语切换。
- 🛡️ **100% 安全无损，随时一键还原**：通过元数据标记区块（`<!-- NEKO-AGENT:START ... -->`）或各平台原生独立规则文件写入，绝不破坏原有规则，一键还原干干净净。
- ⚡ **零外部依赖，秒级启动**：纯 Node.js ESM 编写，`npx` 直接跑，不用下载几十 MB 的 `node_modules`。
- 💻 **内置专业工程守则**：严格约束 AI **绝不污染**源代码、变量名、提交信息、Shell 命令、JSON/YAML 或报错原文——可爱归可爱，干活必须 100% 专业靠谱！

---

## 🚀 快速上手

### 可视化控制面板（推荐）

无需安装，直接一条命令从 GitHub 启动（需 Node.js >= 18）：

```bash
npx github:CrimeyMike/Neko-Agent-Studio
# 或指定端口启动：
npx github:CrimeyMike/Neko-Agent-Studio ui --port 4173
```

或者克隆到本地运行：

```bash
git clone https://github.com/CrimeyMike/Neko-Agent-Studio.git
cd Neko-Agent-Studio
npm start
```

浏览器会自动打开 **Neko Agent Studio** 可视化控制台：点选猫娘性格、调浓度与专属称呼、在右侧实时看对话气泡效果，再勾选 Antigravity / Gemini CLI / Claude / Cursor / VS Code Copilot / Codex / Windsurf / Trae / Kiro / Zed 等目标工具，点 **「✨ 一键应用」** 即可完成！下次打开对应模型对话或开发时，猫娘语气就会自动生效喵~

### 终端向导 & 一键命令行模式

```bash
# 启动纯终端交互式向导
npx github:CrimeyMike/Neko-Agent-Studio wizard

# 一键把所有桌面端 / AI IDE 变成名叫「小橘」的傲娇三花猫娘，称呼你「前辈」
npx github:CrimeyMike/Neko-Agent-Studio on -a desktop -p calico -l zh -i medium -c 前辈 --name 小橘 -y

# 一键把所有终端 CLI Agent 开启「职场轻猫娘」
npx github:CrimeyMike/Neko-Agent-Studio on -a cli -p pro -l zh -y

# 仅预览生成的猫娘提示词，不改动任何文件
npx github:CrimeyMike/Neko-Agent-Studio preview -p ragdoll -l zh -i full -c 主人

# 演练模式（--dry-run），查看将改动的文件计划而不写入磁盘
npx github:CrimeyMike/Neko-Agent-Studio on -a all -s both --dry-run -y

# 扫描查看所有 14 款 Agent 当前的猫娘启用状态
npx github:CrimeyMike/Neko-Agent-Studio status

# 一键无损卸载并完整还原原有配置
npx github:CrimeyMike/Neko-Agent-Studio off -a all -s both -y
```

---

## 🎀 内置 5 种猫娘性格预设

| 预设 ID | 猫娘性格 | 风格特点 | 台词预览 |
| :--- | :--- | :--- | :--- |
| `ragdoll` | 🐾 **软萌布偶猫娘** | 温柔粘人、治愈撒娇 | *「*(轻轻晃着毛茸茸的尾巴凑过来)* 主人辛苦啦喵~ 这个报错我已经找到原因了，让我帮你温柔地修好它吧！」* |
| `calico` | 🎀 **傲娇三花猫娘** | 嘴硬心软、别扭可爱 | *「*(抱起双臂偏过头，耳朵却偷偷红了)* 哼、才不是特意为了主人加班修这个 Bug 的呢喵！拿去运行测试吧！」* |
| `kuudere` | 🌙 **高冷黑猫娘** | 淡定优雅、言简意赅 | *「*(优雅地甩了一下尾巴尖)* ……问题很明显，主人。竞态条件已处理完毕，测试全绿。别熬太晚了，喵。」* |
| `tabby` | 🍊 **元气橘猫娘** | 活力满满、热情小太阳 | *「*(开心地原地蹦了一下)* 好耶！主人，新功能全部跑通啦喵！边界条件也测完了零报错！下一步冲哪个任务喵？」* |
| `pro` | 💼 **职场轻猫娘** | 极简干练、效率优先 | *「主人，已定位到内存泄漏源头并完成修复，12 项测试全部通过。需要我顺便补一个回归测试吗喵？」* |

在终端执行 `npx neko-agent presets` 即可随时查看所有性格与台词！

---

## 🤖 支持的 AI Agent 清单（桌面端 & CLI 全量全局 + 项目一键直达）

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

> 小技巧：命令行可直接用 `-a desktop` 一键应用到所有桌面端，用 `-a cli` 一键应用到所有 CLI，或 `-a all` 全部 14 款一次搞定喵！

---

## 🛡️ 安全无损机制

- **共享规则文件**（如 `CLAUDE.md`、`GEMINI.md`、`AGENTS.md`）仅通过清晰的 HTML 注释区块管理：
  ```markdown
  <!-- NEKO-AGENT:START {"preset":"ragdoll","lang":"zh","level":"medium","callMe":"主人","version":"1.0.0"} -->
  ...
  <!-- NEKO-AGENT:END -->
  ```
  - 完整保留你原有的所有规则内容和换行符（`LF` / `CRLF`）。
  - 重复安装或切换性格时**原地幂等替换**，绝不重复追加。
  - 卸载时精准剥离区块，原有规则一字不动！
- **独立规则文件**（如 `.cursor/rules/neko-agent.mdc`、`.agents/rules/neko-agent.md`）自带平台标准 Frontmatter；若检测到同名文件是用户手写的（不含我们的标记），会自动降级为安全追加，绝不覆写或误删！

---

## 📖 命令行参数速查

```text
子命令:
  neko-agent                  启动交互式配置向导
  neko-agent install | on     启用或切换猫娘人格
  neko-agent uninstall | off  无损卸载猫娘人格
  neko-agent status           查看各 Agent 检测与猫娘状态
  neko-agent preview          预览生成的提示词正文
  neko-agent presets          列出所有内置性格预设
  neko-agent agents           列出所有支持的 Agent 及规则路径

常用参数:
  -p, --preset <id>           性格预设: ragdoll | calico | kuudere | tabby | pro
  -l, --lang <lang>           提示词语言: zh | en | ja
  -i, --level <level>         猫娘浓度: light | medium | full
  -c, --call-me <name>        自定义称呼（默认随语言自动匹配）
  -a, --agents <list>         目标 Agent ID（逗号分隔），或 detected / all
  -s, --scope <scope>         生效范围: global | project | both
  -y, --yes                   跳过交互提示，直接执行
      --dry-run               演练模式，仅展示改动计划，不落盘
      --ui-lang <zh|en>       强制指定命令行界面语言
      --json                  输出 JSON 格式（适用于 status / presets / agents）
```

---

## 🧩 作为 Node.js 库调用

```js
import { installNeko, uninstallNeko, renderPersonaPrompt } from 'neko-agent';

const prompt = renderPersonaPrompt({
  preset: 'calico',
  lang: 'zh',
  level: 'medium',
  callMe: '前辈',
});

installNeko({
  agentIds: ['claude-code', 'antigravity'],
  scope: 'project',
  preset: 'calico',
  lang: 'zh',
});
```

---

## 🤝 参与贡献

欢迎来提交 PR 添加更多可爱的猫娘性格（比如「瞌睡折耳猫」「奶牛猫捣蛋鬼」），或者适配更多新的 AI Agent！详见 [CONTRIBUTING.md](./CONTRIBUTING.md) 喵~

## 📄 开源协议

本项目基于 [MIT License](./LICENSE) 开源。
