// ============================================================================
//  The Blue Hour Between Us — Premium PDF Builder
//  Renders the manuscript (Markdown) into a luxury vintage PDF via Chromium.
// ============================================================================
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import MarkdownIt from "markdown-it";
import { chromium } from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const BOOK = path.join(ROOT, "book");
const OUT_PDF = path.join(ROOT, "The-Blue-Hour-Between-Us.pdf");
const OUT_HTML = path.join(__dirname, "book.html");

// Order matters — this is the reading order of the finished book.
const FILES = [
  "00-front-matter.md",
  "01-character-profiles.md",
  "02-master-outline.md",
  "03-act1-ch01-08.md",
  "04-act2-ch09-20.md",
  "05-act3-ch21-28.md",
  "06-act4-ch29-36.md",
  "07-act5-ch37-40-epilogue.md",
  "08-bonus-content.md",
  "09-author-and-back-cover.md",
];

// ---------------------------------------------------------------------------
// 1. Load + preprocess markdown
// ---------------------------------------------------------------------------
function preprocess(md) {
  const lines = md.split("\n");
  const out = [];
  for (let raw of lines) {
    const t = raw.trim();
    // Lone backslash lines were used as vertical spacers -> convert to spacer.
    if (t === "\\") {
      out.push('<p class="spacer">&nbsp;</p>');
      continue;
    }
    // Strip HTML comment-only lines (designer notes markers) but keep content.
    out.push(raw);
  }
  return out.join("\n");
}

let combined = "";
for (const f of FILES) {
  const p = path.join(BOOK, f);
  combined += preprocess(fs.readFileSync(p, "utf8")) + "\n\n";
}

// ---------------------------------------------------------------------------
// 2. Render markdown -> HTML
// ---------------------------------------------------------------------------
const mdit = new MarkdownIt({ html: true, breaks: false, typographer: true });
let body = mdit.render(combined);

// ---------------------------------------------------------------------------
// 3. Insert page breaks before Acts (h1) and Chapters (h2 that start with ⟡)
//    Also tag the very first h1 as the cover (no break before it).
// ---------------------------------------------------------------------------
// Drop any leading matter (designer comment + spacer lines) before the cover
// title so the cover renders as page 1.
const firstH1 = body.indexOf("<h1>");
if (firstH1 > 0) body = body.slice(firstH1);

// Page break before every <h1> ... </h1> block
body = body.replace(/<h1>/g, '<div class="page-break"></div><h1>');
// Page break before every chapter heading (h2). Our chapters are <h2>⟡ ...
body = body.replace(/<h2>/g, '<div class="page-break"></div><h2>');
// Remove the leading page break (so the cover is page 1).
body = body.replace(/^\s*<div class="page-break"><\/div>/, "");

// Mark the first h1 as cover title for special styling.
body = body.replace(/<h1>/, '<h1 class="cover-title">');

