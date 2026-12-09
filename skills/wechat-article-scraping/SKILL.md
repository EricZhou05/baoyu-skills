---
name: wechat-article-scraping
description: Fetches a WeChat official-account article (mp.weixin.qq.com) and converts it to Markdown, plain text, or JSON, downloading the article images locally. Single file, zero runtime dependencies, no browser. Use when the user pastes an mp.weixin.qq.com link, or asks for "微信公众号文章", "微信文章", "公众号正文", "抓取微信文章", "导出公众号", "微信文章转 Markdown", or wants a WeChat article saved as source material for downstream content generation.
version: 1.0.0
metadata:
  openclaw:
    homepage: https://github.com/JimLiu/baoyu-skills#wechat-article-scraping
    requires:
      anyBins:
        - bun
        - npx
---

# WeChat Article Scraping

把 `mp.weixin.qq.com` 文章链接变成 Markdown / 纯文本 / JSON，并可选把正文图片下载到本地。**单文件、零运行时依赖、不需要浏览器**——一次 HTTP `fetch` 就够，因为微信文章正文是服务端渲染的，原本就在 HTML 源码里。

## Source & License

Vendored from [2217173240/wechat-article-scraping-skill](https://github.com/2217173240/wechat-article-scraping-skill)（MIT，Copyright (c) 2026 2217173240，见同目录 `LICENSE`）。

本仓库在上游基础上的改动：

1. 新增 `--source-dir` / `--name`，直接产出下游技能需要的 `source-<name>.md` 与 `source-<name>-images/XX.png`。
2. 默认向 stdout 输出一行 JSON 摘要（`--stdout` 时改为输出正文），便于 agent 稳定解析，不依赖中文进度行。
3. 导出纯函数并守卫 CLI 入口，新增离线单元测试。
4. 正文转换仍为扁平文本，与上游一致（见 Caveats）。

## Script Directory

`{baseDir}` = 本 SKILL.md 所在目录。`${BUN_X}` = 已装 `bun` 用 `bun`，否则 `npx -y bun`。本脚本同时支持 Node ≥ 22.18 直接运行（`node {baseDir}/scripts/main.ts …`），两者行为一致。

| Script | Purpose |
|--------|---------|
| `scripts/main.ts` | 抓取 / 解析 / 下载图片 CLI |
| `scripts/main.test.ts` | 离线单元测试（不联网） |

## Usage

```bash
# 最常用：先进上下文，不落盘
${BUN_X} {baseDir}/scripts/main.ts "<url>" --stdout --format md

# 归档到指定目录（按标题自动建子目录）
${BUN_X} {baseDir}/scripts/main.ts "<url>" -o ./articles --format all --images

# 给下游技能喂素材：直接写成 source-<name>.md + source-<name>-images/
${BUN_X} {baseDir}/scripts/main.ts "<url>" --source-dir image-cards/my-topic --name wechat --images

# 批量
${BUN_X} {baseDir}/scripts/main.ts URL1 URL2 -o ./articles --format md --images
```

| Option | Default | Meaning |
|--------|---------|---------|
| `-o, --outdir <dir>` | `./articles` | 输出根目录，按文章标题建子目录 |
| `-f, --format <fmt>` | `md` | `md` \| `txt` \| `json` \| `all` |
| `--images` | off | 下载正文图片到 `images/`（或 `--source-dir` 模式下的 `source-<name>-images/`） |
| `--source-dir <dir>` | — | 平铺写入该目录，文件名固定为 `source-<name>.*` |
| `--name <slug>` | `wechat` | `--source-dir` 模式下的文件名 |
| `--stdout` | off | 把正文打印到 stdout（此时不输出 JSON 摘要） |
| `--retries <n>` | `3` | 抓取失败重试次数（退避 `1.5s × n`） |
| `--timeout <s>` | `20` | 单次请求超时秒数 |
| `-h, --help` | — | 帮助（离线，可用作 smoke test） |

退出码：`0` 全部成功 · `1` 有链接失败 · `2` 用法错误。

## Output Contract

默认模式：

```
<outdir>/<title>/<title>.md | .txt | .json
<outdir>/<title>/images/img_NN.<ext>
```

`--source-dir` 模式：

```
<dir>/source-<name>.md | .txt | .json
<dir>/source-<name>-images/img_NN.<ext>
```

stdout（除 `--stdout` 外）恰好一行 JSON，路径均为绝对路径：

```json
{"status":"ok","count":1,"results":[{"status":"ok","url":"…","title":"…","account":"…","author":"…","publishTime":"…","digest":"…","dir":"/abs/dir","markdownPath":"/abs/dir/source-wechat.md","textPath":"","jsonPath":"","imageCount":14,"images":[{"index":1,"url":"https://…","localPath":"/abs/dir/source-wechat-images/img_01.png"}]}]}
```

`status` 为 `partial` 表示部分链接失败；失败条目形如 `{"status":"error","url":"…","error":"…"}`，原因同时写到 stderr。

## Caveats

1. **结构被压平**：标题层级、表格、代码块都变成普通文本行，`<pre>` 缩进也会丢失。正文文字与图片完整。需要忠实结构归档时先告知用户。
2. **不绕过访问控制**：登录可见、付费、已删除、迁移的文章拿不到；命中风控验证页（「环境异常」）会直接报错退出，不会重试绕过。微信偶尔会返回 HTTP 200 但没有正文区块的页面，这类**临时**空页会按 `--retries` 退避重试；仍失败时如实转达错误，必要时换网络/出口 IP 后重试一次。
3. **无节流**：批量时必须自己控速（多链接时分批调用或加 sleep）。
4. **图片**：`--images` 会按 `Content-Type` 推断扩展名，单张失败不影响其余；成功下载的图片在 JSON 的 `images[].localPath` 里给出。

## Reporting Results

转述结果时必须说明退出码、产物路径与错误原文。**不要**把失败或部分成功说成成功——风控页 / 链接失效 / 参数错误都会返回 HTTP 200 的非文章页面，工具靠页面内容判定，不看状态码。
