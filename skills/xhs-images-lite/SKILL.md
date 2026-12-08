---
name: xhs-images-lite
description: Streamlined Xiaohongshu / social media infographic card series generator (1-10 cards, 3:4). Preserves interactive planning, 13 visual styles, 3 palettes, 8 layouts, and image-1 anchor consistency while enforcing ultra-concise <=300-char prompts tailored for modern high-aesthetic image models. Use when user mentions "xhs-images-lite", "lite", "小红书图片", "小红书种草", "小绿书", "微信图文", "image cards", or "图片卡片".
version: 1.0.0
---

# Image Card Series Generator (Lite)

Break down complex content into eye-catching 3:4 social media image card series with interactive planning, rich style presets, image-1 anchor consistency, and ultra-concise prompts (`<= 300` characters per card).

## User Input Tools

When this skill prompts the user, follow this tool-selection rule (priority order):

1. **Prefer built-in user-input tools** exposed by the current agent runtime — e.g., `AskUserQuestion`, `ask_question`, `request_user_input`, `clarify`, `ask_user`, or any equivalent.
2. **Fallback**: if no such tool exists, emit a numbered plain-text message and ask the user to reply with the chosen number/answer for each question.
3. **Batching**: if the tool supports multiple questions per call, combine all applicable questions into a single call; if only single-question, ask them one at a time in priority order.

Concrete `AskUserQuestion` references below are examples — substitute the local equivalent in other runtimes.

## Image Generation Tools

When this skill needs to render an image, resolve the backend in this order:

1. **Current-request override** — if the user names a specific backend in the current message, use it.
2. **Saved preference** — if `EXTEND.md` sets `preferred_image_backend` to an available backend, use it (in this skill, `baoyu-image-gen` CLI is the recommended default).
3. **Auto-select** (when preference is `auto`, unset, or unavailable):
   - If `baoyu-image-gen` is installed/available in the workspace or runtime, prefer invoking `baoyu-image-gen` (`scripts/main.ts` or `batch.json`) for reliable aspect ratio, `--ref` anchor chaining, and batch scheduling.
   - Otherwise, use any available runtime-native image tool (e.g., `GenerateImage`, `image_generate`), passing the saved prompt file content and explicit `3:4` aspect ratio.
   - If multiple non-native backends exist and no preference is set, ask the user once (batched with initial questions).
4. **If none are available**, tell the user and ask how to proceed.

**⛔ Hard Rendering Rules**:
- Never substitute SVG, HTML, CSS, or Canvas code rendering for raster image generation.
- Never repair rendered text by painting over a generated bitmap with ImageMagick, Pillow, Canvas, SVG, or OCR overlays. If text is wrong or unclear, refine the prompt (`<= 300` chars) and regenerate to a new file.
- **Prompt file requirement (hard)**: write every image's full, final prompt to `prompts/NN-{type}-{slug}.md` BEFORE invoking any image backend.

## Prompt Red Lines (硬性红线)

Modern image generation models already excel at layout, typography hierarchy, and illustration aesthetics. Over-specifying micro-layout degrades quality. Every prompt file (`prompts/NN-*.md`) MUST obey:

1. **字数上限 `<= 300` 字（硬红线）**：
   - 图 1（Anchor 封面）：建议 **150–250 字**。
   - 图 2+（携带 `--ref` 的组图内页）：建议 **100–180 字**。
   - 保存 `prompts/NN-*.md` 后必须自检字数，超过 **300 字** 必须重写精简后再出图。
2. **严禁代码化微操**：严禁出现百分比布局/留白比例（如 `top 22%`、`whitespace 60-70%`）、像素描边（`1px`、`2px`）、具体几何构造拆解（如 `three semicircles`、`trapezoid`）。
3. **严禁大段负向禁令**：严禁 `Remove ALL...`、`DO NOT...`、`NO gradients/shadows...` 等长清单；如需要为二维码等预留空白框，仅用一句简短正向描述（例如：“右下角小字上方留出一个干净纯白的小方框空白区域”）。

## Batch Generation Policy

After all prompt files exist and pass the `<= 300`-char check:

1. **Anchor first**: generate **image 1** first WITHOUT `--ref` (unless the user explicitly supplied `--ref` for image 1).
2. **Chain images 2+**: pass image 1's output PNG path as `--ref` to every subsequent card (`02`..`NN`). Do NOT stack extra user `--ref` files onto images 2+.
3. **Batch dispatch**:
   - Prefer backend native batch interface (e.g., `baoyu-image-gen` `batch.json` with `--jobs` = `generation_batch_size`, default `4`, clamped `1-8`).
   - Otherwise dispatch parallel tool calls up to `generation_batch_size`, or fall back to sequential execution.
   - Retry failed items once from the same saved prompt file without regenerating successful cards.

