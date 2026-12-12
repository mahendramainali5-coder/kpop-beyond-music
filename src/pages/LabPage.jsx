import React, { useState, useEffect } from 'react';
import { Info } from 'lucide-react';
import { synthEngine } from '../audio/synthEngine';
import MusicLabCore from '../components/MusicLabCore';
import VirtualConcert from '../components/VirtualConcert';
import ChapterPager from '../components/ChapterPager';

export default function LabPage() {
  const [step, setStep] = useState(-1);

  useEffect(() => {
    return () => {
      if (synthEngine.isPlaying) synthEngine.stop();
    };
  }, []);

  return (
    <div className="page-shell">
      <div className="container">
        <header className="chapter-header">
          <span className="chapter-eyebrow">Chapter 04 · Interactive Web Audio Laboratory</span>
          <h1 className="chapter-title">Interactive Music Laboratory & Virtual Stage</h1>
          <p className="chapter-lead">
            Build rhythms layer by layer using browser-synthesized Web Audio API instruments—kick,
            snare, hi-hat, bass, and melodic synth—then watch real-time frequency analysis and
            synchronized concert lightsticks respond to your arrangement.
          </p>
        </header>

        <div
          className="panel"
          style={{
            marginBottom: 24,
            borderColor: 'rgba(67, 140, 255, 0.35)',
            background: 'rgba(67, 140, 255, 0.06)',
            display: 'flex',
            gap: 12,
            alignItems: 'flex-start',
          }}
        >
          <Info size={18} color="#93c5fd" style={{ flexShrink: 0, marginTop: 3 }} />
          <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-silver)' }}>
            <strong style={{ color: '#fff' }}>Educational Composition Notice:</strong> The default
            pattern (&ldquo;Seoul Pulse&rdquo;) is an original educational demonstration built from
            scratch with Web Audio oscillators and filtered noise. It illustrates simplified
            contemporary pop layering rather than a universal formula for K-pop, and uses zero
            copyrighted melodies or samples.
          </p>
        </div>

        <MusicLabCore compact={false} onStepChange={setStep} />

        <VirtualConcert activeStep={step} />

        <ChapterPager currentPath="/lab" />
      </div>
    </div>
  );
}
