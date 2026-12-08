---
name: first-time-setup
description: First-time setup flow for xhs-images-lite preferences
---

# First-Time Setup (Lite)

Run ONLY when Step 0 finds no `EXTEND.md` under `xhs-images-lite/` AND no fallback `baoyu-xhs-images/EXTEND.md` in interactive mode.

## Questions (Batch Together)

1. **Watermark**:
   - Question: `Generated images need a watermark? (Enter text like @handle, or choose No watermark)`
   - Options: `No watermark (Recommended)` / custom text (default position: `bottom-right`).
2. **Preferred Style**:
   - Question: `Default visual style preference?`
   - Options: `None — Auto-select per content (Recommended)` / `editorial-poster` / `sketch-notes` / `notion` / `cute`
3. **Save Location**:
   - Question: `Where to save EXTEND.md?`
   - Options:
     - `Project`: `.baoyu-skills/xhs-images-lite/EXTEND.md`
     - `User`: `~/.baoyu-skills/xhs-images-lite/EXTEND.md`

## EXTEND.md Template

```yaml
---
version: 1
watermark:
  enabled: false
  content: ""
  position: bottom-right
preferred_style:
  name: null
  description: ""
preferred_layout: null
language: zh
preferred_image_backend: baoyu-image-gen
generation_batch_size: 4
custom_styles: []
---
```

After saving, print `Preferences saved to [path]` and proceed immediately to Step 1.
