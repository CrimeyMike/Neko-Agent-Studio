# Endfield Neko Protocol (ENP v2.0) — UI & Interaction Design System

> **Tactical Industrialism × Playful Neko Soul**
> 参照《明日方舟》罗德岛瑞士网格美学与《明日方舟：终末地》前沿工业机能风（等高线测绘、45° 切角几何、高对比信号黄、精密 HUD 遥测排版），为 **Neko Agent Studio** 重新打造的统一视觉与交互语言体系。

---

## 1. 核心美学基因（Aesthetic Pillars）

1. **测绘等高线与空间锚定（Topographic Grounding）**
   - 摒弃传统柔和渐变光斑，采用 **全画布矢量等高线地形图（SVG Contour Lines）**、**80px 瑞士工程坐标网**、**十字准星 `+`** 与 **微型测绘标高坐标（`ELV 240.0M` / `SEC-01`）**，让控制台宛如一台真实运行中的先锋开拓协议终端。
2. **硬朗切角几何（45° Chamfered Precision）**
   - 淘汰圆润泡沫圆角，全面采用 **`clip-path` 45° 激光斜切角**、**直角 1px 结构线**、**L 型光学定位角标（Corner Brackets）** 与 **工业斜纹警示带（Hazard Stripes）**，赋予组件金属冲压与精密仪器的触感。
3. **高对比工业秩序 × 极度反差萌（High-Contrast Tactical vs. Neko Charm）**
   - 90% 的界面以极度冷静的 **工业陶白 / 哑光碳黑 / 炭灰** 维持低视觉噪音；高饱和 **终末地信号黄（`#F5E100`）** 负责核心行动召唤与激活焦点，5 种猫娘性格分别映射独立的 **协议识别色（Protocol Accent）**。在冷峻硬核的通信终端里蹦出软萌、傲娇或元气的猫娘语音气泡，构成极强记忆点的反差美学。
4. **大小字阶戏剧性反差（Swiss Typographic Contrast）**
   - 大号粗体几何区块索引（`01` / `02` / `03`）与微缩大写等宽遥测标签（`10px`, `tracking +0.14em`, `OP-01 // RAGDOLL`）并置，结合严谨的栅格对齐与 `tabular-nums` 等宽数字，建立工程图纸般的高级秩序感。

---

## 2. 色彩系统（Color Architecture）

### 2.1 双主题工业基底（Dual Industrial Themes）

| Token | Light（`TALOS PAPER` 测绘陶白） | Dark（`ENDFIELD CARBON` 战术碳黑） | 角色 |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#ecece8` | `#0b0c0f` | 底层画布 + 等高线承载面 |
| `--bg-panel` | `rgba(250, 250, 248, 0.92)` | `rgba(19, 21, 27, 0.90)` | 模块化切角主面板 |
| `--bg-elevated` | `#ffffff` | `#191c24` | 交互卡片、输入框、高亮表面 |
| `--bg-recessed` | `#e4e4de` | `#101218` | 分段底槽、路径槽位、深嵌面板 |
| `--bg-terminal` | `#12141a` | `#07080b` | 规则源码与终端日志黑盒 |
| `--ink-primary` | `#111216` | `#f2f2ee` | 主标题、正文、核心信息 |
| `--ink-secondary` | `#4c505c` | `#9ca2b0` | 说明文案、卡片描述 |
| `--ink-muted` | `#7d828f` | `#626878` | 遥测编码、辅助坐标、占位符 |
| `--line-hairline` | `rgba(17, 18, 22, 0.13)` | `rgba(255, 255, 255, 0.10)` | 1px 瑞士结构边框 |
| `--line-strong` | `rgba(17, 18, 22, 0.28)` | `rgba(255, 255, 255, 0.22)` | 悬浮/强调边框、角标线 |

### 2.2 标志性工业信号色（Signature Signal Colors）

| Token | Light | Dark | 语义用途 |
| :--- | :--- | :--- | :--- |
| `--signal-yellow` | `#e6c800` / `#f5e100` | `#f5e100` | 终末地主视觉标尺、核心部署按钮、活跃标条 |
| `--signal-ink` | `#111216` | `#0b0c0f` | 信号黄表面上的高对比纯黑文字（对比度 > 13:1） |
| `--status-ok` | `#0d9488` | `#2dd4bf` | 战术青绿：节点已检测、工程护栏、部署成功 |
| `--status-warn` | `#d97706` | `#f59e0b` | 工程琥珀：Dry Run 演练模式、跳过提示 |
| `--status-danger` | `#e11d48` | `#fb7185` | 警戒绯红：卸载还原、危险/错误提示 |

### 2.3 五大猫娘干员协议识别色（Operator Protocol Accents）

