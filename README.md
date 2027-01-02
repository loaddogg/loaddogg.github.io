# KORIBON STUDIO (코리본 스튜디오) — Official Book Catalog

The official book catalog homepage for **KORIBON STUDIO** (코리본 스튜디오) by **S. C. Shin**,
published with GitHub Pages at **https://loaddogg.github.io/**.

> 2026-12-27 리브랜딩: `Color the World Studio` → **`KORIBON STUDIO` (코리본 스튜디오)**. 로고·헤더·메타·OG·3개 언어(EN/한국어/ES)·푸터를 새 브랜드로 교체했고, 정지된 인스타그램(`@colortheworld.kr`) 링크는 제거하고 TikTok(`@sungchul.shin2`)을 연결했습니다. 스토어 URL(`colortheworld.gumroad.com`)과 Amazon 저자 URL(`amazon.com/author/colortheworldstudio`)은 실제 라이브 주소이므로 그대로 유지합니다.

A single static page — HTML, CSS and a little JavaScript, no build step — with:

- **Hero** — official KORIBON emblem (gold book-K with vermilion ribbon), studio name, tagline and quick links.
- **The Korean Master Series** — grouped into **Part 1 · Season 1 (Level 1 · 6-Book Set)** (Books 1–5 plus the *Travel & Food* Special Edition) and **Part 2 · Season 2 (Level 2 · 6-Book Set)** (*Real Korean Conversation & Nuance*, *Link & Flow Korean*, *Read Longer Korean Stories*, *Catch Fast Korean*, *Write Natural Korean* — the regular finale — plus the Special Edition *Beyond the Subtitles: K-Drama Korean*). Each group opens with a **6-book bundle card** (Part 1 $34.90 · SAVE 35% · 1,056 pages · 760 tracks / Part 2 $39.90 · SAVE 33% · 1,126 pages · 830 tracks · 32 ink illustrations) and its own bundle cover image. Every book card shows edition colour, price, live/coming-soon status and its **Free Audio Hub** link.
- **Korean Folktales & Legends** (new series, 2026-12-30) — a three-volume illustrated reader series placed right below The Korean Master Series. **Vol. 1 · *Korean Folktales for Beginners*** (224 pages · 6 × 9 in · 25 stories · 100 original ink illustrations · Level 1) is shown with its cover, a **Live** badge and two offers: **$9.99 PDF on Gumroad** (`colortheworld.gumroad.com/l/korean-folktales-for-beginners`, buy button in EN/한국어/ES), a **Free 11-page sample PDF** on Gumroad at $0+ pay-what-you-want (`colortheworld.gumroad.com/l/free-korean-folktales-sample`, **Free Sample (PDF) / 무료 맛보기 (PDF) / Muestra gratis (PDF)** button), and the planned **$13.99 Amazon KDP paperback — Coming Soon**. **Vol. 2 · *Korean Folk Legends & Spirits*** (224 pages · 6 × 9 in · 25 stories · 100 original ink illustrations · Level 2, CEFR A2–B1, published 2026-12-31) has its real cover (`assets/covers/cover-folktales-vol2.jpg`), a **Live** badge, **$9.99 PDF on Gumroad** (`colortheworld.gumroad.com/l/korean-folk-legends-and-spirits`, `Buy PDF · $9.99 ↗` button in EN/한국어/ES) and the planned **$13.99 Amazon KDP paperback — Coming Soon**. **Vol. 3 · *Hidden Tales of Old Korea*** (224 pages · 6 × 9 in · 25 yadam · 100 original ink illustrations · Level 3, CEFR B1–B2, published 2027-01-02) has its real cover (`assets/covers/cover-folktales-vol3.jpg`), a **Live** badge, **$9.99 PDF on Gumroad** (`colortheworld.gumroad.com/l/hidden-tales-of-old-korea`, `Buy PDF · $9.99 ↗` button in EN/한국어/ES) and the planned **$13.99 Amazon KDP paperback — Coming Soon**. All three covers use the v2 series look (Hanji Dawn / Ink & Vermilion, vermilion `#B8322E` swatch) with `?v=v2` cache-busting. A panel below the cards lists the 25 story titles of Vol. 1 (titles only — no story text). **Complete 3-Volume Bundle** (added 2027-01-02) sits directly below the three cards as a full-width series bundle card (`assets/covers/cover-folktales-bundle.jpg`, 640×360): badge **Complete Trilogy Bundle**, **$24.90** with strikethrough **$29.97** and **SAVE 17%**, 672 pages · 75 stories · 300 ink illustrations · 450 key words, and a **Get 3-Vol Bundle · $24.90 ↗** button to `colortheworld.gumroad.com/l/korean-folktales-complete-bundle` (single Gumroad product with the three 224-page PDFs attached, EN/한국어/ES). A fourth **Korean Folktales** catalog card (`assets/covers/cover-folktales-bundle-tall.jpg`) lists the bundle (catalog 32 → 33, Korean Folktales filter 3 → 4, Gumroad titles 31 → 32).
- **Live on Amazon KDP** — the six paperbacks now on Amazon (`amazon.com/dp/{ASIN}`), each paired
  with its printable PDF edition on Gumroad (four coloring & puzzle books plus *Read Hangul in 14 Days* and *Speak & Build Korean in 21 Days*).
- **Complete Catalog** — all 33 titles with category filter tabs
  (All · Korean Master Series · Korean Folktales · Coloring Books · Puzzle Books · K-Culture Workbooks).
