import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FlaskConical, CheckCircle2, HelpCircle, ArrowRight } from 'lucide-react';
import Cite from '../components/Cite';
import ProductionStudio from '../components/ProductionStudio';
import ChapterPager from '../components/ChapterPager';

const SCIENCE_MODULES = [
  {
    id: 'rhythm',
    title: '1. Rhythm & Beats Per Minute (BPM)',
    epistemic: 'Established Evidence',
    epistemicType: 'evidence',
    summary:
      'Many contemporary K-pop dance tracks cluster between ~100 and 135 BPM, aligning with natural human movement tempi. Cognitive research on sensorimotor synchronization shows that steady, predictable rhythmic pulses enable listeners to predict beat timing within milliseconds and coordinate bodily movement precisely.',
    caveat:
      'Note: Faster or slower tracks (e.g., 85 BPM ballads or 155+ BPM club hybrids) are also common; no single BPM defines K-pop.',
    citation: 'repp2013',
  },
  {
    id: 'melody',
    title: '2. Melody, Harmony & Predictable Contours',
    epistemic: 'Established Evidence',
    epistemicType: 'evidence',
    summary:
      'Empirical studies of "involuntary musical imagery" (earworms) by Jakubowski et al. (2017) found that catchy tunes tend to pair faster tempos with common, easily singable melodic contours alongside one or two unexpected interval leaps that distinguish the motif.',
    caveat:
      'Scientific scope: This finding applies to Western/global pop song samples in music psychology rather than K-pop exclusively.',
    citation: 'jakubowski2017',
  },
  {
    id: 'hooks',
    title: '3. Musical Hooks & Repetition',
    epistemic: 'Established Evidence + Interpretation',
    epistemicType: 'evidence',
    summary:
      'Short, rhythmically distinct chorus hooks repeated multiple times reduce cognitive load for unfamiliar listeners—including audiences who do not speak Korean—helping melodic memory encode rapidly across repeated listens.',
    caveat:
      'We deliberately avoid speculative claims about "dopamine spikes"; musical memory and familiarity effects are well documented without oversimplifying brain chemistry.',
    citation: 'jakubowski2017',
  },
  {
    id: 'choreo',
    title: '4. Synchronised Choreography & Social Bonding',
    epistemic: 'Established Evidence (General) · Interpretation (K-pop)',
    epistemicType: 'hypothesis',
    summary:
      'Experimental psychology demonstrates that moving in synchrony with others increases perceived social cohesion and cooperation (Wiltermuth & Heath, 2009). Cultural scholars interpret K-pop’s precision group dance ("kalgunmu") and global cover-dance communities as extending this synchrony digitally across borders.',
    caveat:
      'Distinction: Wiltermuth & Heath tested lab synchrony tasks directly; applying that mechanism to online fan cover-dance communities is a scholarly interpretation rather than a direct clinical measurement.',
    citation: 'wiltermuth2009',
  },
  {
    id: 'layering',
    title: '5. Music Production, Layering & Arrangement',
    epistemic: 'Musicological Observation',
    epistemicType: 'evidence',
    summary:
      'Contemporary K-pop arrangements frequently layer sub-bass, crisp percussion, chord pads, and doubled vocal harmonies, adding or muting layers every 4–8 bars to sustain dynamic contrast—a technique you can test directly in Chapter 04’s Web Audio Laboratory.',
    caveat:
      'Production styles vary widely across agencies, independent Korean artists, and acoustic/band genres.',
    citation: 'parc2020',
  },
  {
    id: 'visual',
    title: '6. Visual Storytelling & Multimedia Packaging',
    epistemic: 'Scholarly Analysis',
    epistemicType: 'evidence',
    summary:
      'Following domestic digital piracy in the early 2000s, Korean labels transformed the music video from a promotional afterthought into a central narrative and visual product designed for YouTube and global streaming screens.',
    caveat:
      'High-budget visual production also raises capital barriers for smaller independent Korean musicians.',
    citation: 'ohlee2013',
  },
  {
    id: 'multilingual',
    title: '7. Multilingual Lyrics & Code-Switching',
    epistemic: 'Scholarly Interpretation',
    epistemicType: 'hypothesis',
    summary:
      'Mixing Korean verses with short, rhythmic English chorus phrases creates accessible "anchor points" for international listeners while maintaining Korean linguistic identity—though critics debate whether rising all-English releases dilute local specificity.',
    caveat:
      'Language choice balances commercial export goals against cultural authenticity debates.',
    citation: 'jin2016',
  },
  {
    id: 'algorithms',
    title: '8. Digital Distribution & Recommendation Systems',
    epistemic: 'Scholarly Interpretation / Platform Hypothesis',
    epistemicType: 'hypothesis',
    summary:
      'In MCST’s 2026 Overseas Hallyu Survey, music and short-form clips circulated heavily via OTT video and social media platforms. Scholars hypothesize that short-form recommendation feeds reward compact 15–30 second chorus hooks and participatory dance challenges.',
    caveat:
      'Proprietary platform ranking algorithms (YouTube, TikTok, Spotify) are opaque and cannot be independently audited from outside.',
    citation: 'mcst_kofice2026',
  },
];

