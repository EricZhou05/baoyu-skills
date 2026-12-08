# Content Analysis Framework (Lite)

Focused content breakdown tailored for Xiaohongshu / social media swipe engagement (`analysis.md`).

## Core Dimensions

1. **Content Type & Goal**: 种草测评 / 干货科普 / 政策招生解读 / 个人故事 / 教程步骤 / 避坑清单 / 观点海报。
2. **Audience & Core Selling Points**:
   - Who is this for (Primary / Secondary)?
   - Top 2–4 actionable takeaways or pain points directly grounded in the user's source material (never invent unverified claims or dates).
3. **Hook & Swipe Flow**:
   - **Cover (1)**: Strongest hook (数字 / 痛点 / 身份 / 利益 / 反差) + clear visual anchor.
   - **Setup / Core (2..N-1)**: 1 clear theme per card, alternating density (`comparison` / `list` / `flow` / `dense`) so users keep swiping.
   - **Ending (N)**: Concise summary + save/comment/follow CTA.
4. **Engagement Triggers**:
   - Save value (checklist, timeline, comparison, cheat sheet)
   - Comment / share prompt ("转发给需要的朋友" / open question)
5. **Style & Layout Match**:
   - Match content signals against `references/styles-lite.md` to recommend Style + Layout + optional Palette + Strategy (`A` / `B` / `C`) + Image Count (`2–10`).

## Output Format (`analysis.md`)

```yaml
---
title: "{Core Series Title}"
topic: "{Topic Category}"
content_type: "{Type}"
source_language: zh
user_language: zh
recommended_image_count: 6
recommended_strategy: b
recommended_style: editorial-poster
recommended_layout: varies
recommended_palette: default
---

## Target Audience
- **Primary**: {primary audience + core need}
- **Secondary**: {optional secondary audience}

## Core Selling Points
1. {point 1 from source}
2. {point 2 from source}
3. {point 3 from source}

## Hook & Engagement Design
- **封面 Hook**: {1-2 candidate hooks}
- **收藏/转发理由**: {why users save or share}
- **结尾互动**: {CTA / comment prompt}

## Swipe Flow Plan
| Image | Position | Purpose | Recommended Layout |
|---|---|---|---|
| 1 | Cover | 强 Hook + 视觉锚点 | `sparse` |
| 2 | Comparison | 核心对比/总览 | `comparison` |
| ... | Core | 逐条拆解核心信息 | `dense` / `list` / `flow` |
| N | Ending | 行动总结 + CTA | `sparse` |
```
