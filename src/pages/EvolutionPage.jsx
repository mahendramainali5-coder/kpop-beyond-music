import React, { useState } from 'react';
import { Play, Pause, Sparkles, Clock, Shirt, Radio, Info } from 'lucide-react';
import { TIMELINE_ERAS } from '../data/timeline';
import { TRACKS } from '../data/tracks';
import { usePlayer } from '../context/PlayerContext';
import Cite from '../components/Cite';
import ChapterPager from '../components/ChapterPager';

export default function EvolutionPage() {
  const [activeIndex, setActiveIndex] = useState(1); // Start on 1992 Turning Point
  const era = TIMELINE_ERAS[activeIndex];
  const { currentTrack, isPlaying, playTrackById, togglePlay } = usePlayer();

  const eraTracks = TRACKS.filter((t) => {
    if (era.id === 'pre-1992') return false;
    return t.eraId === era.id;
  });

  const handlePlayEra = (trackId) => {
    if (currentTrack?.id === trackId) {
      togglePlay();
    } else {
      playTrackById(trackId);
    }
  };

  return (
    <div className="page-shell">
      <div className="container">
        <header className="chapter-header">
          <span className="chapter-eyebrow">Chapter 02 · Interactive K-pop Time Machine</span>
          <h1 className="chapter-title">The Evolution of K-pop (Pre-1992 to 2026)</h1>
          <p className="chapter-lead">
            Explore how South Korean popular music transformed from domestic broadcast ballads and
            trot into a globally networked cultural industry. Select any era below to shift the
            museum&apos;s visual theme, inspect historical milestones, and audition verified era tracks.
          </p>
        </header>

        {/* Required Scholarly Caveat on Generational Boundaries */}
        <div
          className="panel"
          style={{
            marginBottom: 28,
            borderColor: 'rgba(245, 158, 11, 0.35)',
            background: 'rgba(245, 158, 11, 0.06)',
            display: 'flex',
            gap: 12,
            alignItems: 'flex-start',
          }}
        >
          <Info size={18} color="#fcd34d" style={{ flexShrink: 0, marginTop: 3 }} />
          <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-silver)' }}>
            <strong style={{ color: '#fde68a' }}>Methodological Note on Generations:</strong>{' '}
            &ldquo;First&rdquo; through &ldquo;Fifth&rdquo; generation labels in K-pop are informal
            journalistic and industry conventions rather than fixed historical periods. Exact
            cut-off years vary across scholars and media outlets <Cite id="lie2019" />{' '}
            <Cite id="jin2016" />.
          </p>
        </div>

        {/* Interactive Time Machine Scrubber */}
        <section
          aria-label="K-pop Time Machine Selector"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
            gap: 10,
            marginBottom: 28,
          }}
        >
          {TIMELINE_ERAS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={active}
                style={{
                  textAlign: 'left',
                  padding: '12px 14px',
                  borderRadius: 12,
                  border: active ? '1px solid var(--accent-blue)' : '1px solid var(--border-subtle)',
                  background: active ? 'rgba(67, 140, 255, 0.16)' : 'var(--bg-obsidian)',
                  color: 'var(--text-white)',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
              >
                <span
                  className="font-mono"
                  style={{ display: 'block', fontSize: '0.7rem', color: active ? '#93c5fd' : 'var(--text-muted)' }}
                >
                  {item.years}
                </span>
                <strong style={{ fontSize: '0.9rem' }}>{item.badge}</strong>
              </button>
            );
          })}
        </section>

        {/* Active Era Stage Card with Dynamic Era Theme */}
        <section
          data-era={era.eraAttr}
          aria-live="polite"
          className="panel"
          style={{
            background: 'var(--era-bg)',
            borderColor: 'color-mix(in srgb, var(--era-accent) 45%, rgba(255,255,255,0.1))',
            transition: 'background 0.5s ease, border-color 0.5s ease',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: 14,
              marginBottom: 20,
            }}
          >
            <div>
              <span
                className="badge"
                style={{
                  borderColor: 'var(--era-accent)',
                  color: '#fff',
                  background: 'color-mix(in srgb, var(--era-accent) 20%, transparent)',
                  marginBottom: 10,
                }}
              >
                {era.badge} · {era.years}
              </span>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.35rem)', marginBottom: 8 }}>{era.title}</h2>
            </div>

            {era.trackId && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handlePlayEra(era.trackId)}
              >
                {currentTrack?.id === era.trackId && isPlaying ? (
                  <>
                    <Pause size={16} /> Pause Era Track
                  </>
                ) : (
                  <>
                    <Play size={16} /> Play Era Landmark
                  </>
                )}
              </button>
            )}
          </div>

          <p style={{ fontSize: '1.05rem', color: 'var(--text-white)', maxWidth: '75ch', marginBottom: 24 }}>
            {era.summary}
          </p>

          {/* Media Technology + Fashion Context */}
          <div className="grid-2" style={{ marginBottom: 26 }}>
            <div className="panel" style={{ background: 'rgba(8,11,20,0.65)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, color: '#93c5fd' }}>
                <Radio size={16} /> <strong style={{ fontSize: '0.88rem' }}>Distribution & Media Era</strong>
              </div>
              <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-silver)' }}>{era.mediaTech}</p>
            </div>

            <div className="panel" style={{ background: 'rgba(8,11,20,0.65)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, color: '#f9a8d4' }}>
                <Shirt size={16} /> <strong style={{ fontSize: '0.88rem' }}>Fashion & Visual Aesthetic</strong>
              </div>
              <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-silver)' }}>{era.fashionStyle}</p>
            </div>
          </div>

          {/* Milestones + Representative Artists */}
          <div className="grid-2" style={{ marginBottom: 24 }}>
            <div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Clock size={16} color="var(--era-accent)" /> Verified Historical Milestones
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12 }}>
                {era.milestones.map((m) => (
                  <li
                    key={m.year}
                    style={{
                      paddingLeft: 14,
                      borderLeft: '2px solid var(--era-accent)',
                    }}
                  >
                    <span className="font-mono" style={{ fontSize: '0.78rem', color: '#93c5fd', display: 'block' }}>
                      {m.year}
                    </span>
                    <span style={{ fontSize: '0.93rem', color: 'var(--text-silver)' }}>{m.event}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Sparkles size={16} color="var(--era-accent)" /> Representative Artists & Cultural Shift
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
                {era.artists.map((a) => (
                  <span key={a} className="badge" style={{ textTransform: 'none', fontSize: '0.8rem' }}>
                    {a}
                  </span>
                ))}
              </div>
              <p style={{ fontSize: '0.94rem', color: 'var(--text-silver)', marginBottom: 12 }}>
                {era.culturalShift}
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {era.citations.map((cid) => (
                  <Cite key={cid} id={cid} />
                ))}
              </div>
            </div>
          </div>

          {/* Era Audio Tracks in Player */}
          {eraTracks.length > 0 && (
            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 20 }}>
              <h3 style={{ fontSize: '1rem', marginBottom: 12 }}>
                Listen to Verified Era Recordings (via Authorized YouTube Player)
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 12 }}>
                {eraTracks.map((tr) => {
                  const active = currentTrack?.id === tr.id && isPlaying;
                  return (
                    <button
                      key={tr.id}
                      type="button"
                      onClick={() => handlePlayEra(tr.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: 10,
                        borderRadius: 12,
                        background: active ? 'rgba(67,140,255,0.2)' : 'rgba(8,11,20,0.75)',
                        border: active ? '1px solid var(--accent-blue)' : '1px solid var(--border-subtle)',
                        color: '#fff',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <img
                        src={tr.thumbnail}
                        alt=""
                        loading="lazy"
                        style={{ width: 52, height: 39, objectFit: 'cover', borderRadius: 6 }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <strong style={{ display: 'block', fontSize: '0.88rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {tr.title}
                        </strong>
                        <small style={{ color: 'var(--text-silver)', fontSize: '0.76rem' }}>
                          {tr.artist} ({tr.year})
                        </small>
                      </div>
                      {active ? <Pause size={16} /> : <Play size={16} />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        <ChapterPager currentPath="/evolution" />
      </div>
    </div>
  );
}
