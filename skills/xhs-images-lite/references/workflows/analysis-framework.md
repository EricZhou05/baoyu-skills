# Xiaohongshu Content Analysis Framework

Deep analysis framework tailored for Xiaohongshu's unique engagement patterns. Use this stage to brainstorm freely before distilling prompts at Step 3.

## Purpose

Before creating infographics, thoroughly analyze the source material to:
- Maximize hook power and swipe motivation
- Identify save-worthy and share-worthy elements
- Plan the visual narrative arc
- Match content to optimal style/layout

## Platform Characteristics

Xiaohongshu content thrives on:
- **Hook Power**: First image decides 90% of engagement
- **Swipe Motivation**: Each image compels users to continue
- **Save Value**: Content worth bookmarking for later
- **Share Triggers**: Emotional resonance that drives sharing

## Analysis Dimensions

### 1. Content Type Classification

| Type | Characteristics | Best Style | Best Layout |
|------|----------------|------------|-------------|
| 政策/招生解读 | 门槛、时间节点、对比结论 | `editorial-poster` / `notion` | `sparse` / `comparison` |
| 种草/安利 | Product recommendation, benefits focus | `cute` / `fresh` | `balanced` / `list` |
| 干货分享 | Knowledge, tips, how-to | `notion` / `sketch-notes` | `dense` / `list` |
| 个人故事 | Personal experience, emotional | `warm` | `balanced` |
| 测评对比 | Review, comparison, pros/cons | `bold` / `notion` | `comparison` |
| 教程步骤 | Step-by-step guide | `fresh` / `chalkboard` | `flow` / `list` |
| 避坑指南 | Warnings, mistakes to avoid | `bold` | `list` / `comparison` |
| 清单合集 | Collections, recommendations | `cute` / `minimal` | `list` / `dense` |

### 2. Hook Analysis (爆款标题潜力)

Evaluate title/hook potential using these patterns:

**Hook Types**:
- **数字钩子**: "5个方法", "3分钟学会", "99%的人不知道"
- **痛点钩子**: "踩过的坑", "后悔没早知道", "别再..."
- **好奇钩子**: "原来...", "竟然...", "没想到..."
- **利益钩子**: "省钱", "变美", "效率翻倍", "免高考"
- **身份钩子**: "打工人必看", "学生党", "新手妈妈", "中山家长速看"

**Rating Scale**:
- ⭐⭐⭐⭐⭐ (5/5): Multiple strong hooks combined
- ⭐⭐⭐⭐ (4/5): Clear hook with room for enhancement
- ⭐⭐⭐ (3/5): Basic hook, needs strengthening
- ⭐⭐ (2/5): Weak hook, requires enrichment
- ⭐ (1/5): Hook needs crafting from scratch

### 3. Target Audience (用户画像)

| Audience | Interests | Preferred Style | Content Focus |
|----------|-----------|-----------------|---------------|
| 学生党 | 省钱、学习、校园 | `cute` / `fresh` | 平价、教程、学习方法 |
| 家长群体 | 升学、教育、政策节点 | `editorial-poster` / `sketch-notes` | 门槛、截止时间、对比清晰 |
| 打工人 | 效率、职场、减压 | `minimal` / `notion` | 工具、技巧、方法论 |
| 宝妈 | 育儿、家居、省心 | `warm` / `fresh` | 实用、安全、经验 |
| 精致女孩 | 美妆、穿搭、仪式感 | `cute` / `retro` | 好看、氛围、品质 |
| 技术宅 | 工具、效率、极客 | `notion` / `chalkboard` | 深度、专业、新奇 |
| 美食/旅行爱好者 | 探店、食谱、攻略 | `warm` / `pop` / `fresh` | 省钱、攻略、氛围感 |

### 4. Engagement Potential

**Save Value (收藏价值)**:
- Reference material / checklist / tutorial / key dates → High save potential

**Share Triggers (分享冲动)**:
- "我朋友也需要看这个" → High share potential
- "这说的就是我" → Identity resonance
- "太有用了必须转发给家人/同事" → Utility sharing

**Comment Inducement (评论诱导)**:
- Open-ended questions: "你是哪种类型？"
- Experience sharing: "评论区说说你的经历"
- Debate triggers: "你觉得呢？"
- Help requests: "有更好的推荐吗？"

