import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Presentation, Disc3 } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import './Navigation.css';

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const currentChapterIndex = CHAPTERS.findIndex((c) => c.path === location.pathname);
  const progressPct =
    currentChapterIndex >= 0 ? ((currentChapterIndex + 1) / CHAPTERS.length) * 100 : 10;

  return (
    <header className="site-nav">
      <div className="nav-inner container">
        <Link to="/" className="nav-brand" onClick={() => setMenuOpen(false)}>
          <Disc3 size={20} className="brand-icon" />
          <span>
            <strong>K-POP: BEYOND MUSIC</strong>
            <small>Ulsan College · Research Exhibition</small>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Primary Exhibition Navigation">
          {CHAPTERS.map((ch) => (
            <NavLink
              key={ch.path}
              to={ch.path}
              end={ch.path === '/'}
              className={({ isActive }) => `nav-pill ${isActive ? 'is-active' : ''}`}
            >
              <span className="font-mono nav-num">{ch.num}</span>
              <span>{ch.shortTitle}</span>
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <Link to="/present" className="btn btn-primary btn-sm present-cta">
            <Presentation size={14} /> <span>Present</span>
          </Link>
          <button
            type="button"
            className="nav-burger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Exhibition progress line */}
      <div className="nav-progress-track" aria-hidden="true">
        <div className="nav-progress-fill" style={{ width: `${progressPct}%` }} />
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Chapter menu">
          <div className="mobile-drawer-list">
            {CHAPTERS.map((ch) => (
              <NavLink
                key={ch.path}
                to={ch.path}
                end={ch.path === '/'}
                className={({ isActive }) => `mobile-nav-item ${isActive ? 'is-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="font-mono">{ch.num}</span>
                <div>
                  <strong>{ch.title}</strong>
                  <small>{ch.subtitle}</small>
                </div>
              </NavLink>
            ))}
            <Link
              to="/present"
              className="btn btn-primary"
              onClick={() => setMenuOpen(false)}
              style={{ marginTop: 10 }}
            >
              <Presentation size={16} /> Launch Presentation Mode
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