export default function SciencePage() {
  const [filter, setFilter] = useState('all');

  const visible = SCIENCE_MODULES.filter((m) =>
    filter === 'all' ? true : m.epistemicType === filter
  );

  return (
    <div className="page-shell">
      <div className="container">
        <header className="chapter-header">
          <span className="chapter-eyebrow">Chapter 03 · Music Cognition, Production & Platforms</span>
          <h1 className="chapter-title">The Science of K-pop & Production Studio</h1>
          <p className="chapter-lead">
            Why do K-pop tracks travel easily across linguistic borders? This chapter separates
            peer-reviewed cognitive science from scholarly interpretation and demonstrates studio
            layering interactively—without unverified neuroscience myths.
          </p>
        </header>

        {/* Epistemic Filter */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 24, alignItems: 'center' }}>
          <span className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            FILTER BY EPISTEMIC STATUS:
          </span>
          {[
            { key: 'all', label: 'All Concepts (8)' },
            { key: 'evidence', label: 'Established Evidence / Observation' },
            { key: 'hypothesis', label: 'Scholarly Interpretation / Hypothesis' },
          ].map((btn) => (
            <button
              key={btn.key}
              type="button"
              onClick={() => setFilter(btn.key)}
              className={`btn btn-sm ${filter === btn.key ? 'btn-primary' : 'btn-secondary'}`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Science Cards */}
        <div className="grid-2" style={{ marginBottom: 40 }}>
          {visible.map((item) => (
            <article key={item.id} className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span
                  className={`badge ${item.epistemicType === 'evidence' ? 'badge-evidence' : 'badge-hypothesis'}`}
                >
                  {item.epistemicType === 'evidence' ? (
                    <CheckCircle2 size={12} />
                  ) : (
                    <HelpCircle size={12} />
                  )}
                  {item.epistemic}
                </span>
                <Cite id={item.citation} />
              </div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: 2 }}>{item.title}</h2>
              <p style={{ margin: 0, color: 'var(--text-silver)', fontSize: '0.94rem' }}>
                {item.summary}
              </p>
              <p
                style={{
                  margin: 'auto 0 0',
                  paddingTop: 10,
                  borderTop: '1px solid var(--border-subtle)',
                  fontSize: '0.82rem',
                  color: 'var(--text-muted)',
                }}
              >
                {item.caveat}
              </p>
            </article>
          ))}
        </div>

        {/* Interactive 6-Stage Production Studio */}
        <ProductionStudio />

        <div
          className="panel-glass"
          style={{
            marginTop: 32,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <FlaskConical size={24} color="var(--accent-blue)" />
            <div>
              <strong style={{ display: 'block' }}>Test These Principles Hands-On</strong>
              <span style={{ fontSize: '0.88rem', color: 'var(--text-silver)' }}>
                Open Chapter 04 to build beats, play the piano, and observe live frequency spectrums.
              </span>
            </div>
          </div>
          <Link to="/lab" className="btn btn-primary">
            Open Music Laboratory <ArrowRight size={16} />
          </Link>
        </div>

        <ChapterPager currentPath="/science" />
      </div>
    </div>
  );
}
