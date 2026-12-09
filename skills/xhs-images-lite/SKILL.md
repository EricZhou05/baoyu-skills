---
name: xhs-images-lite
description: Xiaohongshu / social media infographic card series generator (1-10 cards, 3:4). Encourages rich upstream content analysis, hook design, interactive confirmation, and outline brainstorming across 13 styles, 3 palettes, and 8 layouts, then converges downstream into ~300-char purely positive prompts with image-1 anchor consistency. Natively fetches WeChat article links as source material. Use when user mentions "xhs-images-lite", "lite", "小红书图片", "小红书种草", "小绿书", "微信图文", "image cards", "图片卡片", or pastes an mp.weixin.qq.com article link.
version: 1.2.1
---

# Image Card Series Generator (Lite)

Break down complex content into eye-catching 3:4 image card series following a **"diverge upstream, converge downstream"** workflow: brainstorm freely during analysis, user confirmation, and outlining, then distill each card prompt into ~300 characters of purely positive natural language before rendering.

## User Input Tools

When this skill prompts the user, follow this tool-selection rule (priority order):

1. **Prefer built-in user-input tools** exposed by the current agent runtime — e.g., `AskUserQuestion`, `ask_question`, `request_user_input`, `clarify`, `ask_user`, or any equivalent.
2. **Fallback**: if no such tool exists, emit a numbered plain-text message and ask the user to reply with the chosen number/answer for each question.
3. **Batching**: if the tool supports multiple questions per call, combine all applicable questions into a single call; if only single-question, ask them one at a time in priority order.

Concrete `AskUserQuestion` references below are examples — substitute the local equivalent in other runtimes.

## Image Generation Tools

When this skill needs to render an image, resolve the backend in this order:

