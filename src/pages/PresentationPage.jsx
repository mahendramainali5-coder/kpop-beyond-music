import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import QRCode from 'qrcode';
import {
  ChevronLeft,
  ChevronRight,
  Maximize,
  X,
  FileText,
} from 'lucide-react';
import MusicLabCore from '../components/MusicLabCore';
import { synthEngine } from '../audio/synthEngine';

const DEPLOY_URL = 'https://mahendramainali5-coder.github.io/kpop-beyond-music/';

const SLIDES = [
  {
    id: 1,
    eyebrow: 'Slide 01 · Opening Question',
    title: 'K-POP: BEYOND MUSIC',
    subtitle: 'How South Korea Turned Music into Global Cultural Power',
    bullets: [
      'Student: Mainali Utsab (ID: 2530108) · Ulsan College · Korean Culture (2026)',
      'Central Question: “Is K-pop simply a form of entertainment, or has it become a powerful instrument of South Korea’s global cultural influence?”',
    ],
    note: 'Introduce yourself clearly, state your topic, and pose the central research question to the professor and class.',
  },
  {
    id: 2,
    eyebrow: 'Slide 02 · Central Thesis',
    title: 'Cultural Exchange Alongside Structural Tensions',
    subtitle: 'Thesis Statement & Analytical Framework',
    bullets: [
      '“K-pop has become an influential medium of South Korean cultural exchange through its combination of music, digital technology, international fandom and organised entertainment production.”',
      '“However, its global success must also be evaluated alongside commercialisation, artist welfare and cultural pressures.”',
      'Evidence drawn from MCST, IFPI, Korea Foundation, KOFICE (2026), and peer-reviewed scholarship.',
    ],
    note: 'Emphasize that this is a balanced academic investigation—neither blind praise nor dismissal.',
  },
  {
    id: 3,
    eyebrow: 'Slide 03 · Historical Evolution',
    title: 'From 1992 Broadcast Rupture to 5th-Gen Hybridity',
    subtitle: 'Generational boundaries are informal and vary by source',
    bullets: [
      'Pre-1992: Trot, shinminyo, ballads, and broadcast-centered pop.',
      '1992: Seo Taiji and Boys ("Nan Arayo") introduces hip-hop rhythm and youth autonomy.',
      '1st–2nd Gen (1996–2012): Trainee idol system (H.O.T., BoA) → YouTube & Hallyu 2.0 (SNSD, PSY).',
      '3rd–5th Gen (2013–2026): Global fandom networks (BTS, BLACKPINK), short-form performance (NewJeans, ILLIT).',
    ],
    note: 'Remind listeners that generation labels are helpful landmarks, not strict historical laws.',
  },
  {
    id: 4,
    eyebrow: 'Slide 04 · Science of Music Production',
    title: 'Why Pop Arrangements Travel Across Languages',
    subtitle: 'Distinguishing Established Evidence from Interpretation',
    bullets: [
      'Established Evidence: Predictable rhythmic pulses drive sensorimotor synchronization (Repp & Su, 2013); fast tempo + singable contour + distinctive leaps increase melodic recall ("earworms", Jakubowski et al., 2017).',
      'Established Evidence (General): Synchronous physical movement strengthens group cooperation (Wiltermuth & Heath, 2009).',
      'Interpretation: Multilingual hooks and short-form video choreography accelerate cross-border platform circulation without requiring Korean fluency.',
    ],
    note: 'Highlight our epistemic discipline: no unsupported claims about dopamine or brain chemistry.',
  },
  {
    id: 5,
    eyebrow: 'Slide 05 · Live Interactive Demonstration',
    title: 'Web Audio Music Laboratory (Original 118 BPM Arrangement)',
    subtitle: 'Click "Play Demo" and test the Layer Builder live',
    isLab: true,
    note: 'LIVE DEMO (~45 sec): Click Layer 1 (Kick) → Layer 2 (+Snare/Hat) → Layer 3 (+Bass) → Layer 4 (+Melodic Hook) so the professor hears how layers combine.',
  },
  {
    id: 6,
    eyebrow: 'Slide 06 · Verified Statistical Evidence',
    title: 'Economic Scale & Global Audience Data',
    subtitle: 'With Explicit Methodological Boundaries',
    bullets: [
      'MCST (2024): Total Korean music industry sales reached 13.30T KRW; exports rose from $679.6M (2020) to $1,801.4M (2024)—#2 behind Video Games ($8.50B).',
      'IFPI (2023–2025): South Korea ranked #7 globally inside a $31.7B recorded music market (69.6% streaming).',
      'Korea Foundation (2023): 225M Hallyu fan memberships across 119 countries (1,748 clubs; ~68% K-pop).',
      'Caveat: MCST covers the entire Korean music sector, not K-pop alone.',
    ],
    note: 'Point out that video games remain Korea’s #1 cultural export—showing balanced, honest data interpretation.',
  },
  {
    id: 7,
    eyebrow: 'Slide 07 · Cultural Exchange & Nepal–Korea Ties',
    title: 'Language, Everyday Culture & Bilateral Connections',
    subtitle: '2026 MCST/KOFICE Overseas Survey (n = 27,400 across 30 countries)',
    bullets: [
      'K-pop ranked #1 first association with South Korea for the 9th straight year (17.5%).',
      'Korean language learning logged the highest monthly engagement (23.8 hours/month; US$29.3 spend).',
      'Food (55.1% popularity), beauty (52.6%), and dramas (51.3%) form a linked cultural ecosystem.',
      'South Korea & Nepal: Youth cultural interest intersects with structured EPS-TOPIK Korean language learning and university study at institutions like Ulsan College.',
    ],
    note: 'Connect briefly to your own experience as a student from Nepal studying in Ulsan.',
  },
  {
    id: 8,
    eyebrow: 'Slide 08 · Critical Analysis',
    title: 'Behind the Spotlight: Labor, Standards & Fandom',
    subtitle: 'Evaluating Success Alongside Human & Cultural Costs',
    bullets: [
      'Idol Training & Labor: Multi-year trainee debt/hours and contract asymmetries (Kang, 2014; Kim, 2020).',
      'Commercialization: Multi-version physical albums and photocard packaging drive waste and consumer pressure.',
      'Mental Health & Appearance Norms: Intense beauty policing and online harassment (Elfving-Hwang, 2018).',
      'Pushback Data: 37.5% of 2026 KOFICE respondents agreed with negative Hallyu perceptions (+6.8 pp since 2021).',
    ],
    note: 'Keep the tone analytical and respectful—focus on structural systems rather than gossip.',
  },
  {
    id: 9,
    eyebrow: 'Slide 09 · Counterarguments, Limitations & Conclusion',
    title: 'Beyond Entertainment—With Clear Boundaries',
    subtitle: 'Answering the Central Research Question',
    bullets: [
      'Counterarguments: Commercialization, precarious labor, and difficulty proving diplomatic soft power.',
      'Limitations: KOFICE samples only existing Hallyu consumers; tourism recovery (18.94M in 2025; 20M+ Nov 2026) reflects COVID reopening too—correlation ≠ causation.',
      'Conclusion: K-pop is a real engine of cultural exchange and economic influence, yet lasting soft power requires stronger artist welfare and sustainable practices.',
    ],
    note: 'Directly answer the opening question before advancing to the final QR slide.',
  },
  {
    id: 10,
    eyebrow: 'Slide 10 · Digital Exhibition & References',
    title: 'Explore the Full Interactive Research Exhibition',
    subtitle: 'Scan QR Code or Visit GitHub Pages Repository',
    isQr: true,
    note: 'Invite the professor to scan the QR code on their phone to test the Music Lab, Charts, and APA 7 Research Library.',
  },
];

