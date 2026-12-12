import React from 'react';
import { ClipboardList, Download, AlertCircle } from 'lucide-react';

const BASE = import.meta.env.BASE_URL;

const QUESTIONS = [
  '1. Did K-pop influence your initial interest in South Korea? (1–5 Likert scale)',
  '2. Has listening to K-pop encouraged you to learn the Korean language (Hangul / TOPIK)? (Yes / Somewhat / No)',
  '3. Has K-pop influenced your interest in Korean food, fashion, or beauty products? (Yes / Somewhat / No)',
  '4. Did K-pop affect your desire to visit or study in South Korea? (Yes / Somewhat / No)',
  '5. What do you consider K-pop’s most significant positive AND most significant negative cultural influence? (Open-ended)',
];

export default function SurveySection() {
  return (
    <section className="panel" aria-labelledby="survey-heading" style={{ marginTop: 40 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
        <div>
          <span className="badge" style={{ marginBottom: 8 }}>
            <ClipboardList size={12} /> Optional Original Research Instrument
          </span>
          <h2 id="survey-heading" style={{ fontSize: '1.6rem', margin: 0 }}>
            International Student Cultural Influence Survey Kit
          </h2>
        </div>
        <a href={`${BASE}data/student-survey-template.csv`} download className="btn btn-secondary btn-sm">
          <Download size={14} /> Download Blank CSV Template
        </a>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div>
          <h3 style={{ fontSize: '1.08rem', marginBottom: 10 }}>Approved Questionnaire Design</h3>
          <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-silver)', display: 'grid', gap: 8, fontSize: '0.92rem' }}>
            {QUESTIONS.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </div>

        <div
          className="panel"
          style={{
            background: 'rgba(245, 158, 11, 0.06)',
            borderColor: 'rgba(245, 158, 11, 0.35)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#fcd34d', marginBottom: 8 }}>
            <AlertCircle size={18} />
            <strong>Current Empirical Results Status</strong>
          </div>
          <p style={{ margin: '0 0 8px', color: 'var(--text-white)', fontWeight: 600 }}>
            Survey data not yet collected (0 verified responses recorded).
          </p>
          <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-silver)' }}>
            In strict adherence to academic integrity, no simulated or placeholder participant data
            is shown. If the student administers this anonymous questionnaire among peers at Ulsan
            College, real aggregated rows can be added to <code>public/data/student-survey-template.csv</code>.
          </p>
        </div>
      </div>
    </section>
  );
}
