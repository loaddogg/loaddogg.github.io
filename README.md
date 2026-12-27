# Color the World Studio — Official Book Catalog

The official book catalog homepage for **Color the World Studio** by **S. C. Shin**,
published with GitHub Pages at **https://loaddogg.github.io/**.

A single static page — HTML, CSS and a little JavaScript, no build step — with:

- **Hero** — official crest, studio name, tagline and quick links.
- **The Korean Master Series** — grouped into **Part 1 · Season 1 (Level 1 · 6-Book Set)** (Books 1–5 plus the *Travel & Food* Special Edition) and **Part 2 · Season 2 (Level 2 · 6-Book Set)** (*Real Korean Conversation & Nuance*, *Link & Flow Korean*, *Read Longer Korean Stories*, *Catch Fast Korean*, *Write Natural Korean* — the regular finale — plus the Special Edition *Beyond the Subtitles: K-Drama Korean*). Each group opens with a **6-book bundle card** (Part 1 $34.90 · SAVE 35% · 1,056 pages · 760 tracks / Part 2 $39.90 · SAVE 33% · 1,126 pages · 830 tracks · 32 ink illustrations) and its own bundle cover image. Every book card shows edition colour, price, live/coming-soon status and its **Free Audio Hub** link.
- **Live on Amazon KDP** — the six paperbacks now on Amazon (`amazon.com/dp/{ASIN}`), each paired
  with its printable PDF edition on Gumroad (four coloring & puzzle books plus *Read Hangul in 14 Days* and *Speak & Build Korean in 21 Days*).
- **Complete Catalog** — all 29 titles with category filter tabs
  (All · Korean Master Series · Coloring Books · Puzzle Books · K-Culture Workbooks).
- **Free Audio Hubs** — the twelve companion hubs hosted at
  `https://loaddogg.github.io/hangul-master-14days/` (`/`, `/book2/`, `/write/`, `/listen/`,
  `/read/`, `/book3/`, `/level2-talk/`, `/level2-grammar/`, `/level2-read/`, `/level2-listen/`, `/level2-write/`, `/level2-dialogues/`).
- **About the Author & Studio** — short bio and studio links
  (Amazon Author Central, Gumroad, Instagram, Pinterest, email).
- **Language toggle** — EN / 한국어 / ES for the navigation, hero, section headings and key UI copy.
  English is the default and is what the static HTML contains; the other two languages live in the
  `I18N` dictionary in `assets/js/main.js`, keyed by the `data-i18n` attributes in `index.html`.

## Structure

```
index.html              the page
assets/css/style.css    styles (Deep Navy #101E38 · Champagne Gold #E8B954 · Warm Ivory #FFFBF2)
assets/js/main.js       language toggle, catalog filter, mobile nav, scroll reveal
assets/covers/*.jpg     28 cover thumbnails (back covers, Level 2 Special Edition; the two bundle cards are 640×360), JPEG q82
assets/logo*.png        official crest (cropped from the studio logo), favicon, touch icon
```

## Local preview

```
python3 -m http.server 8000
# http://localhost:8000/
```

## Editing

- **Prices, links, new books** — edit the card markup in `index.html`. Store links point to
  `https://colortheworld.gumroad.com/l/<permalink>` and Amazon links to
  `https://www.amazon.com/dp/<ASIN>`.
- **Translations** — add or edit keys under `ko` / `es` in `assets/js/main.js`.
  Any `data-i18n` key without a translation falls back to the English text in the HTML.
- **New cover** — export at 480 px wide (JPEG, quality ~82) into `assets/covers/` and reference it
  with its natural width and height.

## Catalog at a glance

| Series | Titles | Where to buy |
|---|---|---|
| The Korean Master Series — Part 1 · Level 1 (Books 1–5 + *Travel & Food* Special Edition) | 6 | Gumroad live ($8.90 each) · **Part 1 Complete Bundle $34.90** (SAVE 35%) · Amazon KDP live for Books 1–2 ($13.99 each) · Books 3–6 coming soon |
| The Korean Master Series — Part 2 · Level 2 (Books 1–5 + *Beyond the Subtitles: K-Drama Korean* Special Edition) | 6 | Gumroad live ($9.90 each) · **Part 2 Complete Bundle $39.90** (SAVE 33%) · Amazon KDP coming soon |
| World Landmarks Coloring Books (Vol. 1–5 + Vol. 1–3 Bundle) | 6 | Gumroad (Vol. 1–4 + Bundle live; Vol. 5 coming soon); Amazon KDP (Vol. 1 & 2 live) |
| Cozy Paws Coloring Book | 1 | Amazon KDP live · Gumroad PDF live |
| Brain Boost Puzzle Book | 1 | Amazon KDP live · Gumroad PDF live |
| The Golfer's Complete Large-Print Puzzle Book | 1 | Gumroad live · Amazon KDP coming soon |
| K-Culture Activity & Korean Tracing Series (Vol. 1–6) | 6 | Gumroad live · Amazon KDP coming soon |

## Future Categories & Roadmap Expansion

When new tracks launch, add a dedicated catalog filter tab and section (with EN / 한국어 / ES translations) on `loaddogg.github.io`:

- **Korean Folk-Tale & Story Series** — illustrated/graded Korean stories for global learners (after Level 1 & Level 2)
- **TOPIK Preparation Series** — separate independent exam-prep line
- **Sticker & Play Kits / Goods** — printable activity kits (e.g., Hangul Folk-Art Sticker & Play Book)
- **Apps & Games** — web/mobile Hangul learning games and apps for global beginners (ages 3–5+)

Each book that goes `Live` on Amazon KDP switches its card badge from `COMING SOON` to `LIVE` with `https://www.amazon.com/dp/<ASIN>` and increments the hero KDP count across EN / 한국어 / ES.

## Links

- Gumroad store — https://colortheworld.gumroad.com
- Amazon Author Central — https://www.amazon.com/author/colortheworldstudio
- Instagram — https://www.instagram.com/colortheworld.kr/
- Pinterest — https://kr.pinterest.com/loaddogg/
- Free Audio Hubs — https://loaddogg.github.io/hangul-master-14days/

© 2026 Color the World Studio · S. C. Shin
