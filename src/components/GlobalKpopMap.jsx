import React, { useState, useEffect, useMemo } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import { Globe, Info } from 'lucide-react';

const BASE = import.meta.env.BASE_URL;

// Verified geographic coordinates (longitude, latitude) for Top 5 KF 2023 countries
const TOP5_MARKERS = [
  { name: 'China', coords: [104.2, 35.8], fansMillions: 100.8, note: '100.8M fans (resumed airing K-dramas in 2022)' },
  { name: 'Mexico', coords: [-102.5, 23.6], fansMillions: 27.8, note: '27.8M fans (led ~80% YoY Americas surge)' },
  { name: 'Thailand', coords: [100.9, 15.8], fansMillions: 19.5, note: '19.5M fans; highest individual club count (123)' },
  { name: 'United States', coords: [-98.5, 39.8], fansMillions: 16.7, note: '16.7M fans; major touring & streaming market' },
  { name: 'Vietnam', coords: [108.2, 14.1], fansMillions: 12.1, note: '12.1M fans; strong Southeast Asian community' },
];

export default function GlobalKpopMap({ surveyData, kfData }) {
  const [worldGeo, setWorldGeo] = useState(null);
  const [mode, setMode] = useState('survey'); // 'survey' | 'kf'
  const [selectedInfo, setSelectedInfo] = useState(null);

  useEffect(() => {
    fetch(`${BASE}data/world-110m.json`)
      .then((r) => r.json())
      .then((topo) => {
        const countries = feature(topo, topo.objects.countries);
        // Exclude Antarctica (010) for balanced museum framing
        countries.features = countries.features.filter((f) => String(f.id) !== '010');
        setWorldGeo(countries);
      })
      .catch(() => setWorldGeo(null));
  }, []);

  const projection = useMemo(
    () => geoNaturalEarth1().scale(175).translate([460, 240]),
    []
  );
  const pathGen = useMemo(() => geoPath(projection), [projection]);

  const surveyedMap = useMemo(() => {
    const map = {};
    (surveyData?.surveyedCountries30 || []).forEach((c) => {
      map[String(c.isoNumeric).padStart(3, '0')] = c;
    });
    return map;
  }, [surveyData]);

  const getFill = (geoFeature) => {
    const id = String(geoFeature.id).padStart(3, '0');
    const c = surveyedMap[id];
    if (mode === 'survey') {
      if (!c) return '#131a2e';
      if (c.favorability2026Pct) return '#438CFF';
      return '#2c4c8a';
    }
    const top = (kfData?.topCountries2023 || []).find((x) => x.isoNumeric === id);
    return top ? '#7C5CFF' : '#131a2e';
  };

  return (
    <section className="panel" aria-labelledby="map-heading" style={{ marginTop: 28 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: 14,
          marginBottom: 16,
        }}
      >
        <div>
          <span className="badge badge-blue" style={{ marginBottom: 8 }}>
            <Globe size={12} /> Interactive World Choropleth · Verified Data Only
          </span>
          <h2 id="map-heading" style={{ fontSize: '1.6rem', margin: 0 }}>
            Global Distribution of Surveyed Regions & Hallyu Communities
          </h2>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => {
              setMode('survey');
              setSelectedInfo(null);
            }}
            className={`btn btn-sm ${mode === 'survey' ? 'btn-primary' : 'btn-secondary'}`}
          >
            2026 MCST Survey (30 Regions)
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('kf');
              setSelectedInfo(null);
            }}
            className={`btn btn-sm ${mode === 'kf' ? 'btn-primary' : 'btn-secondary'}`}
          >
            KF Top 5 Countries (2023)
          </button>
        </div>
      </div>

      <div
        style={{
          background: '#050811',
          borderRadius: 14,
          border: '1px solid var(--border-subtle)',
          padding: 12,
          overflow: 'hidden',
        }}
      >
        {worldGeo ? (
          <svg
            viewBox="0 0 920 460"
            role="img"
            aria-label="World map showing verified MCST/KOFICE surveyed regions and Korea Foundation top 5 countries"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          >
            <g>
              {worldGeo.features.map((f) => {
                const id = String(f.id).padStart(3, '0');
                const surveyEntry = surveyedMap[id];
                const kfEntry = (kfData?.topCountries2023 || []).find((x) => x.isoNumeric === id);
                const label =
                  surveyEntry?.name || kfEntry?.country || f.properties?.name || `Region ${id}`;
                return (
                  <path
                    key={id + label}
                    d={pathGen(f)}
                    fill={getFill(f)}
                    stroke="rgba(184, 194, 220, 0.22)"
                    strokeWidth={0.6}
                    style={{ cursor: 'pointer', transition: 'fill 0.2s' }}
                    tabIndex={0}
                    onClick={() => {
                      if (mode === 'survey') {
                        setSelectedInfo(
                          surveyEntry
                            ? {
                                title: surveyEntry.name,
                                detail: surveyEntry.favorability2026Pct
                                  ? `Published 2026 MCST/KOFICE favorability: ${surveyEntry.favorability2026Pct}% among Korean-content experiencers.`
                                  : surveyEntry.favorability2024Pct
                                  ? `Included in 2026 30-country survey (2024 published favorability: ${surveyEntry.favorability2024Pct}%). Country-specific 2026 figure not separately published in press summary.`
                                  : `Included in MCST/KOFICE 2026 30-country sample (overall 30-country favorability: 69.7%).${
                                      surveyEntry.yoyDeltaPp
                                        ? ` YoY favorability change: +${surveyEntry.yoyDeltaPp} percentage points.`
                                        : ''
                                    }`,
                              }
                            : {
                                title: label,
                                detail: 'Not included in the 30-country MCST/KOFICE Overseas Hallyu Survey — no data.',
                              }
                        );
                      } else {
                        setSelectedInfo(
                          kfEntry
                            ? {
                                title: kfEntry.country,
                                detail: `Korea Foundation 2023 report: ${kfEntry.fansMillions}M Hallyu fan club members (${kfEntry.note}).`,
                              }
                            : {
                                title: label,
                                detail: 'Country-level fan total not individually broken out in the Korea Foundation top-5 summary (119 countries total = 225M fans).',
                              }
                        );
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') e.currentTarget.dispatchEvent(new Event('click', { bubbles: true }));
                    }}
                  />
                );
              })}

              {mode === 'kf' &&
                TOP5_MARKERS.map((m) => {
                  const pt = projection(m.coords);
                  if (!pt) return null;
                  const r = Math.max(6, Math.sqrt(m.fansMillions) * 2.2);
                  return (
                    <g
                      key={m.name}
                      transform={`translate(${pt[0]}, ${pt[1]})`}
                      style={{ cursor: 'pointer' }}
                      onClick={() =>
                        setSelectedInfo({
                          title: `${m.name} — ${m.fansMillions}M Fans`,
                          detail: `Korea Foundation / MOFA (Dec 2023): ${m.note}.`,
                        })
                      }
                    >
                      <circle r={r} fill="rgba(67, 140, 255, 0.45)" stroke="#93c5fd" strokeWidth={1.5} />
                      <text
                        y={-r - 4}
                        textAnchor="middle"
                        fill="#F4F7FF"
                        fontSize="10"
                        fontWeight="600"
                      >
                        {m.name} ({m.fansMillions}M)
                      </text>
                    </g>
                  );
                })}
            </g>
          </svg>
        ) : (
          <p style={{ padding: 24, textAlign: 'center', color: 'var(--text-muted)' }}>
            Loading Natural Earth geographic boundaries…
          </p>
        )}
      </div>

      {/* Legend + Selected Country Inspector */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          marginTop: 14,
        }}
      >
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: '0.8rem', color: 'var(--text-silver)' }}>
          {mode === 'survey' ? (
            <>
              <span><strong style={{ color: '#438CFF' }}>■</strong> Published country % (2026)</span>
              <span><strong style={{ color: '#2c4c8a' }}>■</strong> In 30-country MCST sample</span>
              <span><strong style={{ color: '#1e293b' }}>■</strong> Not surveyed (no data)</span>
            </>
          ) : (
            <>
              <span><strong style={{ color: '#7C5CFF' }}>■</strong> Top 5 reported countries (Dec 2023)</span>
              <span>● Circle area reflects KF fan count (12.1M–100.8M)</span>
            </>
          )}
        </div>

        <div style={{ fontSize: '0.85rem', color: 'var(--text-white)' }}>
          {selectedInfo ? (
            <span>
              <strong style={{ color: 'var(--accent-blue)' }}>{selectedInfo.title}:</strong>{' '}
              {selectedInfo.detail}
            </span>
          ) : (
            <span style={{ color: 'var(--text-muted)' }}>
              Click any country or marker to inspect verified survey status.
            </span>
          )}
        </div>
      </div>

      <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 10, marginBottom: 0 }}>
        <Info size={12} style={{ verticalAlign: 'middle' }} /> Methodological discipline: Unsurveyed
        nations (including Nepal, which is not one of the 30 KOFICE sample countries) are explicitly
        labeled &ldquo;no data&rdquo; rather than interpolated.
      </p>
    </section>
  );
}
