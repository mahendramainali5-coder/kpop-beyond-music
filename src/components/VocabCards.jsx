import React, { useState } from 'react';
import { Volume2, RotateCw } from 'lucide-react';

const VOCAB = [
  { ko: '한류', rom: 'Hallyu', en: 'Korean Wave', note: 'Term describing the global spread of South Korean pop culture since the late 1990s.' },
  { ko: '연습생', rom: 'Yeonseupsaeng', en: 'Trainee', note: 'Aspiring performer contracted to an agency for multi-year vocal, dance, and language training.' },
  { ko: '컴백', rom: 'Keombaek', en: 'Comeback', note: 'Release of a new album/single cycle accompanied by fresh styling, concept, and music-show promotions.' },
  { ko: '칼군무', rom: 'Kalgunmu', en: 'Knife-sharp group dance', note: 'Precision choreography in which every member matches angles and timing like a single unit.' },
  { ko: '응원봉', rom: 'Eungwonbong', en: 'Fan lightstick', note: 'Group-specific handheld concert light, often Bluetooth-synchronized to arena lighting.' },
  { ko: '떼창', rom: 'Ttechang', en: 'Crowd sing-along', note: 'Collective audience singing during live concerts, turning fans into active co-performers.' },
  { ko: '음원', rom: 'Eumwon', en: 'Digital audio track', note: 'Digital music release tracked on domestic and global streaming charts.' },
  { ko: '덕질', rom: 'Deokjil', en: 'Passionate fandom activity', note: 'Colloquial term for dedicated engagement with an artist, collection, or hobby community.' },
  { ko: '사생', rom: 'Sasaeng', en: 'Intrusive stalker-fan', note: 'Critical term for individuals who violate idols’ private residences, flights, or personal data.' },
  { ko: '한복', rom: 'Hanbok', en: 'Traditional Korean attire', note: 'Historic Korean clothing frequently reinterpreted in K-pop stage costumes and tourism.' },
  { ko: '한글', rom: 'Hangeul', en: 'Korean alphabet', note: 'Phonetic script promulgated in 1446 (Hunminjeongeum), widely studied globally alongside Hallyu.' },
  { ko: '정', rom: 'Jeong', en: 'Deep relational warmth / attachment', note: 'Cultural concept of enduring emotional bond often referenced in Korean social and fan communities.' },
];

export default function VocabCards() {
  const [flipped, setFlipped] = useState({});

  const toggle = (ko) => {
    setFlipped((prev) => ({ ...prev, [ko]: !prev[ko] }));
  };

  const speakKo = (e, text) => {
    e.stopPropagation();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ko-KR';
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    }
  };

  return (
    <section aria-labelledby="vocab-heading" style={{ marginTop: 36 }}>
      <div style={{ marginBottom: 18 }}>
        <span className="badge badge-blue" style={{ marginBottom: 8 }}>
          Interactive Cultural Lexicon
        </span>
        <h2 id="vocab-heading" style={{ fontSize: '1.65rem', marginBottom: 6 }}>
          Korean Language & K-pop Vocabulary Cards
        </h2>
        <p style={{ color: 'var(--text-silver)', margin: 0, fontSize: '0.93rem' }}>
          Click or press Enter on any card to flip between Hangul and cultural context.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
          gap: 14,
        }}
      >
        {VOCAB.map((v) => {
          const isBack = Boolean(flipped[v.ko]);
          return (
            <div
              key={v.ko}
              role="button"
              tabIndex={0}
              aria-pressed={isBack}
              aria-label={`${v.ko} (${v.rom}): ${v.en}. Press to flip.`}
              onClick={() => toggle(v.ko)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggle(v.ko);
                }
              }}
              className="panel"
              style={{
                cursor: 'pointer',
                minHeight: 158,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                background: isBack ? 'rgba(67, 140, 255, 0.12)' : 'var(--bg-obsidian)',
                borderColor: isBack ? 'var(--accent-blue)' : 'var(--border-subtle)',
                transition: 'background 0.25s, border-color 0.25s',
              }}
            >
              {!isBack ? (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--accent-blue)' }}>
                      {v.rom}
                    </span>
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ width: 28, height: 28 }}
                      aria-label={`Pronounce ${v.ko} in Korean`}
                      onClick={(e) => speakKo(e, v.ko)}
                    >
                      <Volume2 size={14} />
                    </button>
                  </div>
                  <div lang="ko" style={{ fontSize: '2rem', fontWeight: 700, margin: '8px 0' }}>
                    {v.ko}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: 'var(--text-silver)' }}>
                    <span>{v.en}</span>
                    <RotateCw size={13} color="var(--text-muted)" />
                  </div>
                </>
              ) : (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <strong style={{ color: '#93c5fd', fontSize: '0.9rem' }}>
                      {v.ko} · {v.en}
                    </strong>
                    <RotateCw size={13} color="var(--text-muted)" />
                  </div>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-silver)' }}>{v.note}</p>
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