export default function PresentationPage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.add('is-presenting');
    return () => {
      document.body.classList.remove('is-presenting');
      if (synthEngine.isPlaying) synthEngine.stop();
    };
  }, []);

  useEffect(() => {
    QRCode.toDataURL(DEPLOY_URL, {
      width: 260,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: { dark: '#080B14', light: '#FFFFFF' },
    })
      .then(setQrDataUrl)
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        if (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT') return;
        e.preventDefault();
        setSlideIdx((i) => Math.min(SLIDES.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setSlideIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'n' || e.key === 'N') {
        setShowNotes((n) => !n);
      } else if (e.key === 'f' || e.key === 'F') {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.().catch(() => {});
        } else {
          document.exitFullscreen?.().catch(() => {});
        }
      } else if (e.key === 'Escape' && !document.fullscreenElement) {
        navigate('/');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);

  const slide = SLIDES[slideIdx];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'radial-gradient(circle at 20% 20%, rgba(67,140,255,0.16), #080B14 68%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(16px, 3vw, 34px)',
      }}
    >
      {/* Top Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <span className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--text-silver)' }}>
          K-POP: BEYOND MUSIC · PRESENTATION DECK ({slideIdx + 1} / {SLIDES.length})
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowNotes((n) => !n)}
          >
            <FileText size={14} /> Notes (N)
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen?.().catch(() => {});
              } else {
                document.exitFullscreen?.().catch(() => {});
              }
            }}
          >
            <Maximize size={14} /> Fullscreen (F)
          </button>
          <Link to="/" className="btn btn-secondary btn-sm">
            <X size={14} /> Exit
          </Link>
        </div>
      </div>

      {/* Slide Body */}
      <main
        className="container"
        style={{ maxWidth: 1040, margin: 'auto', width: '100%', padding: '24px 0' }}
      >
        <span className="badge badge-blue" style={{ marginBottom: 14 }}>
          {slide.eyebrow}
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 4.5vw, 3.6rem)', marginBottom: 10 }}>{slide.title}</h1>
        <p style={{ fontSize: 'clamp(1.05rem, 1.8vw, 1.35rem)', color: '#93c5fd', marginBottom: 24 }}>
          {slide.subtitle}
        </p>

        {slide.bullets && (
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'grid',
              gap: 14,
              fontSize: 'clamp(1rem, 1.5vw, 1.2rem)',
              color: 'var(--text-white)',
            }}
          >
            {slide.bullets.map((b) => (
              <li
                key={b}
                className="panel"
                style={{ padding: '14px 20px', background: 'rgba(15, 20, 36, 0.85)' }}
              >
                {b}
              </li>
            ))}
          </ul>
        )}

        {slide.isLab && (
          <div className="panel" style={{ background: 'rgba(15, 20, 36, 0.9)' }}>
            <MusicLabCore compact={true} />
          </div>
        )}

        {slide.isQr && (
          <div className="panel" style={{ display: 'flex', alignItems: 'center', gap: 28, flexWrap: 'wrap' }}>
            {qrDataUrl && (
              <div style={{ background: '#fff', padding: 14, borderRadius: 14, flexShrink: 0 }}>
                <img
                  src={qrDataUrl}
                  alt="QR code linking to K-POP: BEYOND MUSIC GitHub Pages exhibition"
                  style={{ width: 200, height: 200 }}
                />
              </div>
            )}
            <div style={{ flex: 1, minWidth: 240 }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: 8 }}>
                Scan to Explore the Interactive Research Exhibition
              </h2>
              <p className="font-mono" style={{ color: '#93c5fd', wordBreak: 'break-all', marginBottom: 14 }}>
                {DEPLOY_URL}
              </p>
              <p style={{ color: 'var(--text-silver)', margin: 0, fontSize: '0.94rem' }}>
                Key Verified Sources: MCST Content &amp; Tourism Statistics (2026) · MCST &amp;
                KOFICE Overseas Hallyu Survey (2026) · IFPI Global Music Report (2026) · Korea
                Foundation (2024) · Lie (2019) · Jin (2016) · Kang (2014) · Jakubowski et al.
                (2017) · Repp &amp; Su (2013).
              </p>
            </div>
          </div>
        )}

        {showNotes && (
          <div
            style={{
              marginTop: 20,
              padding: '12px 16px',
              borderRadius: 10,
              background: 'rgba(245, 158, 11, 0.1)',
              border: '1px solid rgba(245, 158, 11, 0.4)',
              fontSize: '0.92rem',
              color: '#fde68a',
            }}
          >
            <strong>Speaker Cue:</strong> {slide.note}
          </div>
        )}
      </main>

      {/* Bottom Controls */}
      <footer style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <button
          type="button"
          className="btn btn-secondary"
          disabled={slideIdx === 0}
          onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
        >
          <ChevronLeft size={17} /> Previous
        </button>

        <div style={{ display: 'flex', gap: 4 }}>
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setSlideIdx(i)}
              style={{
                minWidth: 28,
                minHeight: 28,
                padding: '0 3px',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  display: 'block',
                  width: i === slideIdx ? 22 : 8,
                  height: 8,
                  borderRadius: 999,
                  background: i === slideIdx ? 'var(--accent-blue)' : 'rgba(255,255,255,0.28)',
                }}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          className="btn btn-primary"
          disabled={slideIdx === SLIDES.length - 1}
          onClick={() => setSlideIdx((i) => Math.min(SLIDES.length - 1, i + 1))}
        >
          Next <ChevronRight size={17} />
        </button>
      </footer>
    </div>
  );
}
