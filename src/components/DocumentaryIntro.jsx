import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Captions, Film } from 'lucide-react';

const BASE = import.meta.env.BASE_URL;

const SCENES = [
  {
    id: 1,
    years: '1992 — SEOUL',
    headline: 'A Three-Minute Broadcast Rupture',
    image: `${BASE}assets/images/seoul-skyline.webp`,
    w: 960,
    h: 640,
    imageAlt: 'Night skyline of Seoul viewed from Namsan Mountain',
    credit: 'Matt Kieffer (CC BY-SA 2.0)',
    enCaption:
      'In April 1992, Seo Taiji and Boys performed "Nan Arayo" on MBC, fusing hip-hop rhythms with Korean lyrics and challenging the ballad-dominated broadcast order (Lie, 2019).',
    koCaption:
      '1992년 4월, 서태지와 아이들은 힙합 리듬과 한국어 가사를 결합한 <난 알아요>를 선보이며 발라드 중심의 방송 가요 질서에 전환점을 열었습니다.',
    factTag: 'Turning Point · 1992',
  },
  {
    id: 2,
    years: '1996–2009 — SYSTEM & SCREEN',
    headline: 'From Domestic Agencies to Hallyu 2.0',
    image: `${BASE}assets/images/hongdae-night.webp`,
    w: 960,
    h: 541,
    imageAlt: 'Hongdae youth and music district at night in Seoul',
    credit: 'Ken Eckert (CC BY-SA 4.0)',
    enCaption:
      'Entertainment agencies formalized trainee scouting, synchronized dance, and multilingual albums, while YouTube transformed music videos into borderless global distribution (Oh & Lee, 2013; Jin, 2016).',
    koCaption:
      '기획사 중심의 트레이닝 시스템과 다국어 전략이 정립되었고, 유튜브의 확산은 K-팝을 국경 없는 디지털 문화 콘텐츠로 확장시켰습니다.',
    factTag: 'Platform Shift · Hallyu 2.0',
  },
  {
    id: 3,
    years: '2012–2023 — GLOBAL SCALE',
    headline: '225 Million Hallyu Community Members',
    image: `${BASE}assets/images/concert-worldfest.webp`,
    w: 960,
    h: 601,
    imageAlt: 'Global fans and performers at the 2013 K-POP World Festival in Changwon',
    credit: 'Korea.net / Jeon Han (CC BY-SA 2.0)',
    enCaption:
      'According to the Korea Foundation, global Hallyu fan club memberships grew from 9.26 million in 2012 to 225 million across 119 countries by December 2023—with K-pop representing ~68% of clubs.',
    koCaption:
      '한국국제교류재단에 따르면 전 세계 한류 팬클럽 규모는 2012년 926만 명에서 2023년 119개국 2억 2,500만 명으로 성장했습니다.',
    factTag: 'Korea Foundation · 225M Fans',
  },
  {
    id: 4,
    years: '2020–2025 — ECONOMIC ENGINE',
    headline: 'A US$1.80 Billion Music Export Sector',
    image: `${BASE}assets/images/concert-ive.webp`,
    w: 960,
    h: 572,
    imageAlt: 'IVE performing live at the 2023 World Scout Jamboree K-POP Super Live Concert',
    credit: 'Korea.net / KOCIS (CC BY-SA 2.0)',
    enCaption:
      'MCST statistics show South Korean music industry exports rose from US$679.6M in 2020 to US$1.801B in 2024, while IFPI ranked South Korea the world’s 7th-largest recorded music market.',
    koCaption:
      '문체부 통계 기준 한국 음악산업 수출액은 2020년 약 6.8억 달러에서 2024년 18.0억 달러로 증가했으며, 한국은 IFPI 기준 세계 7위 음반 시장을 기록했습니다.',
    factTag: 'MCST 2024 · IFPI Rank #7',
  },
  {
    id: 5,
    years: 'BEYOND KOREA — EXCHANGE',
    headline: 'Language, Food, Tourism & Nepal–Korea Ties',
    image: `${BASE}assets/images/kathmandu.webp`,
    w: 960,
    h: 676,
    imageAlt: 'Historic pagoda architecture at Kathmandu Durbar Square, Nepal',
    credit: 'Vyacheslav Argenberg (CC BY 4.0)',
    enCaption:
      'In MCST’s 2026 Overseas Survey (n = 27,400), K-pop led Korea associations at 17.5%, while Korean language learners spent 23.8 hours monthly—connecting cultural interest with real migration and study pathways, including between Nepal and Korea.',
    koCaption:
      '2026 해외한류실태조사에서 K-팝은 한국 연상 이미지 1위(17.5%)를 유지했으며, 한국어 학습과 유학·고용 교류가 한국과 네팔을 비롯한 세계 각국으로 이어지고 있습니다.',
    factTag: 'MCST 2026 · Cultural Exchange',
  },
  {
    id: 6,
    years: 'CRITICAL BALANCE',
    headline: 'Looking Behind the Spotlight',
    image: `${BASE}assets/images/gyeongbokgung.webp`,
    w: 960,
    h: 640,
    imageAlt: 'Gyeonghoeru Royal Banquet Hall at Gyeongbokgung Palace, Seoul',
    credit: 'Frank Schulenburg (CC BY-SA 4.0)',
    enCaption:
      'Yet cultural success coexists with intense trainee pressures, hyper-commercialization, and 37.5% negative-perception agreement in 2026 survey data. Understanding K-pop requires examining both its reach and its costs.',
    koCaption:
      '그러나 이러한 성과 이면에는 치열한 연습생 경쟁, 상업화 논란, 그리고 2026년 조사에서 37.5%로 나타난 부정적 인식도 공존합니다. 균형 잡힌 학술적 성찰이 필요합니다.',
    factTag: 'Balanced Thesis · 2026',
  },
];

