// Makes a 1200x630 share image for each article: public/articles/og/<slug>.png.
// Uses Google Chrome (headless) installed on your computer. Run: node scripts/article-og.mjs [slug ...]
// Then set `image: /articles/og/<slug>.png` and `imageAlt` in the article's front matter.
import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dir = join(root, "src/content/articles");
const out = join(root, "public/articles/og");
const chrome = process.env.CHROME || "google-chrome";
mkdirSync(out, { recursive: true });

const mark = readFileSync(join(root, "public/favicon.svg"), "utf8").replace(/<metadata>[\s\S]*?<\/metadata>/, "");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const wanted = process.argv.slice(2);

for (const file of readdirSync(dir).filter((f) => f.endsWith(".md"))) {
  const slug = file.replace(/\.md$/, "");
  if (wanted.length && !wanted.includes(slug)) continue;
  const fm = readFileSync(join(dir, file), "utf8").split("---")[1];
  if (/^draft:\s*true/m.test(fm)) continue;
  const title = JSON.parse(fm.match(/^title:\s*(.+)$/m)[1]);
  const tags = JSON.parse(fm.match(/^tags:\s*(.+)$/m)?.[1] || "[]");
  const html = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700&family=Instrument+Sans:wght@500&family=JetBrains+Mono:wght@500&display=block">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#fff;color:#1d1d1f;font-family:"Instrument Sans",sans-serif;position:relative;overflow:hidden}
.bar{position:absolute;inset:0 0 auto 0;height:14px;background:linear-gradient(90deg,#4A8CFC,#9670F8)}
.glow{position:absolute;right:-180px;bottom:-220px;width:620px;height:620px;border-radius:50%;background:radial-gradient(circle,rgba(150,112,248,.16),rgba(74,140,252,.06) 55%,transparent 70%)}
.in{position:absolute;inset:78px 84px 70px 84px;display:flex;flex-direction:column}
.eyebrow{font-family:"JetBrains Mono",monospace;font-size:22px;letter-spacing:.1em;text-transform:uppercase;color:#0066cc}
h1{font-family:"Bricolage Grotesque",sans-serif;font-weight:700;font-size:${title.length > 70 ? 58 : 66}px;line-height:1.06;letter-spacing:-.02em;margin-top:28px;max-width:1000px;text-wrap:balance}
.foot{margin-top:auto;display:flex;align-items:center;gap:18px;font-size:26px;color:#515154}
.foot svg{width:54px;height:54px}
.foot b{color:#1d1d1f;font-weight:500}
</style></head><body><div class="bar"></div><div class="glow"></div>
<div class="in"><p class="eyebrow">Article${tags[0] ? " · " + esc(tags[0]) : ""}</p><h1>${esc(title).replace(/(\S+-\S+)/g, '<span style="white-space:nowrap">$1</span>')}</h1>
<div class="foot">${mark}<span><b>Studio Naarm</b> · By Pranav Gore · studionaarm.com</span></div></div></body></html>`;
  const tmp = join(tmpdir(), `og-${slug}.html`);
  writeFileSync(tmp, html);
  execFileSync(chrome, ["--headless=new", "--no-sandbox", "--hide-scrollbars", "--window-size=1200,630", "--virtual-time-budget=8000", `--screenshot=${join(out, slug + ".png")}`, "file://" + tmp], { stdio: "ignore" });
  rmSync(tmp);
  console.log("wrote public/articles/og/" + slug + ".png");
}
