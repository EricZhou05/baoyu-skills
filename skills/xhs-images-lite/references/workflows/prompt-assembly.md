# Prompt Assembly Guide (Downstream Convergence)

After rich brainstorming in `analysis.md` and `outline.md`, this final step converges each card into a concise, high-signal natural-language prompt (~300 characters) tailored for modern image generation models (`3:4` Xiaohongshu card series).

## Positive Convergence Principles

1. **精炼收敛（300 字左右）**：
   - 将大纲里的视觉构思提纯为 **300 字左右** 的自然语言提示词（图 1 封面约 200–300 字；图 2+ 携带 `--ref` 的内页约 150–250 字），让核心文案与画面意象站在聚光灯下。
2. **纯正向视觉描述**：
   - 只描述画面中**希望呈现**的风格氛围、主次色调、核心意象与准确文案。
   - 若需要预留功能性空白区，直接正向描述目标形态本身（例如：`右下角小字上方留出一个干净纯白的小方框空白区域`）。
3. **信任生图模型的审美直觉**：
   - 保持自然的设计感描述，把字号层级、元素对齐、边框质感与插画笔触交给现代生图模型自主发挥，呈现舒朗透气的杂志呼吸感。

---

## Template 1: Image 1 (Cover / Anchor, Standalone or User `--ref`)

Target length: **around 200–300 chars**.

```markdown
小红书竖版{封面/信息海报}（3:4），{语言}，{1句风格短语，取自 styles-lite.md}。
整体视觉：{默认色调或 --palette 色调短语，可附 1-2 个主/点缀 hex}，大面积留白，干净利落有设计感。

页面文案（确保文字准确清晰）：
- {顶部小标签（可选）}
- {主标题}
- {副标题（可选）}
- {核心短标签或要点（不超过 3 条）}
- {底部提示/引导语（可选）}

画面构图：{1-2 句说明核心视觉主体与画面意象；如有留白需求直接描述空白方框形态}，整体呼吸感强、重点突出。
```

---

## Template 2: Image 2+ (Series Pages, WITH `--ref <image-01.png>`)

Target length: **around 150–250 chars**. Rely on `--ref` to carry style, typography, and color consistency across the series.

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

画面点缀：{1 句轻量视觉点缀说明，版面疏朗透气、文字精炼留白}。
```

---

## Optional Add-Ons

- **Watermark** (only if `EXTEND.md` enables it):
  `画面{position}附带轻透柔和的半透明水印「{content}」，清晰自然地融于边角。`
- **User `--ref` in `style` or `palette` mode**:
  Distill into 1 concise visual trait phrase (`<= 20` chars) inside Image 1's `整体视觉` line.

---

## Quick Convergence Check

Before invoking `baoyu-image-gen` (or other image backend), check each saved `prompts/NN-*.md`:
- [ ] 字数凝练在 **300 字左右**，重点突出？
- [ ] 核心文案与关键数据准确无误？
- [ ] 全文均为直观正向的视觉描述？
- [ ] 图 2+ 保持轻量化，充分依托 `--ref` 延续图 1 气质？
