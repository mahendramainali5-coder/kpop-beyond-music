import React, { useState } from 'react';
import { Sparkles, Lightbulb } from 'lucide-react';
import Cite from './Cite';

const LIGHT_MODES = [
  { id: 'blue', label: 'Electric Blue', color: '#438CFF' },
  { id: 'purple', label: 'Violet Ocean', color: '#7C5CFF' },
  { id: 'teal', label: 'Cyber Mint', color: '#2DD4BF' },
  { id: 'rose', label: 'Arena Rose', color: '#FB7185' },
];

export default function VirtualConcert({ activeStep }) {
  const [lightMode, setLightMode] = useState(LIGHT_MODES[0]);
  const [strobeEnabled, setStrobeEnabled] = useState(true);

  const isBeat = activeStep >= 0 && activeStep % 4 === 0;
  const isHalfBeat = activeStep >= 0 && activeStep % 2 === 0;

  return (
    <section className="panel" aria-labelledby="concert-heading" style={{ marginTop: 32 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 16,
        }}
      >
        <div>
          <span className="badge badge-blue" style={{ marginBottom: 8 }}>
            Virtual Concert Stage · Beat-Synced Lightsticks
          </span>
          <h2 id="concert-heading" style={{ fontSize: '1.6rem', margin: 0 }}>
            Synchronized Fandom & Live Stage Lighting
          </h2>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          {LIGHT_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setLightMode(m)}
              className={`btn btn-sm ${lightMode.id === m.id ? 'btn-primary' : 'btn-secondary'}`}
              style={
                lightMode.id === m.id
                  ? { background: m.color, borderColor: m.color, color: '#080B14' }
                  : undefined
              }
            >
              {m.label}
            </button>
          ))}
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setStrobeEnabled((s) => !s)}
          >
            <Lightbulb size={14} /> {strobeEnabled ? 'Beat Pulse ON' : 'Static Glow'}
          </button>
        </div>
      </div>

      {/* Stage Viewport */}
      <div
        style={{
          position: 'relative',
          height: 260,
          borderRadius: 16,
          overflow: 'hidden',
          background: '#05070e',
          border: '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 20,
        }}
      >
        {/* Dynamic CSS Spotlights */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: `
              radial-gradient(ellipse 35% 90% at 25% 0%, ${lightMode.color}${
              strobeEnabled && isBeat ? '66' : '28'
            }, transparent 70%),
              radial-gradient(ellipse 35% 90% at 75% 0%, ${lightMode.color}${
              strobeEnabled && isHalfBeat ? '55' : '24'
            }, transparent 70%)
            `,
            transition: 'background 0.14s ease',
          }}
        />

        <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="font-mono badge" style={{ background: 'rgba(8,11,20,0.75)' }}>
            {activeStep >= 0 ? `SYNCED TO LAB STEP ${activeStep + 1}/16` : 'PRESS PLAY IN LAB ABOVE TO SYNC'}
          </span>
          <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-silver)' }}>
            Wireless Lightstick Simulation
          </span>
        </div>

        {/* Center Stage Banner */}
        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
          <Sparkles
            size={28}
            color={lightMode.color}
            style={{
              transform: strobeEnabled && isBeat ? 'scale(1.22)' : 'scale(1)',
              transition: 'transform 0.12s ease',
            }}
          />
          <p style={{ margin: '6px 0 0', fontSize: '0.92rem', color: 'var(--text-silver)' }}>
            In live K-pop arenas, Bluetooth/RF lightsticks unify thousands of fans into a collective
            visual instrument <Cite id="kimsy2020" />.
          </p>
        </div>

        {/* Lightstick Crowd Wave */}
        <div
          aria-hidden="true"
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'flex-end',
            gap: 6,
            height: 46,
          }}
        >
          {Array.from({ length: 18 }, (_, i) => {
            const lit = activeStep < 0 || (activeStep + i) % 4 === 0 || isBeat;
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  transform: strobeEnabled && isHalfBeat && i % 2 === 0 ? 'translateY(-6px)' : 'translateY(0)',
                  transition: 'transform 0.15s ease',
                }}
              >
                <div
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: '50%',
                    background: lit ? lightMode.color : 'rgba(255,255,255,0.2)',
                    boxShadow: lit ? `0 0 14px ${lightMode.color}` : 'none',
                  }}
                />
                <div style={{ width: 3, height: 14, background: 'rgba(255,255,255,0.25)', borderRadius: 2 }} />
              </div>
            );
          })}
        </div>
      </div>

      <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '10px 0 0' }}>
        Technical transparency: Stage pulses synchronize directly to the Laboratory&apos;s own Web
        Audio beat clock above (external YouTube streams cannot be frequency-analyzed due to browser
        cross-origin audio security).
      </p>
    </section>
  );
}
