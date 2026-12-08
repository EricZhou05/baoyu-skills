# Styles, Palettes, Layouts & Presets (Lite)

Compact visual index preserving all 12 classic Baoyu XHS styles + `editorial-poster`, 3 optional color palettes, 8 layouts, scenario presets, and auto-selection signals.

Use ONLY the short cue phrases below when writing prompts. Do NOT expand into pixel borders, percentage zones, or negative `DO NOT` lists.

---

## 1. Visual Styles (13)

| 风格 ID | 适用场景 | 极简风格短语（直接写入 Prompt，≤20 字） | 默认色调短语 | 推荐版式 |
|---|---|---|---|---|
| `editorial-poster`（新增推荐） | 政策解读、干货大字封面、高审美信息海报 | 现代高审美编辑风插画海报，字体富设计感 | 暖米白底配深蓝紫与玫红点缀 | `sparse` / `comparison` |
| `cute`（默认） | 美妆穿搭、日常种草、少女风分享 | 可爱软萌手绘插画风，圆润线条与轻贴纸感 | 柔粉奶油色系 | `sparse` / `balanced` |
| `fresh` | 健康生活、自然好物、清爽测评 | 清新自然手绘插画风，通透干净、呼吸感强 | 素白底配薄荷绿与浅天蓝 | `balanced` / `flow` |
| `warm` | 个人故事、情感共鸣、家居生活方式 | 温暖治愈手绘插画风，柔和光感、亲切自然 | 暖奶油底配焦糖橙与浅咖 | `balanced` / `comparison` |
| `bold` | 避坑提醒、正反对比、强观点输出 | 高冲击力撞色视觉风格，粗犷醒目大字排版 | 高饱和撞色配深色强调 | `list` / `comparison` |
| `minimal` | 职场商业、高净值干货、金句封面 | 极简高级杂志排版风，大留白与克制点缀 | 素白底配深炭灰与单一强调色 | `sparse` / `balanced` |
| `retro` | 怀旧盘点、经典排行、复古文艺分享 | 复古怀旧印刷风，做旧纸感与经典徽章排版 | 复古米黄纸底配褪色砖红与墨绿 | `list` / `balanced` |
| `pop` | 趣味冷知识、炸裂公告、娱乐潮流 | 活力波普潮酷插画风，明快色块与动感排版 | 明亮糖果撞色系 | `sparse` / `list` |
| `notion` | 知识科普、工具效率、SaaS/方法论拆解 | 极简黑白手绘线稿风，单色线条插画与高留白 | 纯白底配黑灰及少量淡彩高亮 | `dense` / `list` |
| `chalkboard` | 课堂教学、教程步骤、原理讲解 | 黑板彩粉手绘教学风，生动粉笔插画与笔记感 | 深黑板底配彩色粉笔线条 | `flow` / `balanced` |
| `study-notes` | 学习笔记、考试重点、错题总结 | 真实手写纸面笔记风，蓝黑笔迹配荧光高亮 | 淡格纹白纸底配蓝笔与红黄标注 | `dense` / `mindmap` |
| `screen-print` | 影评书评、文化评论、强戏剧张力海报 | 复古丝网版画海报风，平涂色块与强对比构图 | 高对比双色平涂（橙青或红黑） | `sparse` / `comparison` |
| `sketch-notes` | 亲子教育、知识图解、流程梳理 | 暖米白手账插画风，轻手绘线条与贴纸徽章感 | 暖奶油底配柔和马卡龙色块 | `flow` / `dense` |

---

## 2. Optional Color Palettes (3)

When `--palette` is specified (or selected in Step 2), replace the style's default color phrase with one of the following:

| Palette ID | Prompt 色调短语（直接替换默认色调） | 氛围关键词 |
|---|---|---|
| `macaron` | 暖奶油底（#F5F0E8）配马卡龙蓝紫薄荷浅粉与珊瑚点缀 | 柔和、亲和、教育科普 |
| `warm` | 柔桃暖底（#FFECD2）配暖橙、赤陶与浅棕大地色系 | 温暖、治愈、故事感 |
| `neon` | 深紫夜色底（#1A1025）配青蓝、洋红、荧光绿与亮黄霓虹高亮 | 高能、未来感、强对比 |

---

## 3. Card Layouts (8)

All cards default to **3:4 vertical**. Translate the chosen layout into a short composition cue (no percentages, no pixel grids):

