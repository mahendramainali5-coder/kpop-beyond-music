import React, { useState, useEffect } from 'react';
import { Play, Square, Layers, CheckCircle2, Music2 } from 'lucide-react';
import { synthEngine, createDefaultPattern } from '../audio/synthEngine';

const BASE = import.meta.env.BASE_URL;

const STAGES = [
  {
    step: 1,
    title: 'Songwriting Camp & Topline',
    role: 'Multinational songwriters & beatmakers',
    description:
      'Modern K-pop agencies often commission tracks through international songwriting camps, pairing rhythmic instrumentals ("tracks") with memorable melodic vocal hooks ("toplines") across Korean and English phrases.',
    audioPreview: 'melody',
    audioLabel: 'Audition Topline Motif',
  },
  {
    step: 2,
    title: 'Vocal Recording & Harmonies',
    role: 'Lead vocals, doubles & stacked harmonies',
    description:
      'Vocalists record multiple takes—lead lines, doubled unisons, ad-libs, and background harmonies—creating dense, polished vocal textures suited for group line distribution.',
    audioPreview: 'pianoChord',
    audioLabel: 'Audition Harmonic Stack',
  },
  {
    step: 3,
    title: 'Arrangement & Structural Layering',
    role: 'Intro, verse, pre-chorus, drop & switch-up',
    description:
      'Producers contrast sparse verses with high-energy choruses or sudden tempo/timbre "switch-ups" to maintain listener attention across ~3-minute pop durations.',
    audioPreview: 'rhythmBass',
    audioLabel: 'Audition Rhythm + Bass Layer',
  },
  {
    step: 4,
    title: 'Mixing & Mastering',
    role: 'Frequency balance, compression & loudness',
    description:
      'Mixing engineers carve frequency space—keeping sub-bass punchy around 50–100 Hz while clearing mid-range space for crisp vocal intelligibility across phone speakers and stadium PAs.',
    audioPreview: 'fullMix',
    audioLabel: 'Audition Full Layered Mix',
  },
  {
    step: 5,
    title: 'Point Choreography & Camera Blocking',
    role: 'Choreographers & broadcast directors',
    description:
      'A signature "point dance" is mapped onto the main rhythmic hook so gestures align with camera cuts and are recognizable even in short-form muted clips.',
    audioPreview: 'rhythmOnly',
    audioLabel: 'Audition Beat Pulse (118 BPM)',
  },
  {
    step: 6,
    title: 'Visual Concept & Global Release',
    role: 'Art direction, MV & platform rollout',
    description:
      'Set design, styling, concept teasers, and simultaneous YouTube/streaming rollouts package audio and visual identity into a unified transnational release.',
    audioPreview: 'stop',
    audioLabel: 'Stop Audio Preview',
  },
];

