import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer
      className="site-footer"
      style={{
        borderTop: '1px solid var(--border-subtle)',
        padding: '28px 0 36px',
        background: 'rgba(5, 7, 14, 0.75)',
        fontSize: '0.84rem',
        color: 'var(--text-muted)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
          alignItems: 'center',
        }}
      >
        <div>
          <strong style={{ color: 'var(--text-white)' }}>K-POP: BEYOND MUSIC</strong> — Korean
          Culture Final Research Project (2026)
          <br />
          <span>Mainali Utsab (Student ID: 2530108) · Ulsan College</span>
        </div>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <Link to="/library">APA 7 Bibliography</Link>
          <Link to="/numbers">Datasets &amp; Methodology</Link>
          <Link to="/present">Presentation Mode</Link>
        </div>
      </div>
    </footer>
  );
}
