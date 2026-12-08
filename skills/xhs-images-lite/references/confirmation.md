# Confirmation Questions (Lite)

Concrete option templates for Step 2 Smart Confirm. Adapt to the current runtime's user-input tool (or numbered plain-text fallback).

## Step 2 — Smart Confirm Entry

Present the `📋 内容分析` + `🎨 推荐方案` summary first, then ask:

```yaml
header: Mode
question: 如何继续当前推荐方案？
options:
  - label: 1. ✅ 确认，按推荐生成（推荐）
    description: 采纳自动推荐的策略、风格与张数，生成大纲后直接出图
  - label: 2. 🎛️ 快速自定义
    description: 一次性微调策略/风格、版式、配色、张数或补充要求
  - label: 3. 📋 详细共创模式
    description: 先核对卖点与受众，再生成 3 套差异化大纲供选择
```

---

## Path B — Customize (Option 2)

Batch these 5 concise questions (leaving any item blank keeps the auto-recommendation):

```yaml
header: Style/Strategy
question: "策略与风格（当前：{strategy} + {style}）"
hint: |
  策略：A 故事共鸣 | B 干货信息 | C 视觉海报
  风格（13种，见 styles-lite.md）：editorial-poster / cute / fresh / warm / bold / minimal / retro / pop / notion / chalkboard / study-notes / screen-print / sketch-notes
```

```yaml
header: Layout
question: "默认版式（当前：{layout}）"
options: [varies（按页自动搭配）, sparse, balanced, dense, list, comparison, flow, mindmap, quadrant]
```

```yaml
header: Palette
question: "配色方案（当前：{palette or 默认}）"
options: [风格默认, macaron, warm, neon]
```

```yaml
header: Count
question: "图片张数（当前：{N}，范围 2-10）"
```

```yaml
header: Notes
question: "补充要求（可选：如品牌色 hex、重点卖点、底部公众号/留白占位等）"
optional: true
```

---

## Path C — Detailed Mode (Option 3)

### Step 2a: Content Understanding

```yaml
header: SellingPoints
question: 核心卖点确认（可多选）
multiSelect: true
```

```yaml
header: Audience
question: 目标受众确认
```

```yaml
header: Tone
question: 整体风格基调偏好
options:
  - label: 现代编辑海报（高审美大字+插画）
  - label: 干货知识卡（清晰克制）
  - label: 真实手账/手绘分享
  - label: 自动匹配
```

```yaml
header: Context
question: 补充说明（可选：如特定颜色、底部固定引导语等）
optional: true
```

### Step 2b: Generate 3 Outline Variants

Generate `outline-strategy-a.md`, `outline-strategy-b.md`, and `outline-strategy-c.md` (each with a distinct narrative structure and recommended style + `style_reason` in frontmatter).

### Step 2c: Selection (Style Keywords + Color Tone + Count)

Batch these 3 streamlined questions (no background texture or border micro-management):

```yaml
header: Strategy
question: 选择哪套大纲方案？
options:
  - label: A — 故事共鸣流
  - label: B — 干货信息流
  - label: C — 视觉海报流
  - label: 组合调整（指定各页组合）
```

```yaml
header: StyleKeywords
question: 确认风格关键词（当前：按所选大纲推荐）
options:
  - label: 使用大纲推荐风格（推荐）
  - label: 切换其他预设风格（见 styles-lite.md）
  - label: 自定义一句话风格短语
```

```yaml
header: ToneAndCount
question: 确认色调倾向与最终张数（如：默认色调 / macaron / warm / neon / 自定义 hex；或调整张数）
optional: true
```
