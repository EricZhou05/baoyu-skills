# Prompt Assembly Guide (Lite)

Minimal, high-aesthetic prompt assembly for modern image generation models (`3:4` Xiaohongshu card series).

## Three Hard Rules (Must Verify Before Saving)

1. **Hard Character Limit `<= 300` chars**:
   - **Image 1 (Cover / Anchor)**: target **150–250 chars**.
   - **Image 2+ (Series with `--ref`)**: target **100–180 chars**.
   - Count characters after writing `prompts/NN-{type}-{slug}.md`. If `> 300`, trim and rewrite before generation.
2. **NO Code-Style Micro-Layout**:
   - Forbidden: percentage coordinates/whitespace (`top 22%`, `whitespace 60-70%`), pixel borders (`1px`, `2px`), geometric decompositions (`semicircles`, `trapezoid`).
3. **NO Long Negative Lists**:
   - Forbidden: `Remove ALL...`, `DO NOT...`, `NO gradients/shadows...`.
   - Never mention unwanted artifacts (like `QR dots` or `noise`). Describe empty placeholders purely positively (e.g., `右下角小字上方留出一个干净纯白的小方框空白区域`).

---

## Template 1: Image 1 (Cover / Anchor, NO `--ref` or User Anchor `--ref`)

Target length: **150–250 chars** (max 300).

```markdown
小红书竖版{封面/信息海报}（3:4），{语言}，{1句风格短语，取自 styles-lite.md}。
整体视觉：{默认色调或 --palette 色调短语，可附 1-2 个主/点缀 hex}，大面积留白，干净利落有设计感。

页面文案（确保文字准确清晰）：
- {顶部小标签（可选）}
- {主标题}
- {副标题（可选）}
- {核心短标签或要点（不超过 3 条）}
- {底部提示/引导语（可选）}

画面构图：{1-2 句说明核心视觉主体与画面意象；如有留白框需求用简短正向描述}，整体呼吸感强、重点突出。
```

---

## Template 2: Image 2+ (Series Pages, WITH `--ref <image-01.png>`)

Target length: **100–180 chars** (max 300). Let `--ref` carry style, typography, and palette consistency — do NOT repeat full style specs or hex rules.

```markdown
小红书竖版组图内页（3:4），{语言}，严格延续参考图的画风、配色与字体气质。
本页构图：{1句版式短语，如：左右双栏对比卡片 / 阶梯式流程卡片 / 清爽要点清单}。

页面文案（确保文字准确清晰）：
- 标题：{本页主标题}
- 要点：
  - {精简短句 1}
  - {精简短句 2}
  - {精简短句 3-5}
- {底部固定引导语（如有）}

画面点缀：{1 句轻量视觉点缀说明，保持版面透气留白，避免文字堆砌}。
```

---

## Optional Add-Ons (Counted Inside the 300-Char Limit)

- **Watermark** (only if `EXTEND.md` enables it):
  Append one short line: `画面{position}附带极简半透明水印「{content}」，清晰但不抢眼。`
- **User `--ref` in `style` or `palette` mode**:
  Append one concise trait phrase (`<= 20` chars) to Image 1's `整体视觉` line.

---

## Pre-Generation Self-Check

Before calling `baoyu-image-gen` (or other image tool), confirm every `prompts/NN-*.md`:
- [ ] Total character count `<= 300`?
- [ ] Exact user copy & key facts preserved with zero typos?
- [ ] Zero percentage/px layout constraints?
- [ ] Zero `DO NOT / Remove ALL` negative lists?
- [ ] Image 2+ does NOT repeat bulky style/palette specs already anchored by `--ref`?
