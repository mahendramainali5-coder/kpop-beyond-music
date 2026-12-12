# K-POP: BEYOND MUSIC
**How South Korea Turned Music into Global Cultural Power**

An interactive digital research exhibition and academic project for **Korean Culture** at **Ulsan College (2026)**.

- **Student:** Mainali Utsab (Student ID: `2530108`)
- **Institution:** Ulsan College
- **Subject:** Korean Culture (2026)
- **Live Exhibition:** https://mahendramainali5-coder.github.io/kpop-beyond-music/

---

## Central Research Question & Thesis

> **Research Question:** *"Is K-pop simply a form of entertainment, or has it become a powerful instrument of South Korea's global cultural influence?"*

> **Thesis Statement:** *"K-pop has become an influential medium of South Korean cultural exchange through its combination of music, digital technology, international fandom and organised entertainment production. However, its global success must also be evaluated alongside commercialisation, artist welfare and cultural pressures."*

---

## Key Features & Chapters

1. **Chapter 01 — Opening & Animated Documentary:** Editorial hero, research framework, and 6-scene interactive documentary with English captions and toggleable Korean subtitles (한국어 자막).
2. **Chapter 02 — K-pop Time Machine:** Era-themed interactive evolution from pre-1992 trot/ballads through Seo Taiji (1992) and 1st–5th generations, with explicit scholarly caveats on informal generational boundaries.
3. **Chapter 03 — Science of K-pop & Production Studio:** Separates established cognitive/musicological evidence from hypotheses (no unverified dopamine myths) + 6-stage interactive Web Audio studio pipeline.
4. **Chapter 04 — Interactive Music Laboratory & Virtual Stage:** Real-time Web Audio 16-step sequencer, playable 13-key synthesizer, drum pads, FFT spectrum visualizer, layer-by-layer builder, and beat-synced virtual lightstick arena using an original 118 BPM educational composition.
5. **Chapter 05 — K-pop in Numbers & Global Map:** Interactive Recharts visualizations and `d3-geo` world map built strictly from verified MCST, IFPI, Korea Foundation, and KOFICE datasets with downloadable CSVs and explicit methodological limitations.
6. **Chapter 06 — K-pop & Korean Culture:** Language learning, K-food/fashion/beauty, dedicated South Korea–Nepal cultural exchange section, Korean vocabulary flip cards, licensed Wikimedia Commons gallery, and blank student survey kit.
7. **Chapter 07 — Behind the Spotlight:** Balanced, respectful analysis of trainee labor, commercialization, appearance norms, privacy, and fandom behavior.
8. **Chapter 08 — Research & Debate:** Structured 3 supporting + 3 counterargument synthesis, explicit research limitations, and balanced conclusion.
9. **Chapter 09 — Cultural Knowledge Quiz:** 10 evidence-based questions with immediate explanations and chapter links (no personal data collected).
10. **Chapter 10 — Academic Research Library & Music Archive:** Searchable/filterable APA 7 bibliography (verified DOIs & primary URLs), searchable 19-track archive, and print-ready academic essay (`/report.html`).
11. **Persistent Spotify-Style Music Player & Presentation Mode:** Rotating CD strictly synced to YouTube IFrame API play state, real scrub bar, Spotify outbound links, and keyboard-controlled 10-slide Presentation Mode (`/#/present`) with embedded live Music Lab demo and QR code.

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deploy
├── deliverables/                  # Essay (MD/HTML/PDF), A4 covers, QR SVG/PNG, slides, offline deck, script, Q&A, QA report
├── public/
│   ├── assets/images/             # 12 verified CC/PD Wikimedia Commons photographs + CREDITS.md
│   ├── data/                      # Verified JSON & downloadable CSV datasets + world-110m.json
│   └── report.html                # Web-accessible print-ready academic essay
├── research/                      # source-manifest.md and APA 7 bibliography.md
├── scripts/                       # QR generation & verification scripts
└── src/                           # React components, pages, Web Audio engine, styles
```

---

## Local Development & Build

```bash
npm install
npm run dev       # Start Vite dev server
npm run build     # Build production dist/ for GitHub Pages
npm run preview   # Preview production build locally
```

---

## Attribution & Academic Integrity

- **Music & Video:** Streamed strictly via the authorized YouTube IFrame Player API with outbound Spotify search links. Zero copyrighted audio or video files are hosted in this repository.
- **Photography:** All photographs in `public/assets/images/` carry Creative Commons or Public Domain licenses documented in `public/assets/CREDITS.md`.
- **Data & Citations:** Every figure and DOI is tracked in `research/source-manifest.md`. No statistics, references, or survey results were fabricated.
