# Quality Assurance Report — K-POP: BEYOND MUSIC

**Project:** K-POP: BEYOND MUSIC — How South Korea Turned Music into Global Cultural Power  
**Student:** Mainali Utsab (Student ID: `2530108`, Ulsan College, Korean Culture 2026)  
**Repository:** https://github.com/mahendramainali5-coder/kpop-beyond-music  
**Live Deployment URL:** https://mahendramainali5-coder.github.io/kpop-beyond-music/  
**Audit Date:** December 12, 2026  

---

## 1. Build & Deployment Verification

- **`npm run build`:** Passed cleanly in `1.03s` (Vite `6.4.6`, chunked `react` 54.2 kB gzip, `geo` 8.31 kB gzip, `charts` 115.22 kB gzip, `index` 75.96 kB gzip, CSS 5.13 kB gzip).
- **GitHub Pages Deployment:** Automated workflow `.github/workflows/deploy.yml` deployed to `https://mahendramainali5-coder.github.io/kpop-beyond-music/` and returned `HTTP/2 200`.

## 2. QR Code & Printable Deliverables Verification

- **QR Code Files:** `deliverables/qr-code.svg`, `deliverables/qr-code.png` (1200×1200 px, Error Correction Level `H`, 4-module margin), `public/assets/qr-code.svg`.
- **QR Decode Check:** Verified via macOS `CoreImage` (`CIDetectorTypeQRCode`): `DECODED_COUNT: 1`, decoded value = `https://mahendramainali5-coder.github.io/kpop-beyond-music/`.
- **A4 Covers:** Rendered via headless Google Chrome to exact A4 PDF & full-bleed high-resolution PNG (2382×3369 px) and visually inspected:
  - `deliverables/cover-cinematic.pdf` & `deliverables/cover-cinematic.png`
  - `deliverables/cover-printer-friendly.pdf` & `deliverables/cover-printer-friendly.png`
- **Academic Essay:** `deliverables/research-essay.md`, `deliverables/research-essay.html`, `deliverables/research-essay.pdf`, and web-accessible `public/report.html`.

## 3. Desktop & Mobile Live Browser Verification

Verified live on `https://mahendramainali5-coder.github.io/kpop-beyond-music/` via headless Chrome DevTools Protocol across desktop (`1440×900`) and mobile (`390×844`):

| Route | Desktop Overflow | Mobile Overflow | Broken Images | Console / JS Errors |
|---|---|---|---|---|
| `/#/` (Opening & Documentary) | `false` (`1440/1440`) | `false` (`390/390`) | `0` | `0` |
| `/#/evolution` (Time Machine) | `false` (`1440/1440`) | `false` (`390/390`) | `0` | `0` |
| `/#/science` (Science & Studio) | `false` (`1440/1440`) | `false` (`390/390`) | `0` | `0` |
| `/#/lab` (Music Lab & Virtual Stage) | `false` (`1440/1440`) | `false` (`390/390`) | `0` | `0` |
| `/#/numbers` (Dashboard & World Map) | `false` (`1440/1440`) | `false` (`390/390`) | `0` | `0` |
| `/#/culture` (Culture, Nepal, Vocab, Gallery, Survey) | `false` (`1440/1440`) | `false` (`390/390`) | `0` | `0` |
| `/#/spotlight` (Critical Analysis) | `false` (`1440/1440`) | `false` (`390/390`) | `0` | `0` |
| `/#/debate` (Research & Debate) | `false` (`1440/1440`) | `false` (`390/390`) | `0` | `0` |
| `/#/quiz` (10-Question Quiz) | `false` (`1440/1440`) | `false` (`390/390`) | `0` | `0` |
| `/#/library` (APA 7 Library & Music Archive) | `false` (`1440/1440`) | `false` (`390/390`) | `0` | `0` |
| `/#/present` (10-Slide Presentation Mode) | `false` (`1440/1440`) | `false` (`390/390`) | `0` | `0` |

- **Interactive Checks (Live):**
  - Quiz answering rendered immediate `"Explanation:"` feedback (`true`).
  - Web Audio Music Lab `Play Demo` toggled cleanly to `Stop` (`true`).
  - Recharts rendered 9 chart surfaces and `d3-geo` rendered 176 country SVG paths on `/#/numbers`.

## 4. Measured Lighthouse Audit Scores (Live URL)

Measured via `lighthouse` CLI on `https://mahendramainali5-coder.github.io/kpop-beyond-music/` (default mobile throttling preset):

- **Performance:** `76` (FCP: `2.4 s`, LCP: `5.6 s`, CLS: `0`, Total Blocking Time: `0 ms`)
- **Accessibility:** `93`
- **Best Practices:** `100`
- **SEO:** `100`

*(Note: Performance score of 76 on simulated slow 4G mobile reflects external Google Fonts CSS and the initial JPEG hero photo; zero layout shift `CLS: 0` and zero main-thread blocking `TBT: 0 ms` were measured.)*

## 5. Academic Integrity & Copyright Audit

- **No Fabricated Data:** All MCST, IFPI, Korea Foundation, and KOFICE statistics were verified directly against primary pages and cross-checked in `research/source-manifest.md`.
- **No Fabricated Citations:** All 20 scholarly DOIs were verified through the Crossref REST API (`api.crossref.org`).
- **No Simulated Survey Results:** `public/data/student-survey-template.csv` contains headers only; the UI displays `"Survey data not yet collected"`.
- **Copyright Compliance:** Official MVs stream strictly via YouTube IFrame Player API with outbound Spotify links; all 12 local photographs are Creative Commons / Public Domain from Wikimedia Commons (`public/assets/CREDITS.md`); Music Lab audio uses original Web Audio synthesis.

## 6. Known Limitations & Student Actions Required

1. **Personal Reflection Review:** Please review and personalize the clearly marked `[STUDENT REVIEW REQUIRED — Mainali Utsab]` section in `deliverables/research-essay.md` / `deliverables/research-essay.html` (and Chapter 06) so your personal Ulsan College observations are in your own words.
2. **Optional Survey Collection:** If you decide to collect real responses from classmates using `deliverables/survey-questionnaire.md`, add anonymized rows to `public/data/student-survey-template.csv`.
3. **YouTube Playback & Virtual Stage Sync:** Embedded playback requires internet access (and any regional embed restriction falls back cleanly to YouTube/Spotify links). Virtual Concert lighting syncs honestly to the Music Laboratory's Web Audio clock rather than external YouTube audio.
4. **Final Submission:** Nothing has been submitted or emailed to your professor. Please review the essay, covers, and presentation slides, then submit through your Ulsan College course system yourself.
