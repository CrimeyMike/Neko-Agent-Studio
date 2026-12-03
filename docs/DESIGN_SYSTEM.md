# Neko Agent Studio — Apple Human Interface Design System (v2.0)

> **Design Philosophy**: Clarity, Deference, and Depth — inspired by **Apple Human Interface Guidelines (macOS Sequoia / Tahoe Liquid Glass)** and **Apple.com Editorial Product Storytelling**.
>
> Every surface recedes quietly so the user's catgirl companion, live dialogue, and workspace choices take center stage. Zero decorative clutter, zero technical jargon, zero visual friction.

---

## 1. Graphic Design (平面设计)

### 1.1 Squircle & Superellipse Geometry
- **Outer Studio Surfaces**: `24px–26px` continuous curvature (`border-radius: 26px`)
- **Grouped Inset Cards & Tiles**: `16px`
- **Controls, Inputs & Thumbnails**: `12px`
- **Primary Actions & Navigation Pills**: Full capsule (`999px`)
- **macOS App Icon (`FAVICON_SVG` & Header Emblem)**: Smooth superellipse squircle (`64×64`, `rx="15"`) with soft studio light gradient and minimalist Bezier cat silhouette.

### 1.2 SF-Style Monochrome Iconography
- Consistent `1.65px` stroke weight, `round` caps and joins, `16px–20px` optical frames.
- Authentic macOS window traffic-light dots (`#FF5F57`, `#FEBC2E`, `#28C840`) used exclusively on live application preview windows (Messages preview & IDE Wallpaper canvas).

### 1.3 Apple System Persona Finish Palette
Inspired by iMac & iPhone hardware finishes, each persona carries a calibrated Light/Dark system accent that gently tints the ambient studio backdrop and active swatch — while **Primary Action CTAs always remain unmistakable Apple Blue (`#0071E3` / `#0A84FF`)**:

| Persona | Finish Name | Light Accent | Dark Accent |
| :--- | :--- | :--- | :--- |
| `ragdoll` | Rose Pink | `#FF2D55` | `#FF375F` |
| `calico` | Coral Apricot | `#FF5E3A` | `#FF784E` |
| `kuudere` | Twilight Indigo | `#5856D6` | `#7D7AFF` |
| `tabby` | Sunlit Amber | `#FF9500` | `#FF9F0A` |
| `pro` | Titanium Blue | `#0071E3` | `#2997FF` |

---

## 2. Visual Design & Materials (视觉设计与材质)

### 2.1 Dual Modes — Studio Light (Default) & Obsidian Dark
| Token | Studio Light (`data-theme="light"`) | Obsidian Dark (`data-theme="dark"`) |
| :--- | :--- | :--- |
| Canvas Background | `#F5F5F7` | `#000000` |
| Elevated Surface | `#FFFFFF` (`rgba(255,255,255,0.82)` glass) | `#1C1C1E` (`rgba(28,28,30,0.78)` glass) |
| Secondary Inset Well | `#F5F5F7` / `rgba(118,118,128,0.08)` | `#2C2C2E` / `rgba(118,118,128,0.20)` |
| Primary Ink | `#1D1D1F` | `#F5F5F7` |
| Secondary Ink | `#6E6E73` | `#A1A1A6` |
| Tertiary Ink | `#86868B` | `#6E6E73` |
| Hairline Border | `rgba(0,0,0,0.06)` | `rgba(255,255,255,0.10)` |
| Primary Action CTA | `#0071E3` (hover `#0077ED`) | `#0A84FF` (hover `#2997FF`) |
| System Positive Green | `#34C759` | `#30D158` |
| System Destructive Red | `#FF3B30` | `#FF453A` |

### 2.2 Translucent Vibrancy & Liquid Glass
- **Sticky Navigation Bar (`56px`)**: Full-bleed frosted vibrancy (`backdrop-filter: saturate(180%) blur(24px)`) with `0.5px` separator hairline.
- **Custom Studio Wallpaper Harmony**: When a user sets a custom wallpaper on Neko Agent Studio, all elevated cards adapt seamlessly into translucent frosted glass with crisp specular top rims (`inset 0 1px 0 rgba(255,255,255,0.75)`), keeping text contrast above WCAG AA while letting the artwork breathe gently behind.

