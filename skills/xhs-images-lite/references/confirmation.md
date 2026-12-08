# Confirmation Questions

Concrete option copy for Step 2 Smart Confirm. SKILL.md states which question to ask and when — adapt wording to the runtime's user-input tool while preserving creative richness and intent.

## Step 2 — Smart Confirm Entry

Single-question confirmation presented right after the auto-recommended plan.

```yaml
header: Mode
question: How to proceed with the recommended plan?
options:
  - label: 1. ✅ 确认，直接生成（推荐）
    description: Trust auto-recommendation and proceed immediately
  - label: 2. 🎛️ 自定义调整
    description: Modify strategy/style/layout/count in one step
  - label: 3. 📋 详细模式
    description: Explore selling points & generate 3 divergent outline variants, then choose (two confirmations)
```

## Path B — Customize (Option 2)

Batch these five questions. Leaving a field blank keeps the recommended value.

```yaml
header: Style/Strategy
question: "Strategy + style. Current: {strategy} + {style}"
hint: |
  Strategies: A Story-Driven (warm) | B Information-Dense (notion) | C Visual-First (editorial-poster / screen-print)
  Styles (13): editorial-poster / cute / fresh / warm / bold / minimal / retro / pop / notion / chalkboard / study-notes / screen-print / sketch-notes
  Presets: editorial-cover / knowledge-card / checklist / tutorial / poster / hand-drawn-edu / ...
```

```yaml
header: Layout
question: "Layout. Current: {layout}"
options: [varies, sparse, balanced, dense, list, comparison, flow, mindmap, quadrant]
```

```yaml
header: Palette
question: "Palette. Current: {palette or 默认}"
options: [默认, macaron, warm, neon]
```

```yaml
header: Count
question: "Image count. Current: {N}"
hint: Range 2-10
```

```yaml
header: Notes
question: Optional notes (selling-point emphasis, audience adjustment, color hex, footer/placeholder needs)
optional: true
```

## Path C — Detailed Mode (Option 3)

### Step 2a: Content Understanding

Batch these questions.

```yaml
header: SellingPoints
question: Core selling points (pick all that apply)
multiSelect: true
```

```yaml
header: Audience
question: Target audience
```

```yaml
header: Tone
question: Style preference
options:
  - label: Editorial poster (现代高审美插画海报)
  - label: Authentic sharing (真实手账/日常分享)
  - label: Professional review (清晰干货/专业对比)
  - label: Aesthetic mood (氛围感视觉优先)
  - label: Auto
```

```yaml
header: Context
question: Additional context (optional: brand colors, recurring footer, special callouts)
optional: true
```

### Step 2c: Outline & Style Selection

After presenting the three divergent variants (`outline-strategy-a/b/c.md`), batch these three questions (focusing on creative direction, style mood, and color tone rather than pixel-level layout tweaks):

```yaml
header: Strategy
question: Which outline strategy?
options:
  - label: A — Story-Driven
  - label: B — Information-Dense
  - label: C — Visual-First
  - label: Combine (specify pages from each)
```

```yaml
header: Style
question: Visual style & mood?
options:
  - label: Use recommended (Recommended)
  - label: Select preset from styles-lite.md
  - label: Select style directly (13 styles)
  - label: Custom mood phrase
```

```yaml
header: ToneAndCount
question: Color tone or image count adjustments? (e.g., macaron / warm / neon / custom hex, or keep defaults)
options:
  - label: Use style defaults (Recommended)
  - label: Switch palette (macaron / warm / neon)
  - label: Custom colors & count
```

## Outline Variant Frontmatter

Used by Path C when writing `outline-strategy-{a,b,c}.md`. Each variant MUST have a different narrative structure AND a different recommended style — include `style_reason` explaining why the style fits the strategy.

```yaml
---
strategy: a  # a | b | c
name: Story-Driven
style: warm  # recommended style from styles-lite.md
palette: ~   # optional: macaron | warm | neon | ~ (style default)
style_reason: "Warm tones enhance emotional storytelling and personal connection"
visual_mood: "温暖手绘生活场景，星芒与轻贴纸点缀，氛围亲切治愈"
layout: balanced
image_count: 5
---

## P1 Cover
**Type**: cover
**Hook**: "入冬后脸不干了🥹终于找到对的面霜"
**Visual**: Product hero illustration with cozy winter sunlight atmosphere
**Layout**: sparse

## P2 Problem
**Type**: pain-point
...
```

Page-count heuristic: strategy A typically 4–6 pages, B typically 3–5, C typically 3–4.