## Confirmation Policy

Default behavior: **confirm before generation**.

- Treat explicit skill invocation, a source file, matched signals/presets, and `EXTEND.md` defaults as **recommendation inputs only**.
- Do **not** start Step 3 until the user completes Step 2.
- Skip confirmation only when the user explicitly requests it (`--yes`、"直接生成"、"不用确认"、"跳过确认"、"按默认出图"). When skipped, state the chosen strategy, style, layout, palette, count, and backend before generating.

## Language

Respond in the user's language across questions, progress, errors, and completion summary. Keep technical tokens (style IDs, file paths, CLI flags) in English.

## Options

| Option | Description |
|--------|-------------|
| `--style <name>` | Visual style (13 styles in `references/styles-lite.md`) |
| `--layout <name>` | Card layout (8 layouts: `sparse` / `balanced` / `dense` / `list` / `comparison` / `flow` / `mindmap` / `quadrant`) |
| `--palette <name>` | Color override: `macaron` / `warm` / `neon` |
| `--preset <name>` | Style + layout shorthand (see `references/styles-lite.md`) |
| `--ref <files...>` | User reference image(s) applied to image 1 or extracted as style/palette traits |
| `--batch-size <n>` | Override concurrent batch size for this run (`1-8`, default `4`) |
| `--yes` | Non-interactive: skip Step 2 confirmation and run Path A directly |

## Style, Layout & Palette System

Three independent knobs combine freely, with rich presets preserved in compact form in `references/styles-lite.md`:
- **13 Visual Styles**: `editorial-poster`（新增推荐）+ 原版全部 12 种（`cute` / `fresh` / `warm` / `bold` / `minimal` / `retro` / `pop` / `notion` / `chalkboard` / `study-notes` / `screen-print` / `sketch-notes`）。
- **3 Optional Palettes**: `macaron` / `warm` / `neon`（覆盖默认色调，保留风格质感）。
- **8 Card Layouts**: `sparse` / `balanced` / `dense` / `list` / `comparison` / `flow` / `mindmap` / `quadrant`（默认均采用 `3:4` 竖版比例）。

Load `references/styles-lite.md` during Step 1–3 to pick the style cue, palette cue, layout phrase, and auto-selection preset.

## Outline Strategies

| Strategy | Concept | Best For | Typical Structure |
|----------|---------|----------|-------------------|
| **A — Story-Driven** | 个人故事与情绪共鸣为主线 | 种草测评、经验分享、避坑复盘 | Hook → 痛点 → 发现 → 体验 → 总结 |
| **B — Information-Dense** | 干货结论先行、高信息密度 | 政策解读、教程对比、清单合集 | 核心结论 → 对比/拆解卡 → 实操建议 → CTA |
| **C — Visual-First** | 视觉冲击与氛围感优先、极简文案 | 高颜值好物、生活方式、观点海报 | 强视觉封面 → 场景/细节卡 → 金句/CTA |

## Reference Images

User-supplied `--ref` images layer on top of the image-1 anchor chain:
- Copy local ref files to `refs/NN-ref-{slug}.{ext}` and record them in prompt frontmatter if needed (note: frontmatter is metadata, keep prompt body itself `<= 300` chars).
- **`direct`**: pass the ref file ONLY to image 1 so image 1 absorbs it and becomes the series anchor for images 2+.
- **`style` / `palette`**: distill into 1 short descriptive phrase (`<= 20` chars) and append to image 1's prompt (images 2+ rely on `--ref <image-01.png>`).

## File Layout

```
image-cards/{topic-slug}/
├── source-{slug}.{ext}
├── analysis.md
├── outline-strategy-{a,b,c}.md    # Path C only
├── outline.md
├── prompts/NN-{type}-{slug}.md
├── NN-{type}-{slug}.png
├── batch.json                     # when using baoyu-image-gen batch
└── refs/                          # only if user --ref used
```

**Slug**: 2–4 words, kebab-case (e.g., `pku-2027-talent`). On collision, append `-YYYYMMDD-HHMMSS`.
**Backup rule**: before overwriting any existing `source`, `outline`, `prompt`, or `png`, rename the old file to `<name>-backup-YYYYMMDD-HHMMSS.<ext>`.

## Workflow

```
- [ ] Step 0: Load EXTEND.md (interactive setup if none exists)
- [ ] Step 1: Analyze content → analysis.md
- [ ] Step 2: Smart Confirm ⚠️ REQUIRED (Path A / B / C) → outline.md
- [ ] Step 3: Write <=300-char prompts → Generate image 1 → Batch images 2+ with --ref
- [ ] Step 4: Completion report
```

