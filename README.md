# Color the World Studio — Official Book Catalog

The official book catalog homepage for **Color the World Studio** by **S. C. Shin**,
published with GitHub Pages at **https://loaddogg.github.io/**.

A single static page — HTML, CSS and a little JavaScript, no build step — with:

- **Hero** — official crest, studio name, tagline and quick links.
- **The Korean Master Series** — the six Level 1 volumes (Books 1–5 and the *Travel & Food* Special Edition)
  plus Level 2, Books 1–3 (*Real Korean Conversation & Nuance*, *Link & Flow Korean*, *Read Longer Korean Stories*) with a reading-path strip, edition colours,
  prices, live/coming-soon status and each book's **Free Audio Hub** link.
- **Live on Amazon KDP** — the four paperbacks now on Amazon (`amazon.com/dp/{ASIN}`), each paired
  with its printable PDF edition on Gumroad.
- **Complete Catalog** — all 24 titles with category filter tabs
  (All · Korean Master Series · Coloring Books · Puzzle Books · K-Culture Workbooks).
- **Free Audio Hubs** — the nine companion hubs hosted at
  `https://loaddogg.github.io/hangul-master-14days/` (`/`, `/book2/`, `/write/`, `/listen/`,
  `/read/`, `/book3/`, `/level2-talk/`, `/level2-grammar/`, `/level2-read/`).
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
assets/covers/*.jpg     23 cover thumbnails, 480 px wide, JPEG q82 (~1.2 MB total)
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
| The Korean Master Series — Level 1 (Books 1–5 + Special Edition) | 6 | Gumroad (Books 1–5 + Special Edition live); Amazon KDP paperbacks coming soon |
| The Korean Master Series — Level 2, Books 1–2 (*Real Korean Conversation & Nuance*, *Link & Flow Korean*) | 2 | Gumroad live ($9.90) · Amazon KDP coming soon |
| World Landmarks Coloring Books (Vol. 1–5 + Vol. 1–3 Bundle) | 6 | Gumroad (Vol. 1–4 + Bundle live; Vol. 5 coming soon); Amazon KDP (Vol. 1 & 2 live) |
| Cozy Paws Coloring Book | 1 | Amazon KDP live · Gumroad PDF live |
| Brain Boost Puzzle Book | 1 | Amazon KDP live · Gumroad PDF live |
| The Golfer's Complete Large-Print Puzzle Book | 1 | Gumroad live · Amazon KDP coming soon |
| K-Culture Activity & Korean Tracing Series (Vol. 1–6) | 6 | Gumroad live · Amazon KDP coming soon |

## Links

- Gumroad store — https://colortheworld.gumroad.com
- Amazon Author Central — https://www.amazon.com/author/colortheworldstudio
- Instagram — https://www.instagram.com/colortheworld.kr/
- Pinterest — https://kr.pinterest.com/loaddogg/
- Free Audio Hubs — https://loaddogg.github.io/hangul-master-14days/

© 2026 Color the World Studio · S. C. Shin
