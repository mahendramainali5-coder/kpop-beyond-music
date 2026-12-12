import React, { useState } from 'react';
import { Scale, CheckCircle2, AlertTriangle, BookOpen } from 'lucide-react';
import Cite from '../components/Cite';
import ChapterPager from '../components/ChapterPager';

const SUPPORTING = [
  {
    num: 'Supporting Argument 1',
    title: 'Cultural Exchange & Everyday Soft Power',
    claim:
      'K-pop operates as an effective cultural gateway that transforms international perceptions of South Korea and encourages active engagement with Korean language, food, and society.',
    evidence:
      'In MCST & KOFICE’s 2026 Overseas Hallyu Survey (n = 27,400 across 30 countries), K-pop ranked #1 as the first image associated with Korea for the 9th consecutive year (17.5%), overtaking older Cold War conflict associations. Korean language learners averaged 23.8 study hours per month, and 69.7% of experiencers expressed favorable views of Hallyu.',
    citations: ['nye2008', 'mcst_kofice2026', 'jin2016'],
  },
  {
    num: 'Supporting Argument 2',
    title: 'Economic Scale & Secondary Spillover Effects',
    claim:
      'Organized music production generates substantial export revenue and reinforces demand for adjacent South Korean creative and consumer sectors.',
    evidence:
      'MCST Content Industry Statistics show South Korean music industry exports rose from US$679.6M (2020) to US$1.801B (2024), while total industry sales reached 13.30 trillion KRW. IFPI ranked South Korea #7 globally in recorded music revenues (2023–2025). Furthermore, 64.8% of 2026 survey respondents reported Hallyu influenced their purchases of Korean products.',
    citations: ['mcst_stats2026', 'ifpi2026', 'messerlin2017'],
  },
  {
    num: 'Supporting Argument 3',
    title: 'Digital Technology & Participatory Global Distribution',
    claim:
      'K-pop’s global ascent demonstrates how visual-first digital platforms and participatory fandom networks overcome traditional broadcast and language barriers.',
    evidence:
      'Scholarly analyses show that early domestic digital piracy pushed agencies toward YouTube music videos and synchronized choreography (Oh & Lee, 2013; Parc & Kim, 2020). By 2023, the Korea Foundation tracked 225 million Hallyu fan club members across 119 countries (with K-pop comprising ~68% of clubs), while cover-dance communities turned passive listeners into active cultural co-creators (Oh, 2022).',
    citations: ['ohlee2013', 'parc2020', 'kf2024', 'ohc2022'],
  },
];

const COUNTERS = [
  {
    num: 'Counterargument 1',
    title: 'Hyper-Commercialization & Cultural Homogenization',
    critique:
      'Critics argue that K-pop is primarily a profit-maximizing corporate export machine rather than organic cultural exchange, relying on standardized formulas, English lyrics, and collectible album marketing.',
    response:
      'Evidence confirms rising pushback: 37.5% of respondents in the 2026 Overseas Hallyu Survey agreed with negative perceptions (up 6.8 percentage points since 2021), especially among younger adults in their 20s (42.9%). However, hybridity is not pure erasure; Korean language learning (23.8h/mo) and traditional motifs remain integral alongside commercial packaging.',
    citations: ['lie2019', 'mcst_kofice2026'],
  },
  {
    num: 'Counterargument 2',
    title: 'Artist Welfare, Trainee Debt & Social Pressure',
    critique:
      'If cultural power depends on intensive trainee regimens, contractual asymmetry, severe beauty expectations, and relentless public scrutiny, celebrating K-pop uncritically ignores human costs.',
    response:
      'This critique is central to our thesis rather than dismissed. Political-economy research (Kang, 2014; Kim, 2020) proves that global cultural prestige coexists with precarious creative labor. Meaningful evaluation requires pairing export success with continued labor reform and mental-health accountability.',
    citations: ['kang2014', 'kimg2020', 'elfving2018'],
  },
  {
    num: 'Counterargument 3',
    title: 'Methodological Limits of Measuring Cultural Influence',
    critique:
      'National music statistics mix K-pop with domestic genres, KOFICE surveys sample only people already exposed to Hallyu, and cultural popularity rarely translates directly into diplomatic alignment.',
    response:
      'Acknowledging measurement limits strengthens academic rigor. Following Nye (2008), cultural attraction is diffuse and unpredictable: K-pop builds familiarity and curiosity—not guaranteed geopolitical obedience—and tourism or exports always depend on multiple macroeconomic variables.',
    citations: ['nye2008', 'leehk2018', 'mcst_kofice2026'],
  },
];

