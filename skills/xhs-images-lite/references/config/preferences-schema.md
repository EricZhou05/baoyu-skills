---
name: preferences-schema
description: EXTEND.md YAML schema and positive watermark rules for xhs-images-lite
---

# Preferences Schema (Lite)

## Full Schema

```yaml
---
version: 1

watermark:
  enabled: false
  content: ""
  position: bottom-right   # bottom-right | bottom-left | bottom-center | top-right

preferred_style:
  name: null               # One of 13 styles in styles-lite.md, or custom style name
  description: ""          # Optional <=20-char custom style cue

preferred_layout: null     # sparse | balanced | dense | list | comparison | flow | mindmap | quadrant
language: zh               # zh | en | ja | ko | auto
preferred_image_backend: auto   # auto | ask | baoyu-image-gen | <runtime-tool>
generation_batch_size: 4        # 1-8

custom_styles:
  - name: my-style
    description: "一句话风格短语（<=20字）"
    palette_cue: "暖白底配深蓝与珊瑚点缀"
---
```

## Watermark Integration

When `watermark.enabled` is `true`, append one concise positive line to the card prompt:

```text
画面{position}附带轻透柔和的半透明水印「{content}」，清晰自然地融于边角。
```

Recommended corner choices:
- `bottom-right` — default corner for balanced series
- `bottom-left` — ideal when bottom-right holds a callout or white placeholder box
- `bottom-center` / `top-right` — clean alternative corners