// ---------------------------------------------------------------------------
// 4. HTML shell + premium CSS
// ---------------------------------------------------------------------------
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>The Blue Hour Between Us</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Playfair+Display:ital,wght@0,500;0,700;0,900;1,500&display=swap');

  :root{
    --ink:#10182C;        /* midnight navy */
    --gold:#C8A24B;       /* antique gold  */
    --gold-deep:#9A7A2E;
    --indigo:#2B3A67;
    --dusk:#9FB2D8;
    --paper:#FBF6EC;      /* warm cream    */
  }

  @page{
    size: 6in 9in;
    margin: 0.85in 0.8in 0.95in 0.8in;
  }

  html,body{ margin:0; padding:0; }
  body{
    background:var(--paper);
    color:var(--ink);
    font-family:'EB Garamond', Georgia, serif;
    font-size:11.6pt;
    line-height:1.62;
    text-align:justify;
    hyphens:auto;
    -webkit-print-color-adjust:exact;
    print-color-adjust:exact;
  }

  .page-break{ page-break-before: always; }

  /* ---------- paragraphs ---------- */
  p{ margin:0 0 0.55em 0; text-indent:1.3em; }
  p.spacer{ margin:0; text-indent:0; line-height:1.2; }
  /* first paragraph after a heading or divider: no indent */
  h1 + p, h2 + p, h3 + p, h4 + p, hr + p, blockquote + p,
  .ornament + p, div + p:first-of-type{ text-indent:0; }

  /* ---------- headings ---------- */
  h1{
    font-family:'Playfair Display', serif;
    font-weight:900;
    text-align:center;
    color:var(--ink);
    font-size:30pt;
    line-height:1.1;
    letter-spacing:0.5px;
    margin:0.6in 0 0.15in 0;
  }
  h1.cover-title{
    margin-top:1.7in;
    font-size:40pt;
    color:var(--ink);
  }
  h2{
    font-family:'Playfair Display', serif;
    font-weight:700;
    text-align:center;
    color:var(--gold-deep);
    font-size:15pt;
    letter-spacing:3px;
    text-transform:uppercase;
    margin:1.1in 0 0.05in 0;
  }
  h3{
    font-family:'Cormorant Garamond', serif;
    font-weight:600;
    text-align:center;
    color:var(--ink);
    font-size:18pt;
    letter-spacing:4px;
    text-transform:uppercase;
    margin:0.1in 0 0.35in 0;
  }
  h3::after{
    content:"⟡";
    display:block;
    color:var(--gold);
    font-size:13pt;
    letter-spacing:0;
    margin-top:10px;
    font-weight:400;
  }
  h4{
    font-family:'Cormorant Garamond', serif;
    font-weight:600;
    text-align:center;
    color:var(--indigo);
    font-size:13pt;
    letter-spacing:1px;
    margin:0.2in 0 0.2in 0;
  }

  /* chapter epigraph: the first italic blockquote right after a chapter title */
  blockquote{
    border:none;
    margin:0.2in 0.35in 0.45in 0.35in;
    padding:0;
    text-align:center;
    font-family:'Cormorant Garamond', serif;
    font-style:italic;
    font-size:12.5pt;
    color:var(--indigo);
    line-height:1.5;
  }
  blockquote p{ text-indent:0; }

  /* drop-cap on the first paragraph following a chapter epigraph block.
     We approximate with .dropcap added in JS below. */
  p.dropcap::first-letter{
    font-family:'Playfair Display', serif;
    font-weight:900;
    color:var(--gold-deep);
    float:left;
    font-size:3.1em;
    line-height:0.82;
    padding:0.04em 0.08em 0 0;
  }

  hr{
    border:none;
    border-top:1px solid var(--gold);
    width:36%;
    margin:0.35in auto;
    opacity:0.7;
  }

  em{ font-style:italic; }
  strong{ font-weight:600; color:var(--ink); }

  /* centered ornament blocks (the <div align="center"> groups) */
  div[align="center"]{ text-align:center; }
  div[align="center"] p{ text-indent:0; text-align:center; }

  /* lists (bonus content) */
  ul,ol{ margin:0 0 0.5em 1.2em; }
  li{ margin:0 0 0.3em 0; text-align:left; }

  /* tables (outline + clue map) */
  table{
    border-collapse:collapse;
    width:100%;
    margin:0.2in 0;
    font-size:10pt;
  }
  th,td{
    border:1px solid var(--dusk);
    padding:5px 8px;
    text-align:left;
    vertical-align:top;
  }
  th{ background:var(--indigo); color:var(--paper); font-family:'Cormorant Garamond',serif; letter-spacing:1px; }

  /* gold accent for the ⟡ and ✶ ornaments anywhere */
  /* (kept as text; color applied via wrapping is hard, so we rely on context) */
</style>
</head>
<body>
${body}
</body>
</html>`;

fs.writeFileSync(OUT_HTML, html, "utf8");
console.log("HTML written:", OUT_HTML, `(${(html.length/1024).toFixed(0)} KB)`);

// ---------------------------------------------------------------------------
// 5. Render to PDF with Chromium
// ---------------------------------------------------------------------------
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto("file://" + OUT_HTML, { waitUntil: "networkidle" });

// add drop-caps: first <p> after each chapter epigraph blockquote
await page.evaluate(() => {
  document.querySelectorAll("blockquote").forEach((bq) => {
    let el = bq.nextElementSibling;
    while (el && el.tagName === "P" && el.classList.contains("spacer")) el = el.nextElementSibling;
    if (el && el.tagName === "P" && el.textContent.trim().length > 40) {
      el.classList.add("dropcap");
    }
  });
});

// give fonts a moment
await page.waitForTimeout(1200);

await page.pdf({
  path: OUT_PDF,
  width: "6in",
  height: "9in",
  printBackground: true,
  margin: { top: "0.85in", bottom: "0.95in", left: "0.8in", right: "0.8in" },
  displayHeaderFooter: true,
  headerTemplate: "<span></span>",
  footerTemplate:
    '<div style="width:100%; text-align:center; font-family:Georgia,serif; font-size:8px; color:#9A7A2E;">' +
    '<span class="pageNumber"></span></div>',
});

await browser.close();

const kb = (fs.statSync(OUT_PDF).size / 1024).toFixed(0);
console.log("PDF written:", OUT_PDF, `(${kb} KB)`);
