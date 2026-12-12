import React, { useState, useEffect, useRef } from 'react';
import { Play, Square, RotateCcw, Volume2, VolumeX, Layers, Piano, Disc } from 'lucide-react';
import { synthEngine, createDefaultPattern } from '../audio/synthEngine';
import './MusicLabCore.css';

const TRACK_META = [
  { key: 'kick', label: 'Kick Drum', color: '#438CFF' },
  { key: 'snare', label: 'Snare Drum', color: '#7C5CFF' },
  { key: 'hat', label: 'Hi-Hat', color: '#2DD4BF' },
  { key: 'bass', label: 'Bass Synth', color: '#F59E0B' },
  { key: 'melody', label: 'Melody Synth', color: '#EC4899' },
];

const PIANO_KEYS = [
  { note: 'C4', freq: 261.63, keyHint: 'A', sharp: false },
  { note: 'C#4', freq: 277.18, keyHint: 'W', sharp: true },
  { note: 'D4', freq: 293.66, keyHint: 'S', sharp: false },
  { note: 'D#4', freq: 311.13, keyHint: 'E', sharp: true },
  { note: 'E4', freq: 329.63, keyHint: 'D', sharp: false },
  { note: 'F4', freq: 349.23, keyHint: 'F', sharp: false },
  { note: 'F#4', freq: 369.99, keyHint: 'T', sharp: true },
  { note: 'G4', freq: 392.0, keyHint: 'G', sharp: false },
  { note: 'G#4', freq: 415.3, keyHint: 'Y', sharp: true },
  { note: 'A4', freq: 440.0, keyHint: 'H', sharp: false },
  { note: 'A#4', freq: 466.16, keyHint: 'U', sharp: true },
  { note: 'B4', freq: 493.88, keyHint: 'J', sharp: false },
  { note: 'C5', freq: 523.25, keyHint: 'K', sharp: false },
];

