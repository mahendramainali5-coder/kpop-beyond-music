import React, { useState, useEffect } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { Download, ExternalLink, AlertTriangle } from 'lucide-react';
import GlobalKpopMap from '../components/GlobalKpopMap';
import ChapterPager from '../components/ChapterPager';

const BASE = import.meta.env.BASE_URL;

function ChartMetaFooter({ title, unit, range, source, sourceUrl, method, limitations, summary, csvPath }) {
  return (
    <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border-subtle)', fontSize: '0.84rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
        <span className="badge">Unit: {unit}</span>
        <span className="badge">Period: {range}</span>
        <a
          href={`${BASE}data/${csvPath}`}
          download
          className="btn btn-secondary btn-sm"
          style={{ marginLeft: 'auto' }}
        >
          <Download size={13} /> Download CSV
        </a>
      </div>
      <p style={{ margin: '0 0 6px', color: 'var(--text-silver)' }}>
        <strong style={{ color: '#fff' }}>Accessible Summary:</strong> {summary}
      </p>
      <p style={{ margin: '0 0 6px', color: 'var(--text-muted)' }}>
        <strong style={{ color: 'var(--text-silver)' }}>Methodology:</strong> {method}
      </p>
      <p style={{ margin: '0 0 6px', color: '#fcd34d' }}>
        <AlertTriangle size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
        <strong>Limitations:</strong> {limitations}
      </p>
      <p style={{ margin: 0, color: 'var(--text-muted)' }}>
        <strong>Original Source:</strong>{' '}
        <a href={sourceUrl} target="_blank" rel="noreferrer">
          {source} <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
        </a>
      </p>
    </div>
  );
}

const tooltipStyle = {
  backgroundColor: '#0F1424',
  border: '1px solid rgba(184, 194, 220, 0.25)',
  borderRadius: 10,
  color: '#F4F7FF',
  fontSize: 13,
};