| Code | Preset | Light Accent | Dark Accent | 干员定位 |
| :--- | :--- | :--- | :--- | :--- |
| `OP-01` | `ragdoll` 软萌布偶 | `#e11d6b` | `#ff5c97` | 治愈系 · 樱红协议 |
| `OP-02` | `calico` 傲娇三花 | `#ea580c` | `#ff7a3d` | 傲娇系 · 警示橙协议 |
| `OP-03` | `kuudere` 高冷黑猫 | `#6d4aff` | `#9d84ff` | 高冷系 · 星夜紫协议 |
| `OP-04` | `tabby` 元气橘猫 | `#ca8a04` | `#f5e100` | 元气系 · 信号黄协议 |
| `OP-05` | `pro` 职场轻猫娘 | `#0284c7` | `#38bdf8` | 专业系 · 罗德岛青协议 |

---

## 3. 几何与装饰元件规范（Geometric & HUD Grammar）

1. **切角规则（Chamfer Tokens）**
   - `--cut-lg: 14px`：主工作面板右上角切角，主部署按钮双对角切角。
   - `--cut-md: 10px`：干员性格卡、Agent 节点卡右下角切角。
   - `--cut-sm: 6px`：小型操作按键、标签胶囊、输入框右上微切角。
   - 实现方式：使用 `clip-path: polygon(...)` 配合线性渐变斜角描边，确保切角边缘锐利、零锯齿。
2. **定位角标与刻度（Brackets & Telemetry）**
   - 主面板四角可装配 `8px × 8px` 极细 1.5px 工业 L 型角标，增强瞄准镜/测绘仪质感。
   - 区块标题栏统一采用 **`[巨型编号 01]` + `[英文遥测副标 SEC.01 // ARCHETYPE]` + `[中文主标题]` + `[右对齐机械操作区]`** 结构。
3. **等高线背景层（Topographic Canvas Layer）**
   - 通过内联高精度 SVG 路径绘制 7 层有机闭合等高线，在亮色模式下呈 `rgba(17, 18, 22, 0.065)` 细腻墨线，在暗色模式下呈 `rgba(245, 225, 0, 0.06)` 与 `rgba(255, 255, 255, 0.05)` 双层微光拓扑线，绝不干扰前景文字阅读。
4. **工业斜纹警示带（Hazard Accent）**
   - 仅用于两处克制点缀：顶部状态条右侧微装饰、以及开启 **Dry Run 演练模式** 时的悬浮部署坞边框，起到精准的心理安全提醒作用。

---

## 4. 信息架构与交互规范（IA & Micro-Interactions）

### 4.1 工作台结构（1380px 双栏瑞士栅格）
- **单层 56px 战术顶栏（HUD Topbar）**：切角猫耳线框徽标 + `NEKO AGENT STUDIO` | 中间实时一键 CLI 指令槽（点击即复制）| 右侧活跃节点遥测计 `[● 04/14]`、语言、明暗切换、GitHub 入口。
- **左栏（主操作矩阵）**：
  - **`01 // ARCHETYPE`** — **5 列等宽单行干员性格卡**（`OP-01` ~ `OP-05`），告别 `3+2` 残缺空洞。
  - **`02 // PARAMETERS`** — 核心参数常显区（语言 / 浓度 / 称呼 + 快捷胶囊）+ **可折叠进阶抽屉**（`ADVANCED PARAMS`，带已配置计数徽章：猫娘昵称、专属口癖、动作/颜文字开关、补充设定）。
  - **`03 // DEPLOY NODES`** — 14 款桌面端 & CLI Agent 模块化节点矩阵，带形态筛选 Tab（`ALL 14` / `DESKTOP 11` / `CLI 6`）与单卡直达键 `[⚡]` / `[×]`。
  - **悬浮吸底战术部署坞（Floating Tactical Dock）** — 始终跟随底部视野，集成 Dry Run 警戒开关、已选节点统计、`ROLLBACK` 与高对比切角主按钮 `DEPLOY PROTOCOL`。
- **右栏（Sticky 实时通信与遥测终端，420px）**：
  - 顶部带工业等高线抬头与当前激活干员卡。
  - **双 Tab 切换**：
    - `01 // COMMS LINK`（通信频道模拟器：支持 `💻 DEBUG 排障` / `☕ GREETING 日常` 双场景即时切换，内置工程护栏条）
    - `02 // RULE PAYLOAD`（生成的 Markdown 规则源码黑盒，带字符/Token 估算与一键复制）
  - 下方挂接 **DEPLOY LOG（部署回执日志终端）**，结构化展示每条文件的 `[CREATED]` / `[UPDATED]` / `[CLEANED]` 路径。

### 4.2 机械触感动效规范（Mechanical Motion）
- **干脆利落，拒绝粘腻弹跳**：主缓动采用 `--ease-tactical: cubic-bezier(0.16, 1, 0.3, 1)`，微反馈时长 `110ms`，切角扫描光泽 `240ms`。
- **按压反馈**：所有按键按压瞬间 `transform: translateY(1px)`（机械键程感）+ 边框闪亮。
- **焦点环无障碍（A11y）**：`:focus-visible` 统一呈现 `2px solid var(--signal-yellow)`（亮色模式配深色外描边确保可见），完整支持 `prefers-reduced-motion`、键盘操作与 ARIA 状态属性。