**Interaction Design (互动设计)**:
- Polls: "A还是B？"
- Challenges: "你能做到几个？"
- Tags: "@你那个需要的朋友"

### 5. Visual Opportunity Map

| Content Element | Visual Treatment | Example |
|-----------------|------------------|---------|
| 数据/统计 | Highlighted numbers, clean visual callouts | "节省80%时间" 大字突出 |
| 对比 | Before/after, side-by-side split | 左右分栏对比图 |
| 步骤 | Numbered flow, curved arrows | 1→2→3 流程图 |
| 清单 | Checklist with hand-drawn icons | 清单条目配小图标 |
| 情感 | Character expressions, cozy scenes | 卡通人物表情或手账贴纸 |
| 产品/地标 | Hero illustration, lifestyle scene | 标志性建筑或场景插画 |
| 引用/金句 | Quote cards, speech bubbles | 金句高亮卡片 |

### 6. Swipe Flow Design

Plan the narrative arc across images:

| Position | Purpose | Hook Strategy |
|----------|---------|---------------|
| **Cover (封面)** | Stop scrolling | 最强视觉冲击 + 核心标题 |
| **Setup (铺垫)** | Build context | 痛点共鸣 / 好奇心 |
| **Core (核心)** | Deliver value | 干货内容，每页 1-2 个核心主题 |
| **Payoff (收获)** | Practical takeaway | 可执行的行动建议 |
| **Ending (结尾)** | Drive action | CTA + 互动引导 |

**Swipe Motivation Between Images**:
- End each image with a teaser for the next ("下一页更精彩")
- Create curiosity gaps that invite swiping
- Build anticipation through numbering ("第3个最重要")

## Output Format (`analysis.md`)

```yaml
---
title: "5个让你效率翻倍的AI工具"
topic: 干货分享
content_type: 工具推荐
source_language: zh
user_language: zh
recommended_image_count: 6
---

## Target Audience

- **Primary**: 打工人、自由职业者 - 追求效率提升
- **Secondary**: 学生党 - 写论文、做作业需要
- **Tertiary**: 内容创作者 - 需要AI辅助

## Hook Analysis

**标题钩子评分**: ⭐⭐⭐⭐ (4/5)
- ✓ 数字钩子: "5个"
- ✓ 利益钩子: "效率翻倍"
- △ 可增强: 加入身份标签 "打工人必看"

**建议优化**:
- 原标题: "5个让你效率翻倍的AI工具"
- 优化: "打工人必看！5个让我效率翻倍的AI神器"

## Value Proposition

**为什么用户要看？**
1. **实用价值**: 直接可用的工具推荐
2. **省时省力**: 不用自己筛选，直接抄作业
3. **收藏价值**: 工具清单，需要时随时回看

## Engagement Design

- **互动点**: 结尾问"你最常用哪个？"
- **评论诱导**: "还有什么好用的工具评论区分享"
- **分享触发**: 打工人会转发给同事

## Content Signals

Match against `references/styles-lite.md`:
- "AI工具" → `notion` + `dense`
- "效率" → `notion` + `list`
- "干货" → `minimal` + `dense`

## Swipe Flow

| Image | Position | Purpose | Hook |
|-------|----------|---------|------|
| 1 | Cover | 吸引停留 | 标题+视觉冲击 |
| 2 | Setup | 建立共鸣 | 为什么需要AI工具 |
| 3-5 | Core | 核心价值 | 每页1-2个工具详解 |
| 6 | Ending | 行动引导 | 总结+互动引导 |

## Recommended Approaches

1. **Notion + Dense** - 知识卡片风格，适合干货分享 (recommended)
2. **Notion + List** - 清爽知识卡片风格
3. **Minimal + Balanced** - 简约高端，适合职场人群
```

## Analysis Checklist

Before proceeding to outline generation:
- [ ] Identified content type, primary audience, and core selling points from source?
- [ ] Crafted strong cover hook (≥3 stars) and swipe motivation between cards?
- [ ] Identified save/share triggers and visual metaphors?
- [ ] Selected the best style + layout + strategy recommendation from `references/styles-lite.md`?