| Layout ID | 适用页位 | 一句话版式短语（写入图 2+ `本页构图`） |
|---|---|---|
| `sparse` | 封面 / 结尾 CTA | 大字强视觉封面，大面积留白、聚焦核心主标题 |
| `balanced` | 标准内容页 | 舒朗图文卡片，标题清晰、3-4 条要点配轻量插画 |
| `dense` | 干货知识卡 | 高信息密度知识卡片，分区卡片承载 5-8 条精炼要点 |
| `list` | 清单 / 排行 / 避坑 | 清爽编号要点清单，条目分明、重点词高亮 |
| `comparison` | 对比 / 测评 / 正反 | 左右双栏对比卡片，视觉区分清晰、对照直观 |
| `flow` | 教程 / 时间线 / 路径 | 阶梯式/箭头串联流程卡片，步骤顺序一目了然 |
| `mindmap` | 概念拆解 / 脉络 | 中心发散思维导图卡片，核心主题居中、分支向外展开 |
| `quadrant` | SWOT / 四象限分类 | 四象限网格卡片，四个区域均衡分布、重点突出 |

---

## 4. Quick Presets & Auto-Selection

### Auto-Selection Signals (First Match Wins; Fallback: `editorial-poster` or `cute-share`)

| 文本/主题信号 | 推荐风格 | 推荐版式 | 推荐预设 |
|---|---|---|---|
| 政策、招生、公告、深度解读、封面海报 | `editorial-poster` | `sparse` / `comparison` | `editorial-cover` |
| 美妆、穿搭、可爱、少女、好物 | `cute` | `sparse` / `balanced` | `cute-share`, `girly` |
| 健康、自然、极简生活、好物测评 | `fresh` | `balanced` / `flow` | `product-review`, `nature-flow` |
| 生活、故事、情感、成长感悟 | `warm` | `balanced` | `cozy-story` |
| 避坑、警告、必须、千万别、正反对比 | `bold` | `list` / `comparison` | `warning`, `versus` |
| 职场、商业、方法论、金句 | `minimal` | `sparse` / `balanced` | `clean-quote`, `pro-summary` |
| 复古、经典、怀旧、年度盘点 | `retro` | `balanced` / `list` | `throwback`, `retro-ranking` |
| 趣味、冷知识、震撼、重磅发布 | `pop` | `sparse` / `list` | `hype`, `pop-facts` |
| 知识、概念、效率工具、SaaS、清单 | `notion` | `dense` / `list` | `knowledge-card`, `checklist`, `concept-map`, `swot` |
| 教育、教程、课堂、实操步骤 | `chalkboard` | `flow` / `balanced` | `tutorial`, `classroom` |
| 学习笔记、考试重点、复习总结 | `study-notes` | `dense` / `mindmap` | `study-guide` |
| 电影、书评、文化评论、戏剧张力 | `screen-print` | `sparse` / `comparison` | `poster`, `editorial`, `cinematic` |
| 手绘、图解、流程、亲子科普 | `sketch-notes` | `flow` / `dense` | `hand-drawn-edu`, `sketch-card`, `sketch-summary` |

### Preset Shorthands

| Preset | Style | Layout |
|---|---|---|
| `editorial-cover` | `editorial-poster` | `sparse` |
| `knowledge-card` / `checklist` / `concept-map` / `swot` | `notion` | `dense` / `list` / `mindmap` / `quadrant` |
| `tutorial` / `classroom` | `chalkboard` | `flow` / `balanced` |
| `study-guide` | `study-notes` | `dense` |
| `hand-drawn-edu` / `sketch-card` / `sketch-summary` | `sketch-notes` | `flow` / `dense` / `balanced` |
| `cute-share` / `girly` | `cute` | `balanced` / `sparse` |
| `cozy-story` | `warm` | `balanced` |
| `product-review` / `nature-flow` | `fresh` | `comparison` / `flow` |
| `warning` / `versus` | `bold` | `list` / `comparison` |
| `clean-quote` / `pro-summary` | `minimal` | `sparse` / `balanced` |
| `retro-ranking` / `throwback` | `retro` | `list` / `balanced` |
| `pop-facts` / `hype` | `pop` | `list` / `sparse` |
| `poster` / `editorial` / `cinematic` | `screen-print` | `sparse` / `balanced` / `comparison` |