export default function ProductionStudio() {
  const [activeStage, setActiveStage] = useState(0);
  const [studioPlaying, setStudioPlaying] = useState(false);

  useEffect(() => {
    return () => {
      if (studioPlaying) synthEngine.stop();
    };
  }, [studioPlaying]);

  const audition = (mode) => {
    if (mode === 'stop') {
      synthEngine.stop();
      setStudioPlaying(false);
      return;
    }
    if (mode === 'pianoChord') {
      synthEngine.stop();
      setStudioPlaying(false);
      // Play an original Cmaj7 arpeggiated harmony stack cleanly
      synthEngine.playPianoNote(261.63);
      setTimeout(() => synthEngine.playPianoNote(329.63), 90);
      setTimeout(() => synthEngine.playPianoNote(392.0), 180);
      setTimeout(() => synthEngine.playPianoNote(493.88), 270);
      return;
    }

    synthEngine.setPattern(createDefaultPattern());
    synthEngine.setBpm(118);

    if (mode === 'melody') {
      synthEngine.setTrackState('kick', { muted: true });
      synthEngine.setTrackState('snare', { muted: true });
      synthEngine.setTrackState('hat', { muted: true });
      synthEngine.setTrackState('bass', { muted: true });
      synthEngine.setTrackState('melody', { muted: false });
    } else if (mode === 'rhythmOnly') {
      synthEngine.setTrackState('kick', { muted: false });
      synthEngine.setTrackState('snare', { muted: false });
      synthEngine.setTrackState('hat', { muted: false });
      synthEngine.setTrackState('bass', { muted: true });
      synthEngine.setTrackState('melody', { muted: true });
    } else if (mode === 'rhythmBass') {
      synthEngine.setTrackState('kick', { muted: false });
      synthEngine.setTrackState('snare', { muted: false });
      synthEngine.setTrackState('hat', { muted: false });
      synthEngine.setTrackState('bass', { muted: false });
      synthEngine.setTrackState('melody', { muted: true });
    } else {
      ['kick', 'snare', 'hat', 'bass', 'melody'].forEach((t) =>
        synthEngine.setTrackState(t, { muted: false })
      );
    }
    synthEngine.start();
    setStudioPlaying(true);
  };

  const stage = STAGES[activeStage];

  return (
    <section className="panel" aria-labelledby="studio-heading">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 20,
        }}
      >
        <div>
          <span className="badge badge-blue" style={{ marginBottom: 8 }}>
            Interactive Production Pipeline
          </span>
          <h2 id="studio-heading" style={{ fontSize: '1.7rem', margin: 0 }}>
            Inside the K-pop Production Studio
          </h2>
        </div>
        {studioPlaying && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => audition('stop')}
          >
            <Square size={14} /> Stop Studio Audio
          </button>
        )}
      </div>

      {/* Stepper buttons */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: 10,
          marginBottom: 22,
        }}
      >
        {STAGES.map((st, idx) => {
          const active = idx === activeStage;
          return (
            <button
              key={st.step}
              type="button"
              onClick={() => setActiveStage(idx)}
              aria-pressed={active}
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                textAlign: 'left',
                border: active ? '1px solid var(--accent-blue)' : '1px solid var(--border-subtle)',
                background: active ? 'var(--accent-blue-soft)' : 'rgba(255,255,255,0.02)',
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              <span className="font-mono" style={{ fontSize: '0.72rem', color: '#93c5fd' }}>
                Stage 0{st.step}
              </span>
              <strong style={{ display: 'block', fontSize: '0.86rem' }}>{st.title}</strong>
            </button>
          );
        })}
      </div>

      {/* Stage Details + Studio Image */}
      <div className="grid-2" style={{ alignItems: 'center' }}>
        <div>
          <span className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--accent-blue)' }}>
            ROLE: {stage.role}
          </span>
          <h3 style={{ fontSize: '1.5rem', margin: '6px 0 12px' }}>
            {stage.step}. {stage.title}
          </h3>
          <p style={{ color: 'var(--text-silver)', marginBottom: 18 }}>{stage.description}</p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => audition(stage.audioPreview)}
            >
              {stage.audioPreview === 'stop' ? <Square size={14} /> : <Play size={14} />}
              {stage.audioLabel}
            </button>
          </div>
          <p style={{ marginTop: 12, fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            <Layers size={12} style={{ verticalAlign: 'middle' }} /> Powered by original Web Audio
            synthesis (118 BPM educational arrangement).
          </p>
        </div>

        <figure style={{ margin: 0 }}>
          <img
            src={`${BASE}assets/images/studio-console.webp`}
            alt="Analog and digital mixing console inside a professional recording studio"
            width={960}
            height={719}
            loading="lazy"
            decoding="async"
            style={{
              width: '100%',
              height: 250,
              objectFit: 'cover',
              borderRadius: 12,
              border: '1px solid var(--border-subtle)',
            }}
          />
          <figcaption style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: 8 }}>
            Recording studio mixing console. Photo: VACANT FEVER (CC BY-SA 2.0, Wikimedia Commons).
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
