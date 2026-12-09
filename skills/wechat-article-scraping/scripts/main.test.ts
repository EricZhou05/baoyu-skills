import test from "node:test";
import assert from "node:assert/strict";

import {
  checkPageError,
  decodeEntities,
  extractContentHtml,
  htmlToText,
  parseMeta,
  sanitize,
  toMarkdown,
  type ImageRef,
  type Meta,
} from "./main.ts";

const URL_SAMPLE = "https://mp.weixin.qq.com/s/abcdefg?__biz=MzA1&mid=1&idx=2&sn=xyz";

test("decodeEntities handles named, decimal and hex entities", () => {
  assert.equal(decodeEntities("a &amp; b &lt;c&gt; &quot;d&quot;"), 'a & b <c> "d"');
  assert.equal(decodeEntities("&#20013;&#x6587;"), "中文");
  assert.equal(decodeEntities("&mdash;&hellip;&nbsp;"), "—… ");
  assert.equal(decodeEntities("&unknown;"), "&unknown;");
});

test("checkPageError detects risk-control and deleted pages", () => {
  assert.equal(checkPageError("<html>环境异常，请在微信中打开</html>"), "触发风控验证页（环境异常），稍后重试或更换网络/出口 IP");
  assert.equal(checkPageError("<p>该内容已被发布者删除</p>"), "文章已被发布者删除");
  assert.equal(checkPageError("<p>参数错误</p>"), "链接参数错误或已失效");
  assert.equal(checkPageError("<p>正常文章</p>"), null);
});

test("extractContentHtml matches nested divs without truncation", () => {
  const html = `
    <html><body>
      <div id="js_content" style="visibility: hidden;">
        <section><div>内层甲</div><div><div>内层乙</div></div></section>
        <p>结尾段落</p>
      </div>
      <div id="js_pc_qr_code">二维码</div>
    </body></html>`;
  const content = extractContentHtml(html);
  assert.ok(content.startsWith('<div id="js_content"'));
  assert.ok(content.includes("内层乙"));
  assert.ok(content.includes("结尾段落"));
  assert.ok(!content.includes("二维码"));
});

test("extractContentHtml returns empty string when js_content is missing", () => {
  assert.equal(extractContentHtml("<html><body><p>无正文</p></body></html>"), "");
});

test("htmlToText collects data-src images before stripping tags", () => {
  const content = `<div id="js_content">
    <p>开场文字</p>
    <p><img data-src="https://mmbiz.qpic.cn/a.png" data-type="png" src="data:image/gif;base64,R0lGOD"></p>
    <p><img src="https://mmbiz.qpic.cn/b.jpg"></p>
    <p><img></p>
    <p>结束文字</p>
  </div>`;
  const { text, images } = htmlToText(content);
  assert.equal(images.length, 2);
  assert.equal(images[0]?.url, "https://mmbiz.qpic.cn/a.png");
  assert.equal(images[0]?.type, "png");
  assert.equal(images[1]?.url, "https://mmbiz.qpic.cn/b.jpg");
  assert.ok(text.includes("开场文字"));
  assert.ok(text.includes("结束文字"));
  assert.ok(!text.includes("<img"));
});

test("htmlToText flattens block tags into single newlines and trims runs", () => {
  const { text } = htmlToText("<p>第一段</p><p>第二段</p><br><h2>小标题</h2><p>第三段</p>");
  assert.deepEqual(
    text.split("\n").filter((line) => line.length > 0),
    ["第一段", "第二段", "小标题", "第三段"],
  );
  assert.ok(!text.includes("\n\n\n"));
});

test("parseMeta reads og tags, account, author, digest and create_time", () => {
  const html = `
    <meta property="og:title" content="标题&amp;副标题">
    <meta name="description" content="摘要内容">
    <meta property="og:image" content="https://mmbiz.qpic.cn/cover.jpg">
    <span id="js_name">测试公众号</span>
    <script>var author = "作者甲"; var create_time = "1764500000"; var biz = "MzA1";</script>`;
  const meta = parseMeta(html, URL_SAMPLE);
  assert.equal(meta.title, "标题&副标题");
  assert.equal(meta.account, "测试公众号");
  assert.equal(meta.author, "作者甲");
  assert.equal(meta.digest, "摘要内容");
  assert.equal(meta.cover, "https://mmbiz.qpic.cn/cover.jpg");
  assert.equal(meta.createTime, 1764500000);
  assert.equal(meta.biz, "MzA1");
  assert.match(meta.publishTime, /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
  assert.equal(meta.mid, "1");
  assert.equal(meta.idx, "2");
  assert.equal(meta.sn, "xyz");
});

test("parseMeta falls back to url query for __biz when script is absent", () => {
  const meta = parseMeta("<html></html>", "https://mp.weixin.qq.com/s/x?__biz=MzQ5");
  assert.equal(meta.biz, "MzQ5");
  assert.equal(meta.title, "");
  assert.equal(meta.publishTime, "");
});

test("sanitize strips path-hostile characters and keeps a fallback name", () => {
  assert.equal(sanitize('a/b\\c:d*e?f"g<h>i|j'), "a_b_c_d_e_f_g_h_i_j");
  assert.equal(sanitize("   "), "article");
  assert.equal(sanitize("x".repeat(80)).length, 60);
});

test("toMarkdown builds frontmatter block and local image links", () => {
  const meta: Meta = {
    url: URL_SAMPLE,
    title: "标题",
    account: "公众号甲",
    author: "作者乙",
    digest: "摘要",
    cover: "",
    publishTime: "2026-11-30 18:00:00",
    createTime: 1764500000,
    biz: "MzA1",
    mid: "1",
    idx: "2",
    sn: "xyz",
    fetchedAt: "2026-12-09 10:00:00",
  };
  const images: ImageRef[] = [
    { index: 1, url: "https://mmbiz.qpic.cn/a.png", type: "png", local: "source-wechat-images/img_01.png" },
  ];
  const markdown = toMarkdown(meta, "正文\n\u0000IMG1\u0000\n结尾", images);
  assert.ok(markdown.startsWith("# 标题"));
  assert.ok(markdown.includes("> **公众号**：公众号甲"));
  assert.ok(markdown.includes("> **作者**：作者乙"));
  assert.ok(markdown.includes("> **发布时间**：2026-11-30 18:00:00"));
  assert.ok(markdown.includes(`> **原文链接**：${URL_SAMPLE}`));
  assert.ok(markdown.includes("> 摘要"));
  assert.ok(markdown.includes("![图1](source-wechat-images/img_01.png)"));
  assert.ok(!markdown.includes("\u0000IMG1\u0000"));
  assert.ok(markdown.endsWith("\n"));
});