---

## 3. Typography & Editorial Copywriting (文字布局与内容规范)

### 3.1 Font Stack
- **Display & UI**: `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", sans-serif`
- **Code & Paths**: `"SF Mono", ui-monospace, Menlo, Monaco, Consolas, monospace`

### 3.2 Editorial Type Scale
- **Stage Headline**: `clamp(28px, 3.2vw, 38px)`, weight `700`, line-height `1.12`, tight optical tracking (`-0.028em`). Paired with a calm secondary lead sentence in `#6E6E73` (`16px–17px`).
- **Card Title**: `19px–21px`, weight `600`, tracking `-0.018em`.
- **Body & Dialogue**: `15px`, weight `400`, line-height `1.55`.
- **Control Labels**: `13px`, weight `600`, secondary ink.
- **Paths & Counters**: `12px`, `font-variant-numeric: tabular-nums`.

### 3.3 Copywriting Principles
- **Human, Poetic, Direct**: Every headline tells a clear story in one breath (e.g., *"挑一只合拍的猫娘。五种鲜明性格，同样可靠的工程水准。"* / *"Choose your companion. Five distinct personalities. One uncompromising standard of engineering."*).
- **Zero Technical Jargon in Chrome**: No system codes, no telemetry strings, no ALL-CAPS labels shouting for attention.

---

## 4. Interaction & Spring Motion Design (交互与动效设计)

### 4.1 Apple Physics Curves
- `--ease-apple`: `cubic-bezier(0.22, 1, 0.36, 1)` — smooth primary deceleration for stage entrances and surface hovers.
- `--ease-spring`: `cubic-bezier(0.34, 1.38, 0.64, 1)` — subtle tactile rebound for sliding segmented thumbs, toggle switches, and circular checkmarks.
- `--ease-sheet`: `cubic-bezier(0.32, 0.72, 0, 1)` — native iOS/macOS disclosure and drawer choreography.

### 4.2 Signature Interactive Components
1. **Sliding Liquid-Glass Segmented Controls**: Both the centered 4-tab top navigation bar and every inline segmented control compute live geometry (`offsetLeft` & `offsetWidth`) to slide a real elevated thumb smoothly across options.
2. **macOS System Switches & Progress-Filled Range Sliders**: Authentic `#34C759` switches and blue-filled slider tracks (`--range-pct`) with elevated `20px` white circular knobs.
3. **iMessage Live Dialogue Preview**: Right-aligned Apple Blue user bubbles and left-aligned neutral catgirl reply bubbles with smooth scenario crossfade (`开发排障` / `日常问候`).
4. **Smooth CSS Grid Disclosures**: Expandable drawers animate seamlessly via `grid-template-rows: 0fr → 1fr` paired with a rotating SF chevron.
5. **Floating Control-Center HUD Toast**: Centered frosted notification pill gliding down from beneath the top navigation bar.
6. **Full Keyboard & Motion Accessibility**: Crisp `4px` Apple Blue focus halos (`:focus-visible`), `Alt+1..4` view switching, `Esc` dismiss, and full `@media (prefers-reduced-motion: reduce)` respect.

---

## 5. Layout & Spatial Rhythm (排布与空间秩序)

- **Centered Editorial Grid**: `max-width: 1120px`, `32px` desktop gutters, balanced `20px` card spacing.
- **Unified 4-View Architecture**:
  1. **Persona (`选择人格`)**: Asymmetric `1.42fr / 1fr` Apple Store spotlight + finish selector list.
  2. **Tone (`调校语气`)**: `1.04fr / 0.96fr` macOS Settings tuning panel + live Messages/Source window.
  3. **Deploy (`部署到客户端`)**: Single calm macOS Settings sheet with configuration recap, scope selector, 2-column detected clients, and progressive disclosure for additional clients.
  4. **Wallpaper (`自定义背景`)**: `1.12fr / 0.88fr` macOS IDE live code overlay canvas + Photos filmstrip + wallpaper controls & client targets.
- **Single Focal Action Bar**: Each view concludes with a serene bottom navigation bar carrying exactly one iconic Apple Blue primary pill CTA on the right.