export default function MusicLabCore({ compact = false, onStepChange }) {
  const [isPlaying, setIsPlaying] = useState(synthEngine.isPlaying);
  const [bpm, setBpm] = useState(synthEngine.bpm);
  const [masterVol, setMasterVol] = useState(Math.round(synthEngine.masterVolume * 100));
  const [pattern, setPattern] = useState(() => createDefaultPattern());
  const [tracksState, setTracksState] = useState(() => ({ ...synthEngine.tracks }));
  const [activeStep, setActiveStep] = useState(-1);
  const [activePianoNote, setActivePianoNote] = useState(null);
  const [activePad, setActivePad] = useState(null);
  const [layerStage, setLayerStage] = useState(4);

  const canvasRef = useRef(null);

  useEffect(() => {
    const unsub = synthEngine.onStep((step) => {
      setActiveStep(step);
      if (onStepChange) onStepChange(step);
    });
    return unsub;
  }, [onStepChange]);

  // Real-time Canvas Visualizer driven by AnalyserNode
  useEffect(() => {
    if (compact) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx2d = canvas.getContext('2d');
    const bins = new Uint8Array(64);
    let rafId;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = 'rgba(8, 11, 20, 0.9)';
      ctx2d.fillRect(0, 0, w, h);

      const hasData = synthEngine.getFrequencyData(bins);
      const count = 36;
      const barW = (w - 24) / count;

      for (let i = 0; i < count; i++) {
        const val = hasData ? bins[i] / 255 : 0.04;
        const barH = Math.max(4, val * (h - 20));
        const x = 12 + i * barW;
        const y = h - barH - 8;
        const grad = ctx2d.createLinearGradient(0, y, 0, h);
        grad.addColorStop(0, '#438CFF');
        grad.addColorStop(1, '#7C5CFF');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(x, y, Math.max(3, barW - 4), barH);
      }
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [compact]);

  // Keyboard shortcuts for playable piano when not typing in inputs
  useEffect(() => {
    if (compact) return undefined;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const match = PIANO_KEYS.find((k) => k.keyHint === e.key.toUpperCase());
      if (match) {
        synthEngine.playPianoNote(match.freq);
        setActivePianoNote(match.note);
        setTimeout(() => setActivePianoNote(null), 180);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [compact]);

  const togglePlay = () => {
    if (synthEngine.isPlaying) {
      synthEngine.stop();
      setIsPlaying(false);
    } else {
      synthEngine.setPattern(pattern);
      synthEngine.start();
      setIsPlaying(true);
    }
  };

  const handleBpm = (val) => {
    setBpm(val);
    synthEngine.setBpm(val);
  };

  const handleMasterVol = (val) => {
    setMasterVol(val);
    synthEngine.setMasterVolume(val / 100);
  };

  const toggleCell = (trackKey, stepIdx) => {
    setPattern((prev) => {
      const next = {
        ...prev,
        [trackKey]: prev[trackKey].map((v, i) => (i === stepIdx ? (v ? 0 : 1) : v)),
      };
      synthEngine.setPattern(next);
      return next;
    });
  };

  const toggleMute = (trackKey) => {
    const nextMuted = !tracksState[trackKey].muted;
    synthEngine.setTrackState(trackKey, { muted: nextMuted });
    setTracksState((prev) => ({
      ...prev,
      [trackKey]: { ...prev[trackKey], muted: nextMuted },
    }));
  };

  const changeTrackVol = (trackKey, val) => {
    const v = val / 100;
    synthEngine.setTrackState(trackKey, { volume: v });
    setTracksState((prev) => ({
      ...prev,
      [trackKey]: { ...prev[trackKey], volume: v },
    }));
  };

  const applyLayerStage = (stageNum) => {
    setLayerStage(stageNum);
    const activeMap = {
      1: ['kick'],
      2: ['kick', 'snare', 'hat'],
      3: ['kick', 'snare', 'hat', 'bass'],
      4: ['kick', 'snare', 'hat', 'bass', 'melody'],
    }[stageNum];

    const updated = {};
    TRACK_META.forEach(({ key }) => {
      const muted = !activeMap.includes(key);
      synthEngine.setTrackState(key, { muted });
      updated[key] = { ...tracksState[key], muted };
    });
    setTracksState(updated);
    if (!synthEngine.isPlaying) {
      synthEngine.setPattern(pattern);
      synthEngine.start();
      setIsPlaying(true);
    }
  };

  const resetDemo = () => {
    const fresh = createDefaultPattern();
    setPattern(fresh);
    synthEngine.setPattern(fresh);
    handleBpm(118);
    const unmuted = {};
    TRACK_META.forEach(({ key }) => {
      synthEngine.setTrackState(key, { muted: false });
      unmuted[key] = { ...tracksState[key], muted: false };
    });
    setTracksState(unmuted);
    setLayerStage(4);
  };

  const clearPattern = () => {
    const empty = {
      kick: Array(16).fill(0),
      snare: Array(16).fill(0),
      hat: Array(16).fill(0),
      bass: Array(16).fill(0),
      melody: Array(16).fill(0),
    };
    setPattern(empty);
    synthEngine.setPattern(empty);
  };

  const triggerDrumPad = (pad) => {
    synthEngine.playPad(pad);
    setActivePad(pad);
    setTimeout(() => setActivePad(null), 150);
  };

  return (
    <div className="lab-core">
      {/* Top Transport & Controls */}
      <div className="lab-transport">
        <div className="lab-transport-left">
          <button
            type="button"
            className="btn btn-primary"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause music laboratory' : 'Play music laboratory'}
          >
            {isPlaying ? <Square size={16} /> : <Play size={16} />}
            {isPlaying ? 'Stop' : 'Play Demo'}
          </button>

          <button type="button" className="btn btn-secondary btn-sm" onClick={resetDemo}>
            <RotateCcw size={14} /> Reset Demo
          </button>

          {!compact && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={clearPattern}>
              Clear Grid
            </button>
          )}
        </div>

        <div className="lab-sliders">
          <label className="lab-slider-field">
            <span className="font-mono">TEMPO: {bpm} BPM</span>
            <input
              type="range"
              min={75}
              max={160}
              value={bpm}
              onChange={(e) => handleBpm(Number(e.target.value))}
            />
          </label>
          <label className="lab-slider-field">
            <span className="font-mono">MASTER: {masterVol}%</span>
            <input
              type="range"
              min={0}
              max={100}
              value={masterVol}
              onChange={(e) => handleMasterVol(Number(e.target.value))}
            />
          </label>
        </div>
      </div>

      {/* Layer-by-Layer Construction */}
      <div className="lab-layer-bar" role="group" aria-label="Layer-by-layer arrangement builder">
        <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
          <Layers size={13} style={{ verticalAlign: 'middle' }} /> LAYER BUILDER:
        </span>
        {[
          { n: 1, label: '1. Kick Pulse' },
          { n: 2, label: '2. + Snare & Hat' },
          { n: 3, label: '3. + Bass Groove' },
          { n: 4, label: '4. + Full Melodic Hook' },
        ].map((st) => (
          <button
            key={st.n}
            type="button"
            onClick={() => applyLayerStage(st.n)}
            className={`btn btn-sm ${layerStage === st.n ? 'btn-primary' : 'btn-secondary'}`}
          >
            {st.label}
          </button>
        ))}
      </div>

      {/* 16-Step Sequencer Grid */}
      <div className="seq-scroll" role="region" aria-label="16-Step Sequencer Grid">
        <div className="seq-table">
          <div className="seq-header-row">
            <div className="seq-track-col font-mono">INSTRUMENT</div>
            <div className="seq-steps-row">
              {Array.from({ length: 16 }, (_, i) => (
                <div
                  key={i}
                  className={`seq-beat-num font-mono ${activeStep === i ? 'is-now' : ''} ${
                    i % 4 === 0 ? 'is-downbeat' : ''
                  }`}
                >
                  {i + 1}
                </div>
              ))}
            </div>
          </div>

          {TRACK_META.map((tr) => {
            const st = tracksState[tr.key];
            return (
              <div key={tr.key} className={`seq-row ${st.muted ? 'is-muted' : ''}`}>
                <div className="seq-track-col">
                  <button
                    type="button"
                    className="seq-mute-btn"
                    onClick={() => toggleMute(tr.key)}
                    aria-label={st.muted ? `Unmute ${tr.label}` : `Mute ${tr.label}`}
                    title={st.muted ? 'Unmute' : 'Mute'}
                  >
                    {st.muted ? <VolumeX size={14} /> : <Volume2 size={14} color={tr.color} />}
                  </button>
                  <div className="seq-track-meta">
                    <span className="seq-track-name">{tr.label}</span>
                    {!compact && (
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={Math.round(st.volume * 100)}
                        onChange={(e) => changeTrackVol(tr.key, Number(e.target.value))}
                        aria-label={`${tr.label} volume`}
                        className="seq-vol-range"
                      />
                    )}
                  </div>
                </div>

                <div className="seq-steps-row">
                  {pattern[tr.key].map((on, stepIdx) => {
                    const isCurrent = activeStep === stepIdx;
                    return (
                      <button
                        key={stepIdx}
                        type="button"
                        onClick={() => toggleCell(tr.key, stepIdx)}
                        aria-label={`${tr.label} step ${stepIdx + 1} ${on ? 'active' : 'off'}`}
                        aria-pressed={Boolean(on)}
                        className={`seq-cell ${on ? 'is-on' : ''} ${isCurrent ? 'is-now' : ''} ${
                          stepIdx % 4 === 0 ? 'is-bar-start' : ''
                        }`}
                        style={on ? { backgroundColor: tr.color, borderColor: tr.color } : undefined}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full Lab Extras: Spectrum Visualizer, Playable Piano, Drum Pads */}
      {!compact && (
        <div className="lab-extras-grid">
          <div className="panel" style={{ background: 'rgba(8,11,20,0.72)' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: 10 }}>Real-Time Frequency Spectrum</h3>
            <canvas
              ref={canvasRef}
              width={480}
              height={130}
              className="lab-canvas"
              aria-label="Live Web Audio frequency spectrum visualizer"
            />
            <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)', margin: '8px 0 0' }}>
              Displays live Web Audio FFT bands from bass (left) to high-frequency harmonics (right).
            </p>
          </div>

          <div className="panel" style={{ background: 'rgba(8,11,20,0.72)' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Disc size={16} color="var(--accent-blue)" /> Live Drum Pads
            </h3>
            <div className="drum-pads-grid">
              {[
                { id: 'kick', name: 'Kick', sub: 'Sub Punch' },
                { id: 'snare', name: 'Snare', sub: 'Backbeat' },
                { id: 'hat', name: 'Hi-Hat', sub: 'High Grid' },
                { id: 'clap', name: 'Clap', sub: 'Pop Accent' },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => triggerDrumPad(p.id)}
                  className={`drum-pad ${activePad === p.id ? 'is-hit' : ''}`}
                >
                  <strong>{p.name}</strong>
                  <small>{p.sub}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="panel lab-piano-panel" style={{ background: 'rgba(8,11,20,0.72)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              <h3 style={{ fontSize: '1rem', margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Piano size={16} color="var(--accent-purple)" /> Playable Topline Synthesizer (C4–C5)
              </h3>
              <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Click, tap, or press keys A–K
              </span>
            </div>

            <div className="piano-row" role="group" aria-label="Playable synthesizer keyboard">
              {PIANO_KEYS.map((k) => (
                <button
                  key={k.note}
                  type="button"
                  onPointerDown={() => {
                    synthEngine.playPianoNote(k.freq);
                    setActivePianoNote(k.note);
                    setTimeout(() => setActivePianoNote(null), 180);
                  }}
                  className={`piano-key ${k.sharp ? 'is-sharp' : 'is-white'} ${
                    activePianoNote === k.note ? 'is-pressed' : ''
                  }`}
                  aria-label={`Play note ${k.note} (keyboard ${k.keyHint})`}
                >
                  <span className="piano-note">{k.note}</span>
                  <span className="piano-hint font-mono">{k.keyHint}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