export default function DebatePage() {
  const [activeTab, setActiveTab] = useState('all');

  return (
    <div className="page-shell">
      <div className="container">
        <header className="chapter-header">
          <span className="chapter-eyebrow">Chapter 08 · Academic Thesis, Arguments & Limitations</span>
          <h1 className="chapter-title">Research and Debate</h1>
          <p className="chapter-lead">
            Synthesizing empirical economics, cultural sociology, and industry critique to answer the
            project&apos;s central research question without ideological exaggeration.
          </p>
        </header>

        {/* Central Question & Thesis */}
        <section className="grid-2" style={{ marginBottom: 32 }}>
          <div className="panel-glass">
            <span className="badge badge-blue" style={{ marginBottom: 10 }}>Research Question</span>
            <h2 style={{ fontSize: '1.38rem', margin: 0 }}>
              “Is K-pop simply a form of entertainment, or has it become a powerful instrument of South
              Korea&apos;s global cultural influence?”
            </h2>
          </div>
          <div className="panel-glass" style={{ borderColor: 'rgba(124, 92, 255, 0.4)' }}>
            <span className="badge" style={{ marginBottom: 10, color: '#c4b5fd', borderColor: 'rgba(124,92,255,0.45)' }}>
              Central Thesis
            </span>
            <p style={{ margin: 0, fontSize: '0.98rem', color: 'var(--text-white)' }}>
              “K-pop has become an influential medium of South Korean cultural exchange through its
              combination of music, digital technology, international fandom and organised
              entertainment production. However, its global success must also be evaluated alongside
              commercialisation, artist welfare and cultural pressures.”
            </p>
          </div>
        </section>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
          {[
            { id: 'all', label: 'Full Debate (3 Supporting + 3 Counterarguments)' },
            { id: 'support', label: 'Supporting Arguments (3)' },
            { id: 'counter', label: 'Counterarguments & Rebuttals (3)' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`btn btn-sm ${activeTab === t.id ? 'btn-primary' : 'btn-secondary'}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Supporting Arguments */}
        {(activeTab === 'all' || activeTab === 'support') && (
          <section aria-label="Supporting Arguments" style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
              <CheckCircle2 size={20} color="#5eead4" /> Supporting Evidence for Cultural Influence
            </h2>
            <div style={{ display: 'grid', gap: 16 }}>
              {SUPPORTING.map((s) => (
                <article key={s.num} className="panel" style={{ borderLeft: '3px solid #2DD4BF' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                    <span className="badge badge-evidence">{s.num}</span>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {s.citations.map((cid) => (
                        <Cite key={cid} id={cid} />
                      ))}
                    </div>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: 8 }}>{s.title}</h3>
                  <p style={{ margin: '0 0 8px', color: 'var(--text-white)', fontWeight: 500 }}>
                    {s.claim}
                  </p>
                  <p style={{ margin: 0, color: 'var(--text-silver)', fontSize: '0.93rem' }}>
                    {s.evidence}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Counterarguments & Evidence-Based Responses */}
        {(activeTab === 'all' || activeTab === 'counter') && (
          <section aria-label="Counterarguments and Responses" style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
              <Scale size={20} color="#fcd34d" /> Counterarguments &amp; Evidence-Based Responses
            </h2>
            <div style={{ display: 'grid', gap: 16 }}>
              {COUNTERS.map((c) => (
                <article key={c.num} className="panel" style={{ borderLeft: '3px solid #F59E0B' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                    <span className="badge badge-hypothesis">{c.num}</span>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {c.citations.map((cid) => (
                        <Cite key={cid} id={cid} />
                      ))}
                    </div>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: 8 }}>{c.title}</h3>
                  <p style={{ margin: '0 0 10px', color: '#fde68a', fontSize: '0.94rem' }}>
                    <strong>Critique:</strong> {c.critique}
                  </p>
                  <p style={{ margin: 0, color: 'var(--text-silver)', fontSize: '0.93rem' }}>
                    <strong style={{ color: '#fff' }}>Evidence-Based Synthesis:</strong> {c.response}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Research Limitations & Balanced Conclusion */}
        <div className="grid-2">
          <section className="panel" aria-labelledby="limits-heading">
            <h2 id="limits-heading" style={{ fontSize: '1.35rem', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
              <AlertTriangle size={18} color="#fcd34d" /> Explicit Research Limitations
            </h2>
            <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-silver)', display: 'grid', gap: 8, fontSize: '0.92rem' }}>
              <li>
                <strong>Industry aggregation:</strong> Official MCST music statistics aggregate all
                South Korean music genres and live/venue businesses, not idol pop alone.
              </li>
              <li>
                <strong>Survey sampling bias:</strong> MCST/KOFICE surveys sample individuals who
                have <em>already consumed</em> Korean content (n = 27,400 across 30 countries), and
                do not include smaller South Asian markets such as Nepal.
              </li>
              <li>
                <strong>Correlation vs. causation:</strong> Inbound tourism surges (2022–2026)
                coincide with pandemic border reopenings and exchange rates alongside Hallyu interest.
              </li>
              <li>
                <strong>Primary student survey status:</strong> Optional campus survey data remains
                uncollected (0 responses) and is therefore excluded from empirical claims.
              </li>
            </ul>
          </section>

          <section className="panel" aria-labelledby="conc-heading" style={{ borderColor: 'var(--border-strong)' }}>
            <h2 id="conc-heading" style={{ fontSize: '1.35rem', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
              <BookOpen size={18} color="var(--accent-blue)" /> Balanced Conclusion
            </h2>
            <p style={{ color: 'var(--text-silver)', fontSize: '0.94rem', marginTop: 0 }}>
              K-pop is unmistakably more than isolated musical entertainment: it acts as an
              economically significant export ($1.801B in total Korean music exports in 2024) and a
              central catalyst for global cultural curiosity, language study, and everyday cultural
              exchange—including between South Korea and Nepal.
            </p>
            <p style={{ color: 'var(--text-silver)', fontSize: '0.94rem', marginBottom: 0 }}>
              Yet treating K-pop as effortless soft power overlooks commercialization fatigue (37.5%
              negative perception agreement in 2026), intense idol labor pressures, and structural
              inequalities. K-pop&apos;s durability as global cultural power will depend on whether
              creative innovation and fairer artist welfare evolve alongside commercial scale.
            </p>
          </section>
        </div>

        <ChapterPager currentPath="/debate" />
      </div>
    </div>
  );
}
