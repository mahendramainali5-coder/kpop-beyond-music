import React, { useState } from 'react';
import { Scale, ShieldAlert, HeartHandshake, EyeOff, Users, Palette } from 'lucide-react';
import Cite from '../components/Cite';
import ChapterPager from '../components/ChapterPager';

const TOPICS = [
  {
    id: 'training',
    icon: Scale,
    title: '1. Idol Training Systems & Contractual Reform',
    contribution:
      'Structured multi-year training provides vocal coaching, dance instruction, foreign-language education, and studio access that young artists without wealth could rarely afford independently.',
    critique:
      'Political-economy scholars document long trainee hours, uncertain debut odds, trainee debt structures, and power imbalances between large agencies and adolescent trainees—even after South Korea’s 2009 Fair Trade Commission standard-contract reforms capped exclusive contracts at seven years.',
    citations: ['kang2014', 'choi2023', 'kimg2020'],
  },
  {
    id: 'commercial',
    icon: Palette,
    title: '2. Commercialization, Album Packaging & Consumer Pressure',
    contribution:
      'Physical albums packaged with photobooks, randomized photocards, and fan-sign raffle entries sustained physical music revenues during a global streaming era and funded ambitious visual production.',
    critique:
      'Critics highlight hyper-commercialization and environmental waste when fans purchase dozens of identical CDs for collectible photocards or lottery entries. In MCST’s 2026 Overseas Hallyu Survey, 37.5% of respondents agreed with negative perceptions of Hallyu—an increase of 6.8 percentage points over five years—with "excessive commercialization" frequently raised in cultural debates.',
    citations: ['lie2019', 'mcst_kofice2026'],
  },
  {
    id: 'welfare',
    icon: HeartHandshake,
    title: '3. Artist Welfare & Psychological Pressures',
    contribution:
      'Growing public and scholarly scrutiny has pushed several agencies to introduce counseling support, temporary hiatuses for anxiety or exhaustion, and clearer scheduling protections.',
    critique:
      'Structural demands—continuous comeback cycles, intense public scrutiny, strict dietary monitoring, and blurred boundaries between personal life and commercial persona—remain systemic pressures. Academic analysis focuses on institutional accountability rather than sensationalizing personal hardship.',
    citations: ['choi2023', 'kimg2020', 'kang2014'],
  },
  {
    id: 'beauty',
    icon: Users,
    title: '4. Beauty Standards, Public Expectations & Online Harassment',
    contribution:
      'K-pop styling has diversified gender expression in global pop fashion and created aspirational aesthetic creativity for fans worldwide.',
    critique:
      'Scholars note that idol appearance labor reinforces narrow body ideals and intense appearance policing, while social media exposes performers—especially women and young artists—to coordinated online harassment and unforgiving moral expectations.',
    citations: ['elfving2018', 'kimg2020'],
  },
  {
    id: 'privacy',
    icon: EyeOff,
    title: '5. Privacy Intrusion & Fandom Behavior',
    contribution:
      'Organized international fandoms mobilize disaster relief, environmental donations, voter drives, and inclusive peer communities across borders.',
    critique:
      'At the destructive extreme, intrusive "sasaeng" stalking, unauthorized flight/location tracking, parasocial entitlement, and aggressive inter-fandom cyberbullying threaten both artist safety and constructive online discourse.',
    citations: ['kimsy2020', 'jinyoon2016'],
  },
  {
    id: 'identity',
    icon: ShieldAlert,
    title: '6. Cultural Representation & Hybridity Debates',
    contribution:
      'K-pop demonstrates that non-Western pop music can achieve global chart relevance while foregrounding Korean language, visual motifs, and collaborative transnational songwriting.',
    critique:
      'Debates continue over whether increasing English-only singles and globalized pop templates dilute Korean cultural distinctiveness ("cultural amnesia") or reflect natural cosmopolitan evolution, alongside ongoing discussions over respectful borrowing from Black, Latin, and global musical traditions.',
    citations: ['lie2019', 'shin2009', 'jin2016'],
  },
];

export default function SpotlightPage() {
  const [viewMode, setViewMode] = useState('balanced'); // 'balanced' | 'critique' | 'contribution'

  return (
    <div className="page-shell">
      <div className="container">
        <header className="chapter-header">
          <span className="chapter-eyebrow">Chapter 07 · Critical Perspectives & Ethics</span>
          <h1 className="chapter-title">Behind the Spotlight</h1>
          <p className="chapter-lead">
            A credible cultural assessment cannot stop at chart records and export totals. Below is
            a respectful, evidence-based examination of structural labor practices,
            commercialization, beauty norms, privacy, and fandom dynamics—avoiding gossip or
            sensationalism.
          </p>
        </header>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 26, alignItems: 'center' }}>
          <span className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            ANALYTICAL LENS:
          </span>
          {[
            { id: 'balanced', label: 'Balanced Side-by-Side' },
            { id: 'contribution', label: 'Highlight Structural Strengths' },
            { id: 'critique', label: 'Highlight Structural Critiques' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setViewMode(m.id)}
              className={`btn btn-sm ${viewMode === m.id ? 'btn-primary' : 'btn-secondary'}`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gap: 20 }}>
          {TOPICS.map((t) => {
            const Icon = t.icon;
            return (
              <article key={t.id} className="panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
                  <h2 style={{ fontSize: '1.35rem', margin: 0, display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Icon size={20} color="var(--accent-blue)" /> {t.title}
                  </h2>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {t.citations.map((cid) => (
                      <Cite key={cid} id={cid} />
                    ))}
                  </div>
                </div>

                <div className={viewMode === 'balanced' ? 'grid-2' : undefined}>
                  {(viewMode === 'balanced' || viewMode === 'contribution') && (
                    <div
                      style={{
                        padding: 16,
                        borderRadius: 12,
                        background: 'rgba(45, 212, 191, 0.06)',
                        border: '1px solid rgba(45, 212, 191, 0.25)',
                      }}
                    >
                      <span className="badge badge-evidence" style={{ marginBottom: 8 }}>
                        Positive Contribution / Institutional Role
                      </span>
                      <p style={{ margin: 0, fontSize: '0.93rem', color: 'var(--text-silver)' }}>
                        {t.contribution}
                      </p>
                    </div>
                  )}

                  {(viewMode === 'balanced' || viewMode === 'critique') && (
                    <div
                      style={{
                        padding: 16,
                        borderRadius: 12,
                        background: 'rgba(251, 113, 133, 0.06)',
                        border: '1px solid rgba(251, 113, 133, 0.25)',
                      }}
                    >
                      <span
                        className="badge"
                        style={{
                          marginBottom: 8,
                          color: '#fecdd3',
                          borderColor: 'rgba(251,113,133,0.45)',
                          background: 'rgba(251,113,133,0.1)',
                        }}
                      >
                        Legitimate Criticism & Structural Cost
                      </span>
                      <p style={{ margin: 0, fontSize: '0.93rem', color: 'var(--text-silver)' }}>
                        {t.critique}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <ChapterPager currentPath="/spotlight" />
      </div>
    </div>
  );
}