### Step 0: Load `EXTEND.md` ⛔ BLOCKING

Check these paths in order; first hit wins:

1. `.baoyu-skills/xhs-images-lite/EXTEND.md` (Project)
2. `${XDG_CONFIG_HOME:-$HOME/.config}/baoyu-skills/xhs-images-lite/EXTEND.md` (XDG)
3. `$HOME/.baoyu-skills/xhs-images-lite/EXTEND.md` (User home)
4. Fallback read-only compatibility: `.baoyu-skills/baoyu-xhs-images/EXTEND.md` → `$HOME/.baoyu-skills/baoyu-xhs-images/EXTEND.md`

- **Found** → read, parse, print a 1-line summary (backend / style / watermark / language), continue.
- **Not found + interactive** → run `references/config/first-time-setup.md` before analyzing content.
- **Not found + `--yes`** → use built-in defaults (`baoyu-image-gen` if available, no watermark, auto style/layout, content language).

### Step 1: Analyze Content → `analysis.md`

1. Save source material to `source-{slug}.{ext}` (apply backup rule if needed).
2. Analyze content type, hook strength, audience, core selling points, save/share triggers, and swipe flow per `references/workflows/analysis-framework.md`.
3. Determine recommended image count (`2-10`) and match the best strategy + style + layout + palette using `references/styles-lite.md`.
4. Save to `analysis.md`.

### Step 2: Smart Confirm ⚠️ REQUIRED

Present a concise summary before asking:

```
📋 内容分析
  主题：[topic] | 类型：[content_type]
  卖点：[key points]
  受众：[audience]

🎨 推荐方案（自动匹配）
  策略：[A/B/C] [name]（[reason]）
  风格：[style] · 版式：[layout] · 配色：[palette or 默认] · 预设：[preset]
  张数：[N]张（封面 + [N-2]内容 + 结尾）
```

Ask the entry confirmation per `references/confirmation.md`:
- **Path A — Quick confirm**: generate `outline.md` using `references/workflows/outline-template.md` → Step 3.
- **Path B — Customize**: batch 5 quick questions (strategy/style, layout, palette, count, notes) → `outline.md` → Step 3.
- **Path C — Detailed mode**: Step 2a (selling points, audience, tone) → Step 2b (generate 3 distinct variants `outline-strategy-{a,b,c}.md`) → Step 2c (select/merge outline, style keywords, tone/count) → save `outline.md` → Step 3.

### Step 3: Write Prompts & Generate Images

1. Assemble every card's prompt strictly following the two minimal templates in `references/workflows/prompt-assembly.md` and save to `prompts/NN-{type}-{slug}.md`.
2. **Hard self-check**: verify EVERY saved prompt file is **`<= 300` characters** and contains zero percentage/pixel micro-specs and zero `DO NOT / Remove ALL` lists. Rewrite any offending file before calling the image backend.
3. If watermark is enabled in `EXTEND.md`, include the 1-line watermark instruction from `references/workflows/prompt-assembly.md` (still within `<= 300` chars).
4. Generate **image 1** first WITHOUT `--ref` (or with user's `direct` `--ref`).
5. Build `batch.json` (or parallel tasks) for **images 2+** with `--ref <path-to-01-cover.png>` and execute in batches per `## Batch Generation Policy`.

### Step 4: Completion Report

Summarize generated directory, chosen mode/strategy/style/palette, `analysis.md`, `outline.md`, and status of `01`..`NN` images.

## Image Modification

- **Edit**: modify `prompts/NN-{type}-{slug}.md` **first** (keeping `<= 300` chars and positive wording), backup/keep flawed output for comparison if fixing text, then regenerate (`02+` still carry `--ref <image-01.png>`).
- **Add / Delete**: update `outline.md` and renumber subsequent prompts/images cleanly.

## References

| File | Content |
|------|---------|
| `references/styles-lite.md` | 13 visual styles, 3 palettes, 8 layouts, presets & auto-selection |
| `references/confirmation.md` | Step 2 Smart Confirm (Path A/B/C) question templates |
| `references/workflows/analysis-framework.md` | Content analysis & swipe flow framework |
| `references/workflows/outline-template.md` | Series outline template (`<= 30`-char visual concept) |
| `references/workflows/prompt-assembly.md` | Cover & Series minimal prompt templates + 3 hard bans |
| `references/config/first-time-setup.md` | First-time `EXTEND.md` interactive setup |
| `references/config/preferences-schema.md` | `EXTEND.md` schema & watermark settings |
