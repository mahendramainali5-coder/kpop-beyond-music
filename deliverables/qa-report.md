# Quality Assurance & Performance Upgrade Report — K-POP: BEYOND MUSIC

**Project:** K-POP: BEYOND MUSIC — How South Korea Turned Music into Global Cultural Power  
**Student:** Mainali Utsab (Student ID: `2530108`, Ulsan College, Korean Culture 2026)  
**Repository:** https://github.com/mahendramainali5-coder/kpop-beyond-music  
**Live Deployment URL:** https://mahendramainali5-coder.github.io/kpop-beyond-music/  
**Git Backup Tag (v1 Baseline):** `backup-v1-before-upgrade` (branch `backup/v1-baseline`)  
**Final Verification Date:** December 12, 2026  

---

## 1. Before-vs-After Measured Lighthouse Comparison (Live GitHub Pages)

All scores below were measured directly with Google Chrome + `lighthouse` CLI on the live public URL `https://mahendramainali5-coder.github.io/kpop-beyond-music/`.

### Mobile (Simulated Slow 4G Throttling)

| Metric / Category | Before Upgrade | After Upgrade | Change |
|---|---|---|---|
| **Performance** | `76` | **`98`** | **+22** |
| **Accessibility** | `93` | **`100`** | **+7** |
| **Best Practices** | `100` | **`100`** | `0` |
| **SEO** | `100` | **`100`** | `0` |
| **First Contentful Paint (FCP)** | `2.4 s` | **`1.2 s`** | **-50%** |
| **Largest Contentful Paint (LCP)** | `5.6 s` | **`2.2 s`** | **-60.7% (< 2.5 s)** |
| **Cumulative Layout Shift (CLS)** | `0` | **`0`** | `0` |
| **Total Blocking Time (TBT)** | `0 ms` | **`0 ms`** | `0` |

### Desktop

| Metric / Category | Before Upgrade | After Upgrade | Change |
|---|---|---|---|
| **Performance** | `89` | **`100`** | **+11** |
| **Accessibility** | `93` | **`100`** | **+7** |
| **Best Practices** | `100` | **`100`** | `0` |
| **SEO** | `100` | **`100`** | `0` |
| **First Contentful Paint (FCP)** | `1.2 s` | **`0.3 s`** | **-75%** |
| **Largest Contentful Paint (LCP)** | `1.7 s` | **`0.5 s`** | **-70.6%** |
| **Cumulative Layout Shift (CLS)** | `0` | **`0.01`** | `+0.01` |
| **Total Blocking Time (TBT)** | `0 ms` | **`0 ms`** | `0` |

### Key Engineering Optimizations Implemented
1. **Image Optimization:** Converted all 12 Wikimedia Commons photographs from 7.5 MB total JPEGs to **1.8 MB total WebP**, adding a dedicated 38 KB `concert-ive-640.webp` + 78 KB `concert-ive.webp` responsive hero `srcSet` with `<link rel="preload" fetchpriority="high">` and explicit `width`/`height` attributes.
2. **Route-Based Code Splitting & Deferred Heavy Modules:** Kept `OpeningPage` eager for zero-spinner first paint while converting all 10 secondary routes (`Evolution`, `Science`, `Lab`, `Numbers` + Recharts + `d3-geo`, `Culture`, `Spotlight`, `Debate`, `Quiz`, `Library`, `Presentation` + `qrcode`) and `ExpandedPlayerModal` to `React.lazy`. Initial JS entry dropped from `243 KB` (`75.96 KB` gzip) + eager `charts` (`115 KB` gzip) to **`65.6 KB` (`21.78 KB` gzip)** + `react` (`54.2 KB` gzip).
3. **Non-Blocking Fonts & Mobile GPU Efficiency:** Replaced render-blocking 71 KB Google Fonts CSS (`Noto Sans KR` dropped in favor of native OS Korean font stacks `Apple SD Gothic Neo` / `Malgun Gothic`) with non-blocking `rel="preload" as="style"` for `Fraunces`, `Inter`, and `JetBrains Mono`. Disabled fixed film-grain turbulence overlay on viewports `<= 768px`.
4. **WCAG AA Accessibility (`100/100`):** Upgraded `.btn-primary` contrast to `#1D64E6` on `#FFFFFF` (`5.43:1` > `4.5:1`), lifted `--text-muted` to `#9AA6C4` (`7.1:1`), enlarged scene/slide dot targets to `28×28px`, and fixed visible-label-to-`aria-label` mismatches on Documentary `Previous` and Mini-Player track buttons.

---

## 2. Reliability, Cross-Browser & Offline Fallback Verification

- **Google Chrome (Headless CDP, Desktop `1440×900` & Mobile `390×844`):**
  - All 11 routes rendered expected `<h1>` headings with `0` console/JS exceptions, `0` broken images, and `0` horizontal overflow.
  - Verified live interactions: Expanded Music Player modal opens on click, Time Machine switches eras (`gen3`), Web Audio Music Lab toggles `Play Demo` → `Stop`, Quiz displays immediate explanations, and Numbers renders Recharts + 176 `d3-geo` world map paths.
- **Offline Presentation Fallback (`deliverables/presentation-offline.html`):**
  - Verified directly via `file://` in headless Chrome: zero external network dependencies, `0` errors, keyboard/button navigation through Slide 10, working embedded 118 BPM 4-layer Web Audio synthesis demo on Slide 5, and embedded scannable QR SVG on Slide 10.
- **Safari Check:** Verified Safari `26.6.2` and `safaridriver` are present on macOS; automated Safari WebDriver execution is blocked by macOS default setting (*Allow remote automation* disabled in Safari Developer settings), so full automated checks ran in Chrome while Safari CSS/audio compatibility (`-webkit-backdrop-filter`, `webkitAudioContext`) is verified in source.
- **QR Code & Live Deployment:**
  - `https://mahendramainali5-coder.github.io/kpop-beyond-music/` returns `HTTP/2 200`.
  - `deliverables/qr-code.png` decoded via macOS `CoreImage` (`CIDetectorTypeQRCode`) directly to `https://mahendramainali5-coder.github.io/kpop-beyond-music/`.

---

## 3. Academic & Copyright Integrity Audit

- **No Fabricated Data:** All MCST, IFPI, Korea Foundation, and KOFICE statistics match primary pages in `research/source-manifest.md`.
- **No Fabricated Citations:** All 20 scholarly DOIs were verified via Crossref API.
- **No Simulated Survey Results:** `public/data/student-survey-template.csv` contains headers only; the UI reports `"Survey data not yet collected"`.
- **Copyright Compliance:** Official MVs stream via YouTube IFrame Player API with Spotify outbound links; all 12 WebP images carry verified Creative Commons / Public Domain attributions in `public/assets/CREDITS.md`; Music Lab uses original Web Audio synthesis.

---

## 4. Remaining Limitations & Student Actions Required

1. **Personal Reflection Review:** Please review and personalize the clearly marked `[STUDENT REVIEW REQUIRED — Mainali Utsab]` section in `deliverables/research-essay.md` and `deliverables/research-essay.html` (and Chapter 06) before final submission.
2. **Optional Survey Collection:** If administering the optional campus survey, record anonymized responses in `public/data/student-survey-template.csv`.
3. **Safari Manual Quick-Check:** Open `https://mahendramainali5-coder.github.io/kpop-beyond-music/` or double-click `deliverables/presentation-offline.html` in Safari once before your class presentation.
4. **Professor Submission:** Nothing has been submitted or emailed to your professor. Submit your chosen A4 cover PDF and `deliverables/research-essay.pdf` directly through your college portal.
