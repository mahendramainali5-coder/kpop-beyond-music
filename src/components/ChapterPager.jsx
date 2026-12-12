import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';

export default function ChapterPager({ currentPath }) {
  const idx = CHAPTERS.findIndex((c) => c.path === currentPath);
  if (idx === -1) return null;
  const prev = idx > 0 ? CHAPTERS[idx - 1] : null;
  const next = idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;

  return (
    <nav className="chapter-pager" aria-label="Chapter pagination">
      <div>
        {prev && (
          <Link to={prev.path} className="btn btn-secondary">
            <ArrowLeft size={16} /> Ch. {prev.num}: {prev.shortTitle}
          </Link>
        )}
      </div>
      <div>
        {next && (
          <Link to={next.path} className="btn btn-primary">
            Ch. {next.num}: {next.shortTitle} <ArrowRight size={16} />
          </Link>
        )}
      </div>
    </nav>
  );
}
