import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Presentation, BookOpen, Disc3, Sliders, Film } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import DocumentaryIntro from '../components/DocumentaryIntro';
import Cite from '../components/Cite';
import { usePlayer } from '../context/PlayerContext';

const BASE = import.meta.env.BASE_URL;

export default function OpeningPage() {
  const { playTrackById } = usePlayer();

  return (
    <div className="page-shell" style={{ paddingTop: 'var(--nav-height)' }}>
      {/* Cinematic Museum Hero */}
      <section
        aria-label="Exhibition Hero"
        style={{
          position: 'relative',
          minHeight: 'calc(100vh - var(--nav-height) - 36px)',
          display: 'flex',
          alignItems: 'center',
          padding: '48px 0 64px',
          overflow: 'hidden',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <img
          src={`${BASE}assets/images/concert-ive.webp`}
          srcSet={`${BASE}assets/images/concert-ive-640.webp 640w, ${BASE}assets/images/concert-ive.webp 960w`}
          sizes="100vw"
          width={960}
          height={572}
          fetchPriority="high"
          decoding="async"
          alt="K-pop live concert stage with audience lights in South Korea"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.24,
            filter: 'saturate(0.9) contrast(1.05)',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 25% 30%, rgba(67,140,255,0.22), transparent 55%), linear-gradient(180deg, rgba(8,11,20,0.55) 0%, rgba(8,11,20,0.88) 70%, #080B14 100%)',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 18 }}>
            <span className="badge badge-blue">Chapter 01 · Digital Research Exhibition</span>
            <span className="badge">Ulsan College · Korean Culture (2026)</span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.8rem, 7.2vw, 5.6rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 0.98,
              marginBottom: 18,
              maxWidth: '14ch',
            }}
          >
            K-POP: BEYOND MUSIC
          </h1>

          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.2rem, 2.3vw, 1.7rem)',
              color: 'var(--text-silver)',
              marginBottom: 24,
              maxWidth: '46ch',
            }}
          >
            How South Korea Turned Music into Global Cultural Power
          </p>

          <p style={{ color: 'var(--text-silver)', maxWidth: '64ch', marginBottom: 28 }}>
            An evidence-based academic exhibition by <strong style={{ color: '#fff' }}>Mainali Utsab</strong>{' '}
            (Student ID: <span className="font-mono">2530108</span>, Ulsan College) examining the
            historical trajectory, production science, economic scale, cultural exchange, and social
            tensions behind contemporary Korean popular music.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 34 }}>
            <Link to="/evolution" className="btn btn-primary">
              Begin the Exhibition <ArrowRight size={17} />
            </Link>
            <Link to="/documentary" className="btn btn-secondary" style={{ borderColor: 'var(--border-strong)' }}>
              <Film size={16} /> Watch 2:40 Documentary Film
            </Link>
            <Link to="/present" className="btn btn-secondary">
              <Presentation size={16} /> Presentation Mode
            </Link>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => playTrackById('seotaiji-nan-arayo')}
            >
              <Disc3 size={16} /> Listen: 1992 Opening Track
            </button>
          </div>

          <a
            href="#research-framework"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              color: 'var(--text-silver)',
              fontSize: '0.86rem',
              textDecoration: 'none',
            }}
          >
            <ChevronDown size={16} /> Scroll to Central Research Question &amp; Documentary Prelude
          </a>

          <div
            style={{
              marginTop: 28,
              paddingTop: 18,
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px 26px',
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <span>10 EXHIBITION CHAPTERS</span>
            <span>·</span>
            <span>5 VERIFIED DATASETS (MCST / IFPI / KF / KOFICE)</span>
            <span>·</span>
            <span>20 CROSSREF-VERIFIED DOIs</span>
            <span>·</span>
            <span>WEB AUDIO LAB</span>
          </div>
        </div>
      </section>

      <div className="container" style={{ marginTop: 48, display: 'grid', gap: 40 }}>
        {/* Research Question & Thesis */}
        <section id="research-framework" className="grid-2" aria-label="Core Academic Framework">
          <article className="panel-glass">
            <span className="badge badge-blue" style={{ marginBottom: 12 }}>
              Central Research Question
            </span>
            <h2 style={{ fontSize: '1.55rem', marginBottom: 12 }}>
              “Is K-pop simply a form of entertainment, or has it become a powerful instrument of South
              Korea&apos;s global cultural influence?”
            </h2>
            <p style={{ color: 'var(--text-silver)', marginBottom: 0 }}>
              Rather than treating global visibility as proof of effortless cultural dominance, this
              exhibition evaluates K-pop through official economic indicators{' '}
              <Cite id="mcst_stats2026" />, international audience surveys{' '}
              <Cite id="mcst_kofice2026" />, music cognition research{' '}
              <Cite id="jakubowski2017" />, and critical labor scholarship{' '}
              <Cite id="kang2014" />.
            </p>
          </article>

          <article className="panel-glass" style={{ borderColor: 'rgba(124, 92, 255, 0.35)' }}>
            <span className="badge" style={{ marginBottom: 12, color: '#c4b5fd', borderColor: 'rgba(124,92,255,0.45)' }}>
              Central Thesis Statement
            </span>
            <p style={{ fontSize: '1.08rem', color: 'var(--text-white)', marginBottom: 12 }}>
              “K-pop has become an influential medium of South Korean cultural exchange through its
              combination of music, digital technology, international fandom and organised
              entertainment production. However, its global success must also be evaluated alongside
              commercialisation, artist welfare and cultural pressures.”
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/debate" className="btn btn-secondary btn-sm">
                <BookOpen size={14} /> Read Full Argument Matrix
              </Link>
              <Link to="/lab" className="btn btn-secondary btn-sm">
                <Sliders size={14} /> Open Web Audio Lab
              </Link>
            </div>
          </article>
        </section>

        {/* Animated Documentary Prelude */}
        <DocumentaryIntro />

        {/* Complete 10-Chapter Exhibition Directory */}
        <section aria-labelledby="directory-heading">
          <div style={{ marginBottom: 20 }}>
            <span className="chapter-eyebrow">Exhibition Guide</span>
            <h2 id="directory-heading" style={{ fontSize: '2rem', marginBottom: 6 }}>
              Ten Chapters of Inquiry
            </h2>
            <p style={{ color: 'var(--text-silver)', margin: 0 }}>
              Explore sequentially or jump directly to any interactive module, dataset, or critical
              debate.
            </p>
          </div>

          <div className="grid-2">
            {CHAPTERS.map((ch) => (
              <Link
                key={ch.path}
                to={ch.path}
                className="panel"
                style={{
                  textDecoration: 'none',
                  color: 'inherit',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 16,
                  transition: 'border-color 0.2s, transform 0.2s',
                }}
              >
                <span
                  className="font-mono"
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 600,
                    color: 'var(--accent-blue)',
                    paddingTop: 2,
                  }}
                >
                  {ch.num}
                </span>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.18rem', marginBottom: 4 }}>{ch.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-silver)' }}>
                    {ch.subtitle}
                  </p>
                </div>
                <ArrowRight size={16} color="var(--text-muted)" style={{ marginTop: 4 }} />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