export default function DocumentaryIntro() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showKo, setShowKo] = useState(true);

  useEffect(() => {
    if (!playing) return undefined;
    const t = setInterval(() => {
      setSceneIdx((prev) => {
        if (prev >= SCENES.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 6500);
    return () => clearInterval(t);
  }, [playing]);

  const scene = SCENES[sceneIdx];

  return (
    <section className="panel" aria-labelledby="doc-heading" style={{ overflow: 'hidden', padding: 0 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          padding: '14px 22px',
          borderBottom: '1px solid var(--border-subtle)',
          background: 'rgba(255,255,255,0.02)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Film size={16} color="var(--accent-blue)" />
          <h2 id="doc-heading" style={{ fontSize: '1rem', margin: 0, fontFamily: 'var(--font-sans)' }}>
            Interactive Documentary Prelude (6 Scenes)
          </h2>
        </div>
        <span className="badge">HTML/CSS Animated Sequence · User-Controlled</span>
      </div>

      <div
        style={{
          position: 'relative',
          minHeight: 380,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: 'clamp(20px, 4vw, 40px)',
          background: '#05070e',
        }}
      >
        <img
          src={scene.image}
          alt={scene.imageAlt}
          width={scene.w}
          height={scene.h}
          loading="lazy"
          decoding="async"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.36,
            transition: 'opacity 0.6s ease',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(8,11,20,0.35) 0%, rgba(8,11,20,0.78) 55%, rgba(8,11,20,0.97) 100%)',
          }}
        />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '76ch' }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
            <span className="badge badge-blue">{scene.years}</span>
            <span className="badge">{scene.factTag}</span>
          </div>
          <h3 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.3rem)', marginBottom: 12 }}>
            {scene.headline}
          </h3>
          <p style={{ margin: '0 0 10px', color: 'var(--text-white)', fontSize: '1.02rem' }}>
            {scene.enCaption}
          </p>
          {showKo && (
            <p
              lang="ko"
              style={{
                margin: '0 0 12px',
                color: '#93c5fd',
                fontSize: '0.94rem',
                borderLeft: '2px solid var(--accent-blue)',
                paddingLeft: 12,
              }}
            >
              {scene.koCaption}
            </p>
          )}
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Photograph credit: {scene.credit}
          </div>
        </div>
      </div>

      {/* Documentary Controls */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          padding: '14px 22px',
          borderTop: '1px solid var(--border-subtle)',
          background: 'rgba(8,11,20,0.9)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setSceneIdx((i) => Math.max(0, i - 1))}
            disabled={sceneIdx === 0}
            aria-label="Previous documentary scene"
          >
            <SkipBack size={14} /> Previous
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => {
              if (!playing && sceneIdx === SCENES.length - 1) setSceneIdx(0);
              setPlaying((p) => !p);
            }}
          >
            {playing ? <Pause size={14} /> : <Play size={14} />}
            {playing ? 'Pause Sequence' : 'Play Sequence'}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setSceneIdx((i) => Math.min(SCENES.length - 1, i + 1))}
            disabled={sceneIdx === SCENES.length - 1}
            aria-label="Next documentary scene"
          >
            Next <SkipForward size={14} />
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} role="tablist" aria-label="Documentary scenes">
          {SCENES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === sceneIdx}
              aria-label={`Scene ${idx + 1}: ${s.headline}`}
              onClick={() => {
                setSceneIdx(idx);
                setPlaying(false);
              }}
              style={{
                minWidth: 28,
                minHeight: 28,
                padding: '0 4px',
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
                  width: idx === sceneIdx ? 24 : 8,
                  height: 8,
                  borderRadius: 999,
                  background: idx === sceneIdx ? 'var(--accent-blue)' : 'rgba(255,255,255,0.28)',
                  transition: 'width 0.25s ease, background-color 0.25s ease',
                }}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`btn btn-sm ${showKo ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setShowKo((k) => !k)}
          aria-pressed={showKo}
        >
          <Captions size={14} /> {showKo ? '한국어 자막 ON' : '한국어 자막 OFF'}
        </button>
      </div>
    </section>
  );
}