1. **Current-request override** — if the user names a specific backend in the current message, use it.
2. **Saved preference** — if `EXTEND.md` sets `preferred_image_backend` to an available backend (other than `auto`), use it (`baoyu-image-gen` CLI is the recommended default).
3. **Auto-select** (when preference is `auto`, unset, or the pinned backend is unavailable):
   - **1st — `baoyu-image-gen` CLI**: if `baoyu-image-gen` is installed in the workspace or runtime and has usable API credentials (`.baoyu-skills/.env` or env vars), invoke `baoyu-image-gen` (`scripts/main.ts` or `batch.json`) first for reliable `3:4` aspect ratio, `--ref` anchor chaining, and batch scheduling.
   - **2nd — Codex image (`imagegen` / `codex-cli`)**: if `baoyu-image-gen` is unavailable or lacks API credentials, fall back to Codex image generation: in a Codex runtime with the native `imagegen` skill, invoke `imagegen` (passing the saved prompt file content, output path, and `3:4` aspect ratio); otherwise, if `codex` CLI is on `PATH` with an active `codex login`, route through `baoyu-image-gen --provider codex-cli` (or the runtime's bundled `codex-imagegen` wrapper).
   - **3rd — Other runtime-native tools**: otherwise, use any available runtime-native raster image tool (e.g., `GenerateImage`, `image_generate`), passing the saved prompt file content and `3:4` aspect ratio.
   - If multiple other non-native backends exist and none of the above resolved, ask the user once (batched with initial questions).
4. **If none are available**, tell the user and ask how to proceed.

**`baoyu-image-gen` Fast Path**:
- Runtime & script: resolve `BUN_X` (`command -v bun || [ -x "$HOME/.bun/bin/bun" ]`, else `npx -y bun`) and `main.ts` under `.agents/skills/baoyu-image-gen/scripts/main.ts`, `skills/baoyu-image-gen/scripts/main.ts`, or `$HOME/.baoyu-skills/baoyu-image-gen/scripts/main.ts` (`main.ts` loads `EXTEND.md` and `.env` automatically).
- Cover anchor: `${BUN_X} <main.ts> --promptfiles <prompts/01-...md> --image <01-...png> --ar 3:4`
- Batch (`batch.json`): `{"jobs":4,"tasks":[{"id":"02-...","promptFiles":["prompts/02-...md"],"image":"02-...png","ref":["01-...png"],"ar":"3:4"}]}`, then `${BUN_X} <main.ts> --batchfile <batch.json> --jobs 4`.

**Rendering & Prompt File Rules**:
- Always render cards through a raster image backend so outputs are bitmap illustrations rather than code-drawn markup.
- **Prompt file requirement (hard)**: write each image's full, final prompt to `prompts/NN-{type}-{slug}.md` BEFORE invoking any backend.
- When text inside a generated card needs adjustment, refine the saved prompt file first and regenerate to a new output path so flawed and improved candidates stay comparable.

## Downstream Convergence Principles (下游收敛原则)

Keep full creative richness in `analysis.md`, Step 2 confirmation, and `outline.md`; apply convergence ONLY when generating `prompts/NN-*.md` in Step 3:

1. **300 字左右精炼提示词**：图 1 封面建议 **200–300 字**，图 2+（携带 `--ref`）内页建议 **150–250 字**，保持 AI 原生直觉，聚焦核心文案与核心视觉意象。
2. **纯正向视觉表达**：只描述希望画面呈现的画风、色调、主体与准确文案；所有留白或功能性空白占位（如右下角纯白小方框），直接正向描述目标形态本身。
3. **尊重模型审美直觉**：用自然设计语言表达氛围与版式方向，将字号比例、对齐节奏与插画笔触交给生图模型自主发挥。

## Batch Generation Policy

After all prompt files are saved under `prompts/`:

1. **Anchor first**: generate **image 1** first as the series anchor (without `--ref`, or with user's `direct` `--ref` if provided).
2. **Chain images 2+**: pass image 1's output PNG path as `--ref` to every subsequent card (`02`..`NN`). Keep images 2+ focused purely on image 1 as `--ref` so style signals stay unified.
3. **Batch dispatch**:
   - Prefer backend native batch interface (e.g., `baoyu-image-gen` `batch.json` with `--jobs` = `generation_batch_size`, default `4`, clamped `1-8`).
   - Otherwise dispatch parallel tool calls up to `generation_batch_size`, or fall back to sequential execution.
   - Retry failed items once from the same saved prompt file while preserving successful cards.
4. **Visual check**: once the backend writes the PNGs, inspect them directly with the image viewer for layout and text accuracy.

## Confirmation Policy

Default behavior: **confirm before generation**.

- Treat explicit skill invocation, a source file, matched signals/presets, and `EXTEND.md` defaults as **recommendation inputs only**.
- Start Step 3 only after the user completes Step 2.
- Skip confirmation only when the current request explicitly requests it (`--yes`、"直接生成"、"不用确认"、"跳过确认"、"按默认出图"). When skipped, state the chosen strategy, style, layout, palette, count, and backend before generating.

## Language

Respond in the user's language across questions, progress, errors, and completion summary. Keep technical tokens (style IDs, file paths, CLI flags) in English.

## Options

| Option | Description |
|--------|-------------|
| `--style <name>` | Visual style (13 styles in `references/styles-lite.md`) |
| `--layout <name>` | Card layout (`sparse` / `balanced` / `dense` / `list` / `comparison` / `flow` / `mindmap` / `quadrant`) |
| `--palette <name>` | Color override: `macaron` / `warm` / `neon` |
| `--preset <name>` | Style + layout shorthand (see `references/styles-lite.md`) |
| `--ref <files...>` | User reference image(s) applied to image 1 or extracted as style/palette traits |
| `--batch-size <n>` | Override concurrent batch size for this run (`1-8`, default `4`) |
| `--yes` | Non-interactive: skip Step 2 confirmation and run Path A directly |

## Style, Layout & Palette System

Three independent knobs combine freely, documented in `references/styles-lite.md`:
- **13 Visual Styles**: `editorial-poster`（新增推荐）+ 原版全部 12 种（`cute` / `fresh` / `warm` / `bold` / `minimal` / `retro` / `pop` / `notion` / `chalkboard` / `study-notes` / `screen-print` / `sketch-notes`），保留每套风格的视觉灵感元素用于上游脑暴。
- **3 Optional Palettes**: `macaron` / `warm` / `neon`（覆盖默认色调，保留风格质感）。
- **8 Card Layouts**: `sparse` / `balanced` / `dense` / `list` / `comparison` / `flow` / `mindmap` / `quadrant`（默认均采用 `3:4` 竖版比例）。

### Style × Layout Matrix

Compatibility guide (`✓✓` highly recommended, `✓` works well, `△` use selectively):

|              | sparse | balanced | dense | list | comparison | flow | mindmap | quadrant |
|--------------|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| editorial-poster | ✓✓ | ✓✓ | ✓  | ✓✓ | ✓✓ | ✓  | ✓  | ✓  |
| cute             | ✓✓ | ✓✓ | ✓  | ✓✓ | ✓  | ✓  | ✓  | ✓  |
| fresh            | ✓✓ | ✓✓ | ✓  | ✓  | ✓  | ✓✓ | ✓  | ✓  |
| warm             | ✓✓ | ✓✓ | ✓  | ✓  | ✓✓ | ✓  | ✓  | ✓  |
| bold             | ✓✓ | ✓  | ✓  | ✓✓ | ✓✓ | ✓  | ✓  | ✓✓ |
| minimal          | ✓✓ | ✓✓ | ✓✓ | ✓  | ✓  | ✓  | ✓  | ✓  |
| retro            | ✓✓ | ✓✓ | ✓  | ✓✓ | ✓  | ✓  | ✓  | ✓  |
| pop              | ✓✓ | ✓✓ | ✓  | ✓✓ | ✓✓ | ✓  | ✓  | ✓  |
| notion           | ✓✓ | ✓✓ | ✓✓ | ✓✓ | ✓✓ | ✓✓ | ✓✓ | ✓✓ |
| chalkboard       | ✓✓ | ✓✓ | ✓✓ | ✓✓ | ✓  | ✓✓ | ✓✓ | ✓  |
| study-notes      | △  | ✓  | ✓✓ | ✓✓ | ✓  | ✓  | ✓✓ | ✓  |
| screen-print     | ✓✓ | ✓✓ | △  | ✓  | ✓✓ | ✓  | △  | ✓✓ |
| sketch-notes     | ✓  | ✓✓ | ✓✓ | ✓✓ | ✓  | ✓✓ | ✓✓ | ✓  |

## Outline Strategies

| Strategy | Concept | Best For | Structure |
|----------|---------|----------|-----------|
| **A — Story-Driven** | Personal experience as the thread, emotional resonance first | Reviews, personal shares, transformation | Hook → Problem → Discovery → Experience → Conclusion |
| **B — Information-Dense** | Value-first, structured & high-clarity information delivery | Policy briefs, tutorials, comparisons, checklists | Core conclusion → Info/Comparison cards → Actionable guide → CTA |
| **C — Visual-First** | Visual impact as core, minimal text | High-aesthetic posters, lifestyle, mood content | Hero image → Detail shots → Lifestyle scene → CTA |

## Reference Images

User-supplied `--ref` images layer on top of the image-1 anchor chain:
- Copy local ref files to `refs/NN-ref-{slug}.{ext}`.
- **`direct`**: pass the ref file to image 1 only so image 1 becomes the series anchor for images 2+.
- **`style` / `palette`**: distill into 1 concise positive trait phrase (`<= 20` chars) inside image 1's prompt.

## File Layout

```
image-cards/{topic-slug}-YYYYMMDD-HHMMSS/
├── source-{slug}.{ext}
├── source-wechat-images/          # 微信链接抓取时：正文配图，作视觉参考
├── analysis.md
├── outline-strategy-{a,b,c}.md    # Path C only
├── outline.md
├── prompts/NN-{type}-{slug}.md
├── NN-{type}-{slug}.png
├── batch.json                     # when using baoyu-image-gen batch
└── refs/                          # only if user --ref used
```

**单次任务目录**：`topic-slug` 取 2–4 个英文词的 `kebab-case`，目录名在 slug 后直接拼接当前时间戳，一次请求对应一个 `image-cards/{topic-slug}-YYYYMMDD-HHMMSS/`。时间戳让目录名天然唯一，创建方式就是 `mkdir -p` 到该路径，命名即可开工。

**本次素材来源**：分析、大纲、提示词与成图全部由本次请求的正文推导；输入是微信链接时，本次抓取到的 `source-wechat.md` 与正文配图即为全部视觉参考。所有产出写入本次目录，文件结构按上方 File Layout 展开。

**同系列调整**：成图需要修改时，把新版本写到新文件名下，让不同候选并列可比。用户在本次消息中指定了要沿用的系列目录时，以该目录作为本次工作目录。

## Workflow

```
- [ ] Step 0: Load EXTEND.md (interactive setup if none exists)
- [ ] Step 1.0: Source acquisition ⛔ when input is a WeChat article link
- [ ] Step 1: Deep content & hook analysis → analysis.md (diverge)
- [ ] Step 2: Smart Confirm ⚠️ REQUIRED (Path A / B / C) → outline.md (diverge)
- [ ] Step 3: Distill ~300-char prompts → Generate image 1 → Batch images 2+ with --ref (converge)
- [ ] Step 4: Completion report
```

### Step 0: Load `EXTEND.md` ⛔ BLOCKING

Check these paths in order; first hit wins:

1. `.baoyu-skills/xhs-images-lite/EXTEND.md` (Project)
2. `${XDG_CONFIG_HOME:-$HOME/.config}/baoyu-skills/xhs-images-lite/EXTEND.md` (XDG)
3. `$HOME/.baoyu-skills/xhs-images-lite/EXTEND.md` (User home)
4. Fallback read-only compatibility: `.baoyu-skills/baoyu-xhs-images/EXTEND.md` → `$HOME/.baoyu-skills/baoyu-xhs-images/EXTEND.md`

- **Found** → read, parse, print a concise summary (`backend / style / layout / watermark / language`), continue.
- **Not found + interactive** → run `references/config/first-time-setup.md` before analyzing content.
- **Not found + `--yes`** → use built-in defaults (`baoyu-image-gen` if available, no watermark, auto style/layout, content language).

### Step 1.0: Source Acquisition（微信文章链接）⛔

当输入包含 `mp.weixin.qq.com` 链接（`/s/...` 短链或带 `__biz` 参数的长链）时，**先抓取正文与图片，再进入 Step 1**。

1. 解析抓取脚本路径（按序探测，第一个存在的即 `${WECHAT_MAIN}`）：
   - `.agents/skills/wechat-article-scraping/scripts/main.ts`
   - `skills/wechat-article-scraping/scripts/main.ts`
   - `$HOME/.baoyu-skills/wechat-article-scraping/scripts/main.ts`
2. 解析 `${BUN_X}`：`bun` → 否则 `npx -y bun`。
3. 运行（`<task-dir>` 为本次新建的 `image-cards/{topic-slug}-YYYYMMDD-HHMMSS`，须与本任务目录完全一致）：

```bash
${BUN_X} ${WECHAT_MAIN} "<url>" --source-dir image-cards/<topic-slug>-YYYYMMDD-HHMMSS --name wechat --images
```

4. 读取 stdout 的一行 JSON 摘要：`markdownPath` 即 `source-wechat.md`；`images[].localPath` 为正文配图，**必须作为 Step 1 的视觉参考输入**（构图、配色、实拍素材、信息图样式）。抓取失败时按 `results[].error` 原样转达。

**硬规则**：

- 微信链接一律走上述命令，**不得自行编写网页解析或爬取代码**（Python / BeautifulSoup / Playwright / 临时 Node 脚本均不允许）。
- 脚本探测失败时，请用户直接粘贴正文与图片，再进入 Step 1，并说明本次未抓取。
- 风控验证页（「环境异常」）、链接失效、文章已删除都会被脚本明确识别；如实转述，不要说成成功。

### Step 1: Analyze Content → `analysis.md`

1. Save source material to `source-{slug}.{ext}` inside the task directory.
2. Run full engagement analysis per `references/workflows/analysis-framework.md`: content type, 5-dimension hook analysis & rating, audience profile, save/share/comment triggers, visual opportunity map, and swipe flow.
3. Detect source language, pick recommended image count (`2–10`), and match strategy + style + layout + palette using `references/styles-lite.md`.
4. Save everything to `analysis.md`.

### Step 2: Smart Confirm ⚠️ REQUIRED

Present a concise summary before asking:

```
📋 内容分析
  主题：[topic] | 类型：[content_type]
  卖点：[key points]
  受众：[audience]
  Hook 建议：[hook idea]

🎨 推荐方案（自动匹配）
  策略：[A/B/C] [name]（[reason]）
  风格：[style] · 版式：[layout] · 配色：[palette or 默认] · 预设：[preset]
  张数：[N]张（封面 + [N-2]内容 + 结尾）
```

Ask the entry confirmation per `references/confirmation.md`:
- **Path A — Quick confirm**: generate `outline.md` via `references/workflows/outline-template.md` → Step 3.
- **Path B — Customize**: batch 5 quick questions (strategy/style, layout, palette, count, notes) → `outline.md` → Step 3.
- **Path C — Detailed mode**: Step 2a (selling points, audience, tone, context) → Step 2b (generate 3 divergent variants `outline-strategy-{a,b,c}.md` with `style_reason` and `visual_mood`) → Step 2c (select/merge outline, style mood, color tone/count) → save `outline.md` → Step 3.

### Step 3: Distill Prompts (~300 chars) & Generate Images

1. Translate `outline.md` into concise, purely positive prompts (~300 chars) via `references/workflows/prompt-assembly.md` and save to `prompts/NN-{type}-{slug}.md`.
2. If watermark is enabled in `EXTEND.md`, include the positive watermark sentence from `references/config/preferences-schema.md`.
3. Generate **image 1** first (establishing the visual anchor).
4. Dispatch **images 2+** with `--ref <path-to-01-cover.png>` in batches per `## Batch Generation Policy`.

### Step 4: Completion Report

Summarize topic, mode, strategy, style, palette, output directory, `analysis.md`, `outline.md` (plus `outline-strategy-a/b/c.md` if Path C), and status of `01`..`NN` cards.

## Content Breakdown Principles

| Position | Purpose | Typical Layout |
|----------|---------|----------------|
| Cover (image 1) | Hook + visual impact | `sparse` |
| Content (middle) | Core value per image | `balanced` / `dense` / `list` / `comparison` / `flow` |
| Ending (last) | CTA / summary | `sparse` or `balanced` |

## Image Modification

| Action | How |
|--------|-----|
| Edit | Update `prompts/NN-{type}-{slug}.md` first (~300 chars, purely positive), then regenerate (`02+` keep `--ref` to image 1) |
| Add | Specify position, create prompt, generate, renumber subsequent files `NN+1`, update outline |
| Delete | Update outline, renumber subsequent `NN-1`, and provide manual removal instructions if needed |

## References

| File | Content |
|------|---------|
| `references/styles-lite.md` | 13 visual styles with inspiration elements, 3 palettes, 8 layouts, presets & auto-selection |
| `references/confirmation.md` | Verbatim Step 2 Smart Confirm (Path A/B/C) options & Path C variant frontmatter |
| `references/workflows/analysis-framework.md` | Full XHS hook, audience, engagement & visual-opportunity analysis framework |
| `references/workflows/outline-template.md` | Rich outline template with swipe hooks & strategy differentiation |
| `references/workflows/prompt-assembly.md` | Downstream ~300-char purely positive prompt convergence templates |
| `references/config/first-time-setup.md` | First-time `EXTEND.md` setup flow |
| `references/config/preferences-schema.md` | `EXTEND.md` schema & positive watermark integration |

## Changing Preferences

1. **Edit directly** — modify `EXTEND.md` per `references/config/preferences-schema.md`.
2. **Reconfigure interactively** — ask `"reconfigure xhs-images-lite preferences"` / `"重新配置"`.
3. **Common edits**: `preferred_image_backend`, `generation_batch_size`, `preferred_style`, `preferred_layout`, `language`, `watermark`.
