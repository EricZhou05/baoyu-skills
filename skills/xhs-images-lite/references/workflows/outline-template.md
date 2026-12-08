# Xiaohongshu Outline Template (Lite)

Lightweight outline format connecting content strategy to <=300-char image prompts.

## File & Image Naming

- `outline-strategy-{a,b,c}.md` — Path C variants only
- `outline.md` — Final confirmed outline
- Images & prompts:
  - `NN-{type}-{slug}.png`
  - `prompts/NN-{type}-{slug}.md`
  - Types: `cover` (image 1), `content` (middle), `ending` (last)
  - Slug: 2–4 words kebab-case, unique within series (e.g., `01-cover-pku-2027.png`)

## Layout Quick Guide

| Layout | Best Position | Info Density | Prompt Cue |
|---|---|---|---|
| `sparse` | Cover / Ending | 1–2 hooks | 大字封面强留白，聚焦主标题 |
| `balanced` | Standard Content | 3–4 points | 舒朗图文卡片，结构清晰 |
| `dense` | Knowledge Card | 5–8 concise points | 知识卡片分区，精炼条理 |
| `list` | Checklist / Ranking | 4–7 items | 清爽编号清单，重点突出 |
| `comparison` | Pros/Cons / Versus | 2 columns | 左右双栏对比卡片，视觉区分 |
| `flow` | Tutorial / Timeline | 3–6 steps | 阶梯式/箭头流程卡片 |
| `mindmap` | Concept Breakdown | 1 center + 4–6 branches | 中心发散思维导图卡片 |
| `quadrant` | SWOT / 2x2 | 4 quadrants | 四象限均衡网格卡片 |

## Outline Format

Keep `Visual Concept` strictly to **one concise sentence (`<= 30` chars)** describing the core subject/scene — never specify percentages, pixel borders, or negative bans.

```markdown
# {Series Title}

---
strategy: b
name: Information-Dense
style: editorial-poster
palette: custom
palette_colors: ["#5A5BAE", "#DC3B60", "#FFF9EE"]
default_layout: varies
image_count: 5
aspect_ratio: "3:4"
generated: YYYY-MM-DD
---

## Image 1 of 5

**Position**: Cover
**Layout**: sparse
**Hook**: {Strongest opening hook}
**Slug**: cover-topic
**Filename**: 01-cover-topic.png

**Text Content**:
- 顶部小标签：{optional eyebrow}
- 主标题：{main title}
- 副标题：{subtitle}
- 核心标签：{<=3 short tags}
- 底部提示：{optional footer/CTA}

**Visual Concept**: {<=30 字一句话画面意象，如：北大西门简约插画配居中大字，右下角留出纯白小方框}

---

## Image 2 of 5

**Position**: Content
**Layout**: comparison
**Core Message**: {single clear takeaway}
**Slug**: comparison-a-vs-b
**Filename**: 02-comparison-a-vs-b.png

**Text Content**:
- 标题：{page title}
- 要点：
  - {concise point 1}
  - {concise point 2}
  - {concise point 3}
- 底部：{optional recurring footer}

**Visual Concept**: {<=30 字一句话画面意象，如：左右双栏对比卡片，手绘小图标点缀，保持透气留白}
```
