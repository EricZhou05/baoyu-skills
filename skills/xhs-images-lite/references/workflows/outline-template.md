# Xiaohongshu Outline Template

Template for generating rich, inspiring infographic series outlines before distilling final ~300-char image prompts in Step 3.

## File Naming

- `outline-strategy-a.md` - Story-driven variant
- `outline-strategy-b.md` - Information-dense variant
- `outline-strategy-c.md` - Visual-first variant
- `outline.md` - Final selected (copied or merged from chosen variant)

## Image File Naming

```
NN-{type}-[slug].png
prompts/NN-{type}-[slug].md
```

| Type | Usage |
|------|-------|
| `cover` | First image (cover) |
| `content` | Middle content images |
| `ending` | Last image |

**Slug rules**:
- Derived from image content (`kebab-case`, 2–4 words)
- Unique within the series (e.g., `01-cover-ai-tools.png`, `02-comparison-physics-vs-math.png`)

## Layout Selection Guide

### Density-Based Layouts

| Layout | When to Use | Info Points | Visual Breathing Room |
|--------|-------------|-------------|-----------------------|
| `sparse` | Covers, quotes, impact statements | 1–2 | 大面积留白，焦点极度集中 |
| `balanced` | Standard content, tutorials | 3–4 | 舒朗留白，图文均衡 |
| `dense` | Knowledge cards, cheat sheets | 5–8 | 紧凑条理，分区卡片清晰 |

### Structure-Based Layouts

| Layout | When to Use | Structure |
|--------|-------------|-----------|
| `list` | Rankings, checklists, steps | 编号或要点式垂直清单 |
| `comparison` | Before/after, pros/cons, dual-track | 左右双栏对照结构 |
| `flow` | Processes, timelines, guides | 阶梯式或箭头串联步骤 |
| `mindmap` | Concept breakdown, overview | 中心发散思维导图 |
| `quadrant` | SWOT, 2x2 classification | 四象限均衡网格 |

### Position-Based Recommendations

| Position | Recommended | Reasoning |
|----------|-------------|-----------|
| Cover | `sparse` | Maximum impact, clear title |
| Setup | `balanced` | Context without overwhelming |
| Core | `balanced` / `dense` / `list` / `comparison` / `flow` | Match content structure |
| Payoff | `balanced` / `list` | Clear actionable takeaways |
| Ending | `sparse` | Clean CTA, memorable |

## Outline Format

Brainstorm `Visual Concept` and `Swipe Hook` freely here to capture rich visual metaphors and narrative flow. When generating `prompts/NN-*.md` in Step 3, distill these ideas into a ~300-character natural-language prompt via `references/workflows/prompt-assembly.md`.

```markdown
# Xiaohongshu Infographic Series Outline

---
strategy: a  # a, b, or c
name: Story-Driven
style: notion
default_layout: dense
image_count: 6
generated: YYYY-MM-DD HH:mm
---

## Image 1 of 6

**Position**: Cover
**Layout**: sparse
**Hook**: 打工人必看！
**Slug**: ai-tools
**Filename**: 01-cover-ai-tools.png

**Text Content**:
- Title: 「5个AI神器让你效率翻倍」
- Subtitle: 亲测好用，建议收藏

**Visual Concept**:
简洁科技感构图，多个手绘 AI 工具小图标围绕中心醒目大标题，营造轻松高效的视觉冲击。

**Swipe Hook**: 第一个就很强大👇

---

## Image 2 of 6

**Position**: Content
**Layout**: balanced
**Core Message**: 为什么你需要AI工具
**Slug**: why-ai
**Filename**: 02-content-why-ai.png

**Text Content**:
- Title: 「为什么要用AI？」
- Points:
  - 重复工作自动化
  - 创意辅助不卡壳
  - 效率提升10倍

**Visual Concept**:
对比画面：左边忙碌加班的打工人，右边从容喝咖啡使用 AI 的人，轻量手绘箭头串联情绪反差。

**Swipe Hook**: 接下来是具体工具推荐👇

---

## Image 3 of 6

**Position**: Content
**Layout**: dense
**Core Message**: ChatGPT使用技巧
**Slug**: chatgpt
**Filename**: 03-content-chatgpt.png

**Text Content**:
- Title: 「ChatGPT」
- Subtitle: 最强AI助手
- Points:
  - 写文案：给出框架，秒出初稿
  - 改文章：润色、翻译、总结
  - 编程：写代码、找bug
  - 学习：解释概念、出题练习

**Visual Concept**:
知识卡片中心图标居中，四周卡片式分布四个核心应用场景，重点关键词配荧光笔高亮。

**Swipe Hook**: 下一个更适合创意工作者👇

---

## Image 4 of 6

**Position**: Ending
**Layout**: sparse
**Core Message**: 总结与互动
**Slug**: summary
**Filename**: 04-ending-summary.png

**Text Content**:
- Title: 「工具只是工具」
- Subtitle: 关键是用起来！
- CTA: 收藏备用 | 转发给需要的朋友
- Interaction: 你最常用哪个？评论区见👇

**Visual Concept**:
舒朗留白底色配大字金句，底部放置温和亲切的收藏与互动小图标。
```

## Swipe Hook Strategies

| Strategy | Example |
|----------|---------|
| Teaser | "第一个就很强大👇" |
| Numbering | "接下来是第2个👇" |
| Superlative | "下一个更厉害👇" |
| Question | "猜猜下一个是什么？👇" |
| Promise | "最后一个最实用👇" |
| Urgency | "最重要的来了👇" |

## Strategy Differentiation

| Strategy | Focus | Structure | Page Count |
|----------|-------|-----------|------------|
| A: Story-Driven | Emotional, personal | Hook → Problem → Discovery → Experience → Conclusion | 4–6 |
| B: Information-Dense | Factual, structured | Core → Info Cards → Comparison → Recommendation | 3–5 |
| C: Visual-First | Atmospheric, minimal text | Hero → Details → Lifestyle → CTA | 3–4 |

**Example for "AI工具推荐"**:
- `outline-strategy-a.md`: `warm` + `balanced` — 个人效率蜕变故事
- `outline-strategy-b.md`: `notion` + `dense` — 结构化工具测评卡
- `outline-strategy-c.md`: `minimal` + `sparse` — 高审美极简海报组图