export default function NumbersPage() {
  const [mcst, setMcst] = useState(null);
  const [ifpi, setIfpi] = useState(null);
  const [kf, setKf] = useState(null);
  const [survey, setSurvey] = useState(null);
  const [tourism, setTourism] = useState(null);
  const [mcstView, setMcstView] = useState('exports'); // 'exports' | 'sales' | 'sectors'

  useEffect(() => {
    Promise.all([
      fetch(`${BASE}data/mcst-music-industry.json`).then((r) => r.json()),
      fetch(`${BASE}data/ifpi-global-revenues.json`).then((r) => r.json()),
      fetch(`${BASE}data/kf-hallyu-fans.json`).then((r) => r.json()),
      fetch(`${BASE}data/mcst-hallyu-survey-2026.json`).then((r) => r.json()),
      fetch(`${BASE}data/mcst-inbound-tourism.json`).then((r) => r.json()),
    ])
      .then(([m, i, k, s, t]) => {
        setMcst(m);
        setIfpi(i);
        setKf(k);
        setSurvey(s);
        setTourism(t);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="page-shell">
      <div className="container">
        <header className="chapter-header">
          <span className="chapter-eyebrow">Chapter 05 · Empirical Evidence & Statistical Limitations</span>
          <h1 className="chapter-title">K-pop in Numbers & Global Reach</h1>
          <p className="chapter-lead">
            Every visualization below draws exclusively from verified official datasets (MCST,
            IFPI, Korea Foundation, and KOFICE). Total music industry figures are explicitly
            separated from K-pop-only metrics, and correlation is never presented as proof of
            causation.
          </p>
        </header>

        {/* Key Verified Stat Callouts */}
        <section className="grid-3" aria-label="Verified Headline Metrics" style={{ marginBottom: 28 }}>
          <div className="panel-glass">
            <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--accent-blue)' }}>
              MCST CONTENT STATISTICS · 2024
            </span>
            <div style={{ fontSize: '2.1rem', fontWeight: 700, fontFamily: 'var(--font-display)', margin: '4px 0' }}>
              $1.801B
            </div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-silver)' }}>
              South Korean <strong>total music industry</strong> exports in 2024 (up from $679.6M in
              2020), ranking #2 behind Games ($8.503B).
            </p>
          </div>

          <div className="panel-glass">
            <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--accent-purple)' }}>
              IFPI GLOBAL MUSIC REPORT · 2023–2025
            </span>
            <div style={{ fontSize: '2.1rem', fontWeight: 700, fontFamily: 'var(--font-display)', margin: '4px 0' }}>
              Rank #7
            </div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-silver)' }}>
              South Korea&apos;s global recorded-music market rank inside a US$31.7B global industry
              (2025), where streaming makes up 69.6%.
            </p>
          </div>

          <div className="panel-glass">
            <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--accent-teal)' }}>
              MCST / KOFICE SURVEY · 2026
            </span>
            <div style={{ fontSize: '2.1rem', fontWeight: 700, fontFamily: 'var(--font-display)', margin: '4px 0' }}>
              69.7% / 37.5%
            </div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-silver)' }}>
              69.7% favorable perception alongside 37.5% agreeing with negative Hallyu perceptions
              (n = 27,400 across 30 countries).
            </p>
          </div>
        </section>

        {/* Chart 1: MCST South Korean Music Industry Revenue, Exports & Sector Context */}
        {mcst && (
          <section className="panel" style={{ marginBottom: 28 }} aria-labelledby="chart1-title">
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
              <h2 id="chart1-title" style={{ fontSize: '1.4rem', margin: 0 }}>
                1. South Korean Music Industry Exports, Revenue & Cultural Sector Comparison
              </h2>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {[
                  { id: 'exports', label: 'Music Exports (USD)' },
                  { id: 'sales', label: 'Industry Sales (KRW)' },
                  { id: 'sectors', label: '2024 Cultural Sectors' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMcstView(tab.id)}
                    className={`btn btn-sm ${mcstView === tab.id ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ width: '100%', height: 310 }}>
              <ResponsiveContainer>
                {mcstView === 'exports' ? (
                  <BarChart data={mcst.annual}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(184,194,220,0.12)" />
                    <XAxis dataKey="year" stroke="#B8C2DC" />
                    <YAxis stroke="#B8C2DC" />
                    <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`$${v}M USD`, 'Music Exports']} />
                    <Bar dataKey="exportsMillionUSD" name="Music Exports (Million USD)" fill="#438CFF" radius={[6, 6, 0, 0]} />
                  </BarChart>
                ) : mcstView === 'sales' ? (
                  <AreaChart data={mcst.annual}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(184,194,220,0.12)" />
                    <XAxis dataKey="year" stroke="#B8C2DC" />
                    <YAxis stroke="#B8C2DC" />
                    <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v} Trillion KRW`, 'Total Sales']} />
                    <Area
                      type="monotone"
                      dataKey="salesTrillionKRW"
                      name="Music Industry Sales (Trillion KRW)"
                      stroke="#7C5CFF"
                      fill="rgba(124, 92, 255, 0.25)"
                      strokeWidth={2.5}
                    />
                  </AreaChart>
                ) : (
                  <BarChart data={mcst.culturalExports2024.slice(0, 7)} layout="vertical" margin={{ left: 32 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(184,194,220,0.12)" />
                    <XAxis type="number" stroke="#B8C2DC" />
                    <YAxis type="category" dataKey="sector" stroke="#B8C2DC" width={110} />
                    <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`$${v}M USD`, '2024 Exports']} />
                    <Bar dataKey="exportsMillionUSD" name="2024 Exports (Million USD)" fill="#2DD4BF" radius={[0, 6, 6, 0]} />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>

            <ChartMetaFooter
              unit={
                mcstView === 'sales'
                  ? 'Trillion KRW'
                  : 'Million USD (converted from Thousand USD in official table)'
              }
              range="2020–2024"
              source={mcst.source}
              sourceUrl={mcst.sourceUrl}
              method={mcst.methodology}
              limitations={mcst.limitations}
              summary="Total South Korean music industry sales grew from 6.06T KRW (2020) to 13.30T KRW (2024), while exports climbed from $679.6M to $1,801.4M—making music Korea’s second-largest cultural export after video games ($8,503.5M)."
              csvPath="mcst-music-industry.csv"
            />
          </section>
        )}

        {/* Chart 2 & 3 Grid */}
        <div className="grid-2" style={{ marginBottom: 28 }}>
          {ifpi && (
            <section className="panel" aria-labelledby="chart2-title">
              <h2 id="chart2-title" style={{ fontSize: '1.3rem', marginBottom: 14 }}>
                2. Global Recorded Music Revenues & Streaming Share (IFPI)
              </h2>
              <div style={{ width: '100%', height: 270 }}>
                <ResponsiveContainer>
                  <ComposedChart data={ifpi.annual}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(184,194,220,0.12)" />
                    <XAxis dataKey="year" stroke="#B8C2DC" />
                    <YAxis yAxisId="left" stroke="#438CFF" />
                    <YAxis yAxisId="right" orientation="right" stroke="#2DD4BF" domain={[40, 80]} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Legend />
                    <Bar yAxisId="left" dataKey="revenueBillionUSD" name="Global Revenue ($B)" fill="#438CFF" radius={[5, 5, 0, 0]} />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="totalStreamingSharePct"
                      name="Streaming Share (%)"
                      stroke="#2DD4BF"
                      strokeWidth={2.5}
                      connectNulls={false}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
              <ChartMetaFooter
                unit="Billion USD & % Streaming Share"
                range="2019–2025"
                source={ifpi.source}
                sourceUrl={ifpi.sourceUrl}
                method={ifpi.methodology}
                limitations={ifpi.limitations}
                summary="Global recorded music revenues rose steadily from $20.2B (2019) to $31.7B (2025), while streaming expanded from 56.1% to 69.6%—the digital infrastructure enabling K-pop’s global distribution."
                csvPath="ifpi-global-revenues.csv"
              />
            </section>
          )}

          {kf && (
            <section className="panel" aria-labelledby="chart3-title">
              <h2 id="chart3-title" style={{ fontSize: '1.3rem', marginBottom: 14 }}>
                3. Global Hallyu Fan Community Growth (Korea Foundation)
              </h2>
              <div style={{ width: '100%', height: 270 }}>
                <ResponsiveContainer>
                  <AreaChart data={kf.annual}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(184,194,220,0.12)" />
                    <XAxis dataKey="year" stroke="#B8C2DC" />
                    <YAxis stroke="#B8C2DC" />
                    <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v} Million`, 'Fan Memberships']} />
                    <Area
                      type="monotone"
                      dataKey="fansMillions"
                      name="Hallyu Fans (Millions)"
                      stroke="#EC4899"
                      fill="rgba(236, 72, 153, 0.22)"
                      strokeWidth={2.5}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <ChartMetaFooter
                unit="Million Fan Memberships"
                range="2012–2023"
                source={kf.source}
                sourceUrl={kf.sourceUrl}
                method={kf.methodology}
                limitations={kf.limitations}
                summary="Recorded Hallyu fan memberships grew from 9.26M in 2012 to 225.0M across 119 countries in 2023, with K-pop representing ~68% of the 1,748 tracked communities."
                csvPath="kf-hallyu-fans.csv"
              />
            </section>
          )}
        </div>

        {/* Chart 4 & 5 Grid */}
        <div className="grid-2" style={{ marginBottom: 28 }}>
          {survey && (
            <section className="panel" aria-labelledby="chart4-title">
              <h2 id="chart4-title" style={{ fontSize: '1.3rem', marginBottom: 14 }}>
                4. Overseas Hallyu Survey: Sector Popularity vs. Experience (2026)
              </h2>
              <div style={{ width: '100%', height: 280 }}>
                <ResponsiveContainer>
                  <BarChart data={survey.sectors}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(184,194,220,0.12)" />
                    <XAxis dataKey="sector" stroke="#B8C2DC" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#B8C2DC" domain={[0, 100]} />
                    <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`]} />
                    <Legend />
                    <Bar dataKey="popularityPct" name="Home-Country Popularity (%)" fill="#438CFF" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="experiencePct" name="Respondent Experience (%)" fill="#7C5CFF" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <ChartMetaFooter
                unit="Percentage (%) of respondents"
                range="Nov–Dec 2025 (released Mar 2026)"
                source={survey.source}
                sourceUrl={survey.sourceUrl}
                method={survey.methodology}
                limitations={survey.limitations}
                summary="Among 27,400 overseas Korean-content consumers, Food (55.1%) and Music/K-pop (54.0%) led perceived popularity, while K-pop ranked #1 as the first image associated with South Korea (17.5%)."
                csvPath="mcst-hallyu-survey-2026.csv"
              />
            </section>
          )}

          {tourism && (
            <section className="panel" aria-labelledby="chart5-title">
              <h2 id="chart5-title" style={{ fontSize: '1.3rem', marginBottom: 14 }}>
                5. Inbound Foreign Visitors to South Korea (2019–2026)
              </h2>
              <div style={{ width: '100%', height: 280 }}>
                <ResponsiveContainer>
                  <LineChart data={tourism.annual}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(184,194,220,0.12)" />
                    <XAxis dataKey="year" stroke="#B8C2DC" />
                    <YAxis stroke="#B8C2DC" />
                    <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}M Visitors`, 'Inbound Arrivals']} />
                    <Line
                      type="monotone"
                      dataKey="visitorsMillions"
                      name="Inbound Foreign Tourists (Millions)"
                      stroke="#2DD4BF"
                      strokeWidth={3}
                      dot={{ r: 4, fill: '#2DD4BF' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <ChartMetaFooter
                unit="Million Inbound Arrivals"
                range="2019–Nov 2026*"
                source={tourism.source}
                sourceUrl={tourism.sourceUrl}
                method={tourism.methodology}
                limitations={tourism.limitations}
                summary="Inbound tourism dropped from 17.50M (2019) to 0.97M (2021) during pandemic border closures, before recovering to 18.94M (2025) and surpassing 20M by November 12, 2026 (*partial year milestone)."
                csvPath="mcst-inbound-tourism.csv"
              />
            </section>
          )}
        </div>

        {/* Interactive Global K-pop Map */}
        <GlobalKpopMap surveyData={survey} kfData={kf} />

        <ChapterPager currentPath="/numbers" />
      </div>
    </div>
  );
}
