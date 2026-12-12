import React from 'react';
import { Link } from 'react-router-dom';
import { BIB_MAP } from '../data/bibliography';

export default function Cite({ id, extra = '' }) {
  const entry = BIB_MAP[id];
  if (!entry) return null;
  return (
    <Link
      to={`/library?ref=${id}`}
      className="cite-link"
      title={`${entry.apa}`}
      aria-label={`Citation: ${entry.shortLabel}. Open in Research Library.`}
    >
      ({entry.shortLabel}
      {extra ? `, ${extra}` : ''})
    </Link>
  );
}