- **Free Audio Hubs** — the thirteen companion hubs hosted at
  `https://loaddogg.github.io/hangul-master-14days/` (`/`, `/book2/`, `/write/`, `/listen/`,
  `/read/`, `/book3/`, `/level2-talk/`, `/level2-grammar/`, `/level2-read/`, `/level2-listen/`, `/level2-write/`, `/level2-dialogues/` and `/folktales-vol1/` — *Korean Folktales for Beginners*, 25 stories × Track A natural / Track B slow = 50 tracks, added 2027-01-02; 1,640 tracks in total).
- **About the Author & Studio** — short bio and studio links
  (Amazon Author Central, Gumroad, TikTok, Pinterest, email).
- **Language toggle** — EN / 한국어 / ES for the navigation, hero, section headings and key UI copy.
  English is the default and is what the static HTML contains; the other two languages live in the
  `I18N` dictionary in `assets/js/main.js`, keyed by the `data-i18n` attributes in `index.html`.

## Structure

```
index.html              the page
assets/css/style.css    styles (Deep Navy #101E38 · Champagne Gold #E8B954 · Warm Ivory #FFFBF2 · KORIBON Vermilion #B8322E accents)
assets/js/main.js       language toggle, catalog filter, mobile nav, scroll reveal
assets/covers/*.jpg     35 cover thumbnails (back covers, Level 2 Special Edition, Korean Folktales & Legends Volumes 1–3 and the 3-volume bundle; the bundle cards are 640×360), JPEG q82
assets/logo.png         512px KORIBON emblem (rounded-square navy tile, transparent corners)
assets/logo-192.png     192px KORIBON emblem (header, connect card, footer)
assets/favicon.png · favicon.ico · apple-touch-icon.png   KORIBON emblem icons
assets/og-image.png     1200×630 Open Graph / Twitter card (KORIBON STUDIO — Books by S. C. Shin)
```

Logo assets are derived from `downloads/studio-logo/KORIBON-OFFICIAL-LOGO.png` (read-only; the master and
`OFFICIAL-LOGO.png` are never overwritten) by the local `tools/build_brand_assets.py` script
(local-only, gitignored — run `python3 tools/build_brand_assets.py` from this folder to rebuild).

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
| Korean Folktales & Legends — Vol. 1 *Korean Folktales for Beginners* | 1 | **Gumroad live — $9.99 PDF** (224 pages · 6 × 9 in · 25 stories · 100 ink illustrations, published 2026-12-30) · **Free 11-page sample PDF ($0+)** at `colortheworld.gumroad.com/l/free-korean-folktales-sample` · **Free audio hub live** — 50 tracks (25 stories × Track A natural / Track B slow) at `https://loaddogg.github.io/hangul-master-14days/folktales-vol1/`; planned $13.99 Amazon KDP paperback, not yet submitted |
| Korean Folktales & Legends — Vol. 2 *Korean Folk Legends & Spirits* | 1 | **Gumroad live — $9.99 PDF** (224 pages · 6 × 9 in · 25 stories · 100 ink illustrations · Level 2, published 2026-12-31) at `colortheworld.gumroad.com/l/korean-folk-legends-and-spirits`; planned $13.99 Amazon KDP paperback, not yet submitted |
| Korean Folktales & Legends — Vol. 3 *Hidden Tales of Old Korea* | 1 | **Gumroad live — $9.99 PDF** (224 pages · 6 × 9 in · 25 yadam · 100 ink illustrations · Level 3 CEFR B1–B2, published 2027-01-02) at `colortheworld.gumroad.com/l/hidden-tales-of-old-korea`; planned $13.99 Amazon KDP paperback, not yet submitted |
| Korean Folktales & Legends — **Complete 3-Volume Bundle** (Vol. 1–3) | 1 | **Gumroad live — $24.90** (was $29.97 · save $5.07 · 672 pages · 75 stories · 300 ink illustrations · 3 PDFs, published 2027-01-02) at `colortheworld.gumroad.com/l/korean-folktales-complete-bundle` (product `phkakm`, 3 files · PDF · 67.5 MB) |

## Future Categories & Roadmap Expansion

When new tracks launch, add a dedicated catalog filter tab and section (with EN / 한국어 / ES translations) on `loaddogg.github.io`:

- **Korean Folktales & Legends** — started 2026-12-30: Vol. 1 (*Korean Folktales for Beginners*), Vol. 2 (*Korean Folk Legends & Spirits*) and Vol. 3 (*Hidden Tales of Old Korea*) are all live on Gumroad as $9.99 PDFs (trilogy complete, 2027-01-02). The **Complete 3-Volume Bundle** ($24.90, save $5.07) is live on Gumroad alongside the three volumes.   When a volume's Amazon KDP paperback goes live, switch its `Coming Soon` badge to `LIVE`, add the Amazon link and increment the hero KDP count across EN / 한국어 / ES.
- **TOPIK Preparation Series** — separate independent exam-prep line
- **Sticker & Play Kits / Goods** — printable activity kits (e.g., Hangul Folk-Art Sticker & Play Book)
- **Apps & Games** — web/mobile Hangul learning games and apps for global beginners (ages 3–5+)

Each book that goes `Live` on Amazon KDP switches its card badge from `COMING SOON` to `LIVE` with `https://www.amazon.com/dp/<ASIN>` and increments the hero KDP count across EN / 한국어 / ES.

## Links

- Gumroad store — https://colortheworld.gumroad.com
- Amazon Author Central — https://www.amazon.com/author/colortheworldstudio
- TikTok — https://www.tiktok.com/@sungchul.shin2
- Pinterest — https://kr.pinterest.com/loaddogg/
- Free Audio Hubs — https://loaddogg.github.io/hangul-master-14days/

© 2026 KORIBON STUDIO · S. C. Shin
