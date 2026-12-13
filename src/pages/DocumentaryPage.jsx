import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Film, Download, ArrowLeft, QrCode, Play, BookOpen, BarChart3 } from 'lucide-react';
import ChapterPager from '../components/ChapterPager';

const BASE = import.meta.env.BASE_URL;

const CHAPTER_MARKERS = [
  { label: '01 · Opening', time: 0, dur: '0:00' },
  { label: '02 · 1992 Rupture', time: 10, dur: '0:10' },
  { label: '03 · Five Generations', time: 26, dur: '0:26' },
  { label: '04 · Science & Studio', time: 44, dur: '0:44' },
  { label: '05 · Global Map', time: 60, dur: '1:00' },
  { label: '06 · Verified Stats', time: 78, dur: '1:18' },
  { label: '07 · Culture & Nepal', time: 96, dur: '1:36' },
  { label: '08 · Behind Spotlight', time: 112, dur: '1:52' },
  { label: '09 · Website Demo', time: 127, dur: '2:07' },
  { label: '10 · Sources & QR', time: 145, dur: '2:25' },
];

export default function DocumentaryPage() {
  const videoRef = useRef(null);
  const [activeMarker, setActiveMarker] = useState(0);

  const jumpTo = (sec, idx) => {
    setActiveMarker(idx);
    if (videoRef.current) {
      videoRef.current.currentTime = sec;
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <div className="page-shell">
      <div className="container" style={{ display: 'grid', gap: 32 }}>
        <header className="chapter-header" style={{ marginBottom: 4 }}>
          <div className="chapter-eyebrow">
            <Film size={15} /> Documentary Film · 2m 40s · 1920×1080 · 24 FPS
          </div>
          <h1 className="chapter-title">K-POP: BEYOND MUSIC — The Documentary</h1>
          <p className="chapter-lead">
            A 2-minute 40-second cinematic research film combining animated Korean music history timelines, a{' '}
            <span className="font-mono">d3-geo</span> global fandom map, verified MCST/IFPI/Korea Foundation
            statistics, South Korea–Nepal cultural ties, and live exhibition demonstrations.
          </p>
        </header>

        {/* 16:9 Cinema Player (preload="none" preserves initial website performance) */}
        <section
          className="panel"
          aria-label="Documentary Video Player"
          style={{
            padding: 0,
            overflow: 'hidden',
            borderColor: 'var(--border-strong)',
            boxShadow: '0 24px 64px rgba(0,0,0,0.6), 0 0 48px rgba(67,140,255,0.14)',
          }}
        >
          <div style={{ position: 'relative', aspectRatio: '16 / 9', background: '#05070E' }}>
            <video
              ref={videoRef}
              controls
              playsInline
              preload="none"
              poster={`${BASE}assets/video/documentary-poster.webp`}
              style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain' }}
            >
              <source src={`${BASE}assets/video/kpop-beyond-music-documentary.mp4`} type="video/mp4" />
              <track
                kind="subtitles"
                srcLang="en"
                label="English Documentary Subtitles"
                src={`${BASE}assets/video/kpop-beyond-music-documentary.vtt`}
                default
              />
            </video>
          </div>

          <div
            style={{
              padding: '16px 22px',
              borderTop: '1px solid var(--border-subtle)',
              background: 'rgba(8, 11, 20, 0.92)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {CHAPTER_MARKERS.map((m, idx) => (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => jumpTo(m.time, idx)}
                  className={`btn btn-sm ${activeMarker === idx ? 'btn-primary' : 'btn-secondary'}`}
                >
                  <Play size={12} /> <span className="font-mono">{m.dur}</span> {m.label.replace(/^\d+ · /, '')}
                </button>
              ))}
            </div>

            <a
              href={`${BASE}assets/video/kpop-beyond-music-documentary.mp4`}
              download="KPOP_BEYOND_MUSIC_DOCUMENTARY.mp4"
              className="btn btn-primary btn-sm"
            >
              <Download size={14} /> Download MP4
            </a>
          </div>
        </section>

        {/* Side-by-Side QR Codes + Quick Navigation */}
        <section className="grid-2" aria-label="Shareable QR Codes and Exhibition Links">
          <article className="panel-glass" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <QrCode size={18} color="var(--accent-blue)" />
              <h2 style={{ fontSize: '1.35rem', margin: 0 }}>Scan &amp; Share QR Codes</h2>
            </div>
            <p style={{ color: 'var(--text-silver)', margin: 0 }}>
              Both QR codes appear side-by-side on the project cover pages—one for the interactive exhibition and one
              directly launching this documentary film.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
              <div
                style={{
                  background: '#FFFFFF',
                  color: '#080B14',
                  borderRadius: 12,
                  padding: 14,
                  textAlign: 'center',
                }}
              >
                <img
                  src={`${BASE}assets/qr-code.svg`}
                  alt="QR Code for Interactive Exhibition Website"
                  width={150}
                  height={150}
                  style={{ margin: '0 auto 8px', width: 140, height: 140 }}
                />
                <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>Interactive Website</div>
                <div className="font-mono" style={{ fontSize: '0.7rem', color: '#1D4ED8' }}>
                  /kpop-beyond-music/
                </div>
              </div>

              <div
                style={{
                  background: '#FFFFFF',
                  color: '#080B14',
                  borderRadius: 12,
                  padding: 14,
                  textAlign: 'center',
                }}
              >
                <img
                  src={`${BASE}assets/qr-video.svg`}
                  alt="QR Code for 2:40 Documentary Film"
                  width={150}
                  height={150}
                  style={{ margin: '0 auto 8px', width: 140, height: 140 }}
                />
                <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>2:40 Documentary Film</div>
                <div className="font-mono" style={{ fontSize: '0.7rem', color: '#6D28D9' }}>
                  /#/documentary
                </div>
              </div>
            </div>
          </article>

          <article className="panel-glass" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <span className="badge badge-blue" style={{ marginBottom: 10 }}>
                Production Notes &amp; Attribution
              </span>
              <h2 style={{ fontSize: '1.35rem', marginBottom: 10 }}>Built with Remotion, React &amp; FFmpeg</h2>
              <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-silver)', display: 'grid', gap: 8 }}>
                <li>1920×1080 Full HD at 24 FPS with synced English documentary narration and closed captions.</li>
                <li>All photographs carry CC BY-SA, CC BY, CC0, or Public Domain licenses (see CREDITS.md).</li>
                <li>Original ambient-electronic score synthesized locally with zero paid APIs or copyrighted audio.</li>
                <li>Statistics sourced strictly from MCST (2026), IFPI (2026), and Korea Foundation (2024).</li>
              </ul>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link to="/" className="btn btn-secondary btn-sm">
                <ArrowLeft size={14} /> Back to Opening
              </Link>
              <Link to="/numbers" className="btn btn-secondary btn-sm">
                <BarChart3 size={14} /> Explore Live Data
              </Link>
              <Link to="/library" className="btn btn-secondary btn-sm">
                <BookOpen size={14} /> APA 7 Bibliography
              </Link>
            </div>
          </article>
        </section>

        <ChapterPager prev={{ path: '/', label: 'Chapter 01: Opening' }} next={{ path: '/evolution', label: 'Chapter 02: Evolution' }} />
      </div>
    </div>
  );
}
