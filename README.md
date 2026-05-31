# THE BLUE HOUR BETWEEN US

> *Every dusk, for twelve minutes, the sea lets us speak across a year.*

A complete, original slow-burn romance novel blending K-Drama emotional depth, anime atmosphere, mystery, comedy, heartbreak, and fate — designed as a **premium digital product** ready for Etsy, Gumroad, Amazon KDP, and personal websites.

---

## What This Product Contains

This repository is the **full manuscript + sellable package**, written PDF-ready in clean Markdown so it can be exported to a designed PDF, EPUB, or print interior.

### 📕 The finished ebook

**[`The-Blue-Hour-Between-Us.pdf`](The-Blue-Hour-Between-Us.pdf)** — the complete, designed, **307-page** premium ebook (6×9", luxury vintage interior, gold accents, drop caps, ornamental dividers). Click it on GitHub and hit **Download** to read it.

### 📂 Source manuscript (Markdown)

| File | Contents |
|------|----------|
| `book/00-front-matter.md` | Cover copy, copyright, dedication, table of contents, **book design spec** (luxury vintage aesthetic, gold accents) |
| `book/01-character-profiles.md` | Full profiles: backstory, goals, flaws, growth for every character |
| `book/02-master-outline.md` | The complete 40-chapter outline across 5 acts, with clues & foreshadowing map |
| `book/03-act1-ch01-08.md` | **Act 1** — Chapters 1–8 (introduction, first encounter, comedy, mystery) |
| `book/04-act2-ch09-20.md` | **Act 2** — Chapters 9–20 (romance, bonding, secrets, festival, rain, confession) |
| `book/05-act3-ch21-28.md` | **Act 3** — Chapters 21–28 (separation, betrayal, sacrifice) |
| `book/06-act4-ch29-36.md` | **Act 4** — Chapters 29–36 (reunion, the major twist, climax) |
| `book/07-act5-ch37-40-epilogue.md` | **Act 5** — Chapters 37–40 + Epilogue (the choice, ending, future glimpse) |
| `book/08-bonus-content.md` | Quotes, life lessons, illustration prompts, trailer script, full social/BookTok marketing, launch strategy, discussion questions, sequel ideas |
| `book/09-author-and-back-cover.md` | Author page + back cover copy |
| `build/` | The PDF build script (`build-pdf.mjs`) + its `package.json` |

**The complete novel is ~64,000 words across 40 chapters + epilogue.**

---

## The Concept (Original)

In the coastal town of **Mireu**, dusk lasts exactly twelve minutes — the locals call it **the Blue Hour**. A salvaged brass **music-box lighthouse** can, during those twelve minutes, connect two people who stand **exactly one year apart in time**. They can trade only **sound** — voices, songs, the noise of their worlds. They cannot see each other. And the box refuses to carry one thing across the gap: **a name.**

**Ha Yeo-reum** lives in the *now*. **Seo Ji-an** lives one year *behind* — walking, day by day, toward the storm-night she already survived. She falls for a voice from her past. He falls for a voice from his future. Neither knows the cruelest truth waiting at the end of the year:

*the boy she has been grieving without a name, and the boy on the other end of the line, are the same person.*

---

## How to Re-build the PDF

The designed PDF is committed at the repo root, so you don't need to build anything to read it. To regenerate it (e.g. after edits), use the included Node build script, which renders the Markdown into the styled PDF via headless Chromium:

```
cd build
npm install
npx playwright install chromium      # one-time browser download
npm run build                        # writes ../The-Blue-Hour-Between-Us.pdf
```

The script (`build/build-pdf.mjs`) handles the luxury interior: 6×9" trim, EB Garamond / Playfair Display typography, navy-on-cream palette, gold accents, drop caps, ornamental dividers, page breaks per chapter, and footer page numbers. Adjust the CSS inside it to retheme.

> Prefer Pandoc? You can also concatenate `book/*.md` in order and run a Markdown→PDF pipeline of your choice; apply the design spec from `book/00-front-matter.md`.

---

*Genre: New Adult / Young Adult Romance · Fantasy-tinged · Slow-burn*
*Audience: 15–35 · Anime fans, K-Drama fans, BookTok readers*
