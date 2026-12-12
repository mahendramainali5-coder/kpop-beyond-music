import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Copy, Check, ExternalLink, Play, BookMarked, Disc3 } from 'lucide-react';
import { BIBLIOGRAPHY } from '../data/bibliography';
import { TRACKS } from '../data/tracks';
import { usePlayer } from '../context/PlayerContext';
import ChapterPager from '../components/ChapterPager';

const CATEGORIES = [
  'All',
  'Academic Papers',
  'Academic Books & Chapters',
  'Official Statistics',
  'Government Publications',
  'Industry Reports',
  'Multimedia Resources',
];

export default function LibraryPage() {
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState('refs'); // 'refs' | 'music'
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [copiedId, setCopiedId] = useState(null);
  const { playTrackById, currentTrack, isPlaying } = usePlayer();

  const highlightRef = searchParams.get('ref');

  useEffect(() => {
    if (highlightRef) {
      setTab('refs');
      const el = document.getElementById(`ref-${highlightRef}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [highlightRef]);

  const filteredRefs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BIBLIOGRAPHY.filter((b) => {
      const catMatch = category === 'All' || b.category === category;
      const qMatch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.authors.toLowerCase().includes(q) ||
        b.relevance.toLowerCase().includes(q) ||
        String(b.year).includes(q);
      return catMatch && qMatch;
    });
  }, [query, category]);

  const filteredTracks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TRACKS.filter(
      (t) =>
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.eraLabel.toLowerCase().includes(q) ||
        String(t.year).includes(q)
    );
  }, [query]);

  const copyApa = (entry) => {
    navigator.clipboard?.writeText(entry.apa);
    setCopiedId(entry.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="page-shell">
      <div className="container">
        <header className="chapter-header">
          <span className="chapter-eyebrow">Chapter 10 · Verified APA 7 Bibliography & Audio Archive</span>
          <h1 className="chapter-title">Academic Research Library</h1>
          <p className="chapter-lead">
            Every academic source, official statistical portal, and verified music recording used in
            this exhibition. All DOIs were verified directly through Crossref, and all statistics
            were verified against primary government and industry pages.
          </p>
        </header>

        <div
          className="panel-glass"
          style={{
            marginBottom: 24,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 14,
            borderColor: 'rgba(67, 140, 255, 0.4)',
          }}
        >
          <div>
            <strong style={{ display: 'block', fontSize: '1.05rem' }}>
              Printable Academic Research Essay (A4 Ready)
            </strong>
            <span style={{ fontSize: '0.88rem', color: 'var(--text-silver)' }}>
              Open the formatted full paper with abstract, thesis, arguments, counterarguments, and APA 7 bibliography.
            </span>
          </div>
          <a
            href={`${import.meta.env.BASE_URL}report.html`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-sm"
          >
            Open Printable Essay <ExternalLink size={14} />
          </a>
        </div>

        {/* Tabs + Search */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 20,
          }}
        >
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className={`btn btn-sm ${tab === 'refs' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setTab('refs')}
            >
              <BookMarked size={14} /> Research Bibliography ({BIBLIOGRAPHY.length})
            </button>
            <button
              type="button"
              className={`btn btn-sm ${tab === 'music' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setTab('music')}
            >
              <Disc3 size={14} /> Searchable Music Archive ({TRACKS.length})
            </button>
          </div>

          <label style={{ position: 'relative', flex: '1 1 260px', maxWidth: 360 }}>
            <Search
              size={15}
              color="var(--text-muted)"
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tab === 'refs' ? 'Search author, title, year, topic…' : 'Search track, artist, era, year…'}
              aria-label="Search library"
              style={{
                width: '100%',
                padding: '9px 12px 9px 36px',
                borderRadius: 999,
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-obsidian)',
                color: '#fff',
                fontSize: '0.9rem',
              }}
            />
          </label>
        </div>

        {tab === 'refs' ? (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 22 }}>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`btn btn-sm ${category === c ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div style={{ display: 'grid', gap: 14 }}>
              {filteredRefs.map((b) => {
                const highlighted = highlightRef === b.id;
                return (
                  <article
                    key={b.id}
                    id={`ref-${b.id}`}
                    className="panel"
                    style={{
                      borderColor: highlighted ? 'var(--accent-blue)' : 'var(--border-subtle)',
                      background: highlighted ? 'rgba(67, 140, 255, 0.1)' : 'var(--bg-obsidian)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                      <span className="badge badge-blue">{b.category}</span>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          Accessed {b.accessed}
                        </span>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => copyApa(b)}
                        >
                          {copiedId === b.id ? <Check size={13} /> : <Copy size={13} />}
                          {copiedId === b.id ? 'Copied APA 7' : 'Copy APA 7'}
                        </button>
                      </div>
                    </div>

                    <p style={{ margin: '0 0 8px', color: 'var(--text-white)', fontSize: '0.96rem' }}>
                      {b.apa}
                    </p>
                    <p style={{ margin: '0 0 10px', color: 'var(--text-silver)', fontSize: '0.88rem' }}>
                      <strong>Relevance:</strong> {b.relevance}
                    </p>
                    <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: '0.82rem' }}>
                      <a href={b.url} target="_blank" rel="noreferrer">
                        Open Primary Source / DOI <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
                      </a>
                      {b.doi && (
                        <span className="font-mono" style={{ color: 'var(--text-muted)' }}>
                          DOI: {b.doi}
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        ) : (
          <div className="grid-2">
            {filteredTracks.map((t) => {
              const active = currentTrack?.id === t.id && isPlaying;
              return (
                <article key={t.id} className="panel" style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <img
                    src={t.thumbnail}
                    alt={`${t.artist} — ${t.title}`}
                    loading="lazy"
                    style={{ width: 92, height: 69, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <span className="badge" style={{ marginBottom: 6 }}>
                      {t.eraLabel} · {t.year}
                    </span>
                    <h2 style={{ fontSize: '1.1rem', marginBottom: 2 }}>{t.title}</h2>
                    <p style={{ margin: '0 0 6px', color: 'var(--accent-blue)', fontSize: '0.88rem', fontWeight: 600 }}>
                      {t.artist}
                    </p>
                    <p style={{ margin: '0 0 10px', color: 'var(--text-silver)', fontSize: '0.84rem' }}>
                      {t.contextNote}
                    </p>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => playTrackById(t.id)}
                      >
                        <Play size={13} /> {active ? 'Playing' : 'Play in Exhibition'}
                      </button>
                      <a href={t.spotifyUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                        Spotify <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <ChapterPager currentPath="/library" />
      </div>
    </div>
  );
}
