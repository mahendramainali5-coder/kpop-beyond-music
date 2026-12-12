import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, Award } from 'lucide-react';
import ChapterPager from '../components/ChapterPager';

const QUESTIONS = [
  {
    q: '1. Why is Seo Taiji and Boys’ 1992 debut ("Nan Arayo") widely regarded as a structural turning point in Korean popular music?',
    options: [
      'It was the first Korean song played on American radio.',
      'It shifted Korean pop from adult broadcast ballads/trot toward youth-oriented hip-hop rhythm, rap cadence, and dance production.',
      'It introduced the seven-year Fair Trade Commission idol contract.',
      'It was funded directly by the Ministry of Culture as an export grant.',
    ],
    correct: 1,
    explanation:
      'Seo Taiji and Boys fused American new-jack-swing/hip-hop rhythms with Korean lyrics and youth dance culture, transforming pop music into a teenager-driven industry (Lie, 2019).',
    chapterPath: '/evolution',
    chapterLabel: 'Chapter 02: Evolution',
  },
  {
    q: '2. What is the key methodological caveat regarding "generational" labels (1st–5th Generation) in K-pop?',
    options: [
      'They are official legal classifications assigned by the Korean Copyright Commission.',
      'Each generation lasts exactly five years by law.',
      'They are informal journalistic and industry conventions whose boundaries vary by source.',
      'They depend solely on whether songs are sung in English.',
    ],
    correct: 2,
    explanation:
      'K-pop generational boundaries are informal historical markers rather than rigid academic categories, and exact cut-off years differ across scholars and media.',
    chapterPath: '/evolution',
    chapterLabel: 'Chapter 02: Evolution',
  },
  {
    q: '3. According to Jakubowski et al. (2017), which melodic features help make popular tunes memorable ("earworms")?',
    options: [
      'Random, unpredictable atonal melodies with no rhythmic pulse.',
      'Faster tempo, common predictable melodic contours, and one or two distinctive interval leaps.',
      'Direct stimulation of a single "K-pop dopamine center" in the brain.',
      'Excluding all repetition from chorus sections.',
    ],
    correct: 1,
    explanation:
      'Jakubowski et al. (2017) empirically linked faster tempo, conventional melodic contour, and unusual interval leaps to involuntary musical imagery—without relying on oversimplified dopamine myths.',
    chapterPath: '/science',
    chapterLabel: 'Chapter 03: Science',
  },
  {
    q: '4. When reading MCST’s $1.801B South Korean music export figure (2024), what distinction must an accurate researcher make?',
    options: [
      'It measures only BTS and BLACKPINK album sales.',
      'It covers the entire South Korean music industry—not K-pop idol acts alone.',
      'It excludes all physical albums and live concerts.',
      'It proves music is larger than South Korea’s video game exports.',
    ],
    correct: 1,
    explanation:
      'MCST Content Industry Statistics measure the entire Korean music sector (and game exports remain larger at $8.503B in 2024). Distinguishing total music industry data from K-pop alone is essential.',
    chapterPath: '/numbers',
    chapterLabel: 'Chapter 05: Numbers',
  },
  {
    q: '5. What important sampling limitation applies to the 2026 MCST/KOFICE Overseas Hallyu Survey (69.7% favorability)?',
    options: [
      'It surveyed only South Korean domestic university students.',
      'It surveyed only individuals across 30 regions who had already experienced Korean cultural content.',
      'It excluded K-pop from its 14 cultural categories.',
      'It asked no questions about negative perceptions.',
    ],
    correct: 1,
    explanation:
      'Because KOFICE samples 27,400 individuals who have already experienced Korean content, its percentages cannot be generalized to the entire population of each country.',
    chapterPath: '/numbers',
    chapterLabel: 'Chapter 05: Numbers',
  },
  {
    q: '6. In the 2026 Overseas Hallyu Survey, which cultural activity recorded the highest average monthly time commitment (23.8 hours/month)?',
    options: [
      'Watching Korean animation',
      'Korean language learning',
      'Reading print magazines',
      'Buying cosmetics offline',
    ],
    correct: 1,
    explanation:
      'Korean language learning averaged 23.8 hours per month (and US$29.3 monthly spending), demonstrating how pop-culture curiosity can deepen into sustained linguistic study.',
    chapterPath: '/culture',
    chapterLabel: 'Chapter 06: Culture',
  },
  {
    q: '7. How did domestic digital piracy in the early 2000s unintentionally accelerate K-pop’s global spread ("Hallyu 2.0")?',
    options: [
      'It ended music video production permanently.',
      'It pushed agencies away from relying solely on domestic CDs toward visual YouTube releases, social platforms, and performance revenue.',
      'It forced the Korean government to ban YouTube.',
      'It eliminated synchronized dance from pop stages.',
    ],
    correct: 1,
    explanation:
      'As domestic physical sales collapsed in the early 2000s, Korean labels leaned into visually compelling YouTube MVs, point choreography, and international live performance (Oh & Lee, 2013; Parc & Kim, 2020).',
    chapterPath: '/science',
    chapterLabel: 'Chapter 03: Science',
  },
  {
    q: '8. Why is Nepal–South Korea cultural exchange an instructive case study beyond standard Western/East Asian markets?',
    options: [
      'Nepal was the #1 country in KOFICE’s 2026 survey.',
      'It combines youth pop-culture interest with structured Korean language study for the bilateral EPS-TOPIK program and university study mobility.',
      'Nepal exports more music to Korea than Japan.',
      'Korean is an official national language of Nepal.',
    ],
    correct: 1,
    explanation:
      'Nepal is not sampled in KOFICE’s 30-country survey, yet tens of thousands learn Korean for the G2G Employment Permit System (EPS-TOPIK) alongside university study and Hallyu media interest.',
    chapterPath: '/culture',
    chapterLabel: 'Chapter 06: Culture',
  },
  {
    q: '9. Which critical finding from MCST’s 2026 survey challenges claims that Hallyu faces zero international pushback?',
    options: [
      '37.5% of respondents agreed with negative perceptions of Hallyu (up 6.8 percentage points from 2021).',
      'K-pop ranked last among Korea associations.',
      'Zero respondents in Asia-Pacific had heard of Korean food.',
      'Global recorded music revenues declined for five straight years.',
    ],
    correct: 0,
    explanation:
      'MCST explicitly reported 37.5% agreement with negative perceptions (higher in the Middle East at 51.1% and among respondents in their 20s at 42.9%), underscoring commercialization fatigue and critical pushback.',
    chapterPath: '/spotlight',
    chapterLabel: 'Chapter 07: Spotlight',
  },
  {
    q: '10. Why should researchers avoid claiming that K-pop alone caused South Korea’s post-2022 inbound tourism surge?',
    options: [
      'Because Korea has no inbound tourism statistics.',
      'Because pandemic border reopenings, airline capacity, business travel, and exchange rates strongly shape arrival numbers alongside cultural interest.',
      'Because tourists never visit music or palace sites.',
      'Because inbound tourism fell in 2024.',
    ],
    correct: 1,
    explanation:
      'Correlation is not causation: post-COVID recovery from 0.97M (2021) to 18.94M (2025) and 20M+ (2026) reflects border reopenings and macroeconomic conditions alongside Hallyu visibility.',
    chapterPath: '/debate',
    chapterLabel: 'Chapter 08: Debate',
  },
];

export default function QuizPage() {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = QUESTIONS[idx];
  const answered = selected !== null;

  const choose = (optIdx) => {
    if (answered) return;
    setSelected(optIdx);
    if (optIdx === current.correct) setScore((s) => s + 1);
  };

  const next = () => {
    if (idx + 1 >= QUESTIONS.length) {
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };

  const restart = () => {
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (finished) return;
      if (['1', '2', '3', '4'].includes(e.key) && !answered) {
        choose(Number(e.key) - 1);
      } else if (e.key === 'Enter' && answered) {
        next();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="page-shell">
      <div className="container" style={{ maxWidth: 860 }}>
        <header className="chapter-header">
          <span className="chapter-eyebrow">Chapter 09 · Interactive Knowledge Experience</span>
          <h1 className="chapter-title">Cultural Research Quiz</h1>
          <p className="chapter-lead">
            Ten evidence-based questions reinforcing historical context, statistical literacy,
            cognitive science boundaries, and critical analysis. Keyboard shortcuts: press{' '}
            <span className="font-mono">1–4</span> to answer and <span className="font-mono">Enter</span>{' '}
            to advance. No personal data is collected.
          </p>
        </header>

        {!finished ? (
          <section className="panel" aria-live="polite">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span className="badge badge-blue">
                Question {idx + 1} of {QUESTIONS.length}
              </span>
              <span className="font-mono" style={{ fontSize: '0.85rem', color: 'var(--text-silver)' }}>
                Score: {score} / {QUESTIONS.length}
              </span>
            </div>

            <h2 style={{ fontSize: '1.38rem', marginBottom: 18 }}>{current.q}</h2>

            <div style={{ display: 'grid', gap: 10 }}>
              {current.options.map((opt, oIdx) => {
                const isCorrect = oIdx === current.correct;
                const isPicked = oIdx === selected;
                let border = 'var(--border-subtle)';
                let bg = 'rgba(255,255,255,0.03)';
                if (answered) {
                  if (isCorrect) {
                    border = '#2DD4BF';
                    bg = 'rgba(45, 212, 191, 0.14)';
                  } else if (isPicked) {
                    border = '#FB7185';
                    bg = 'rgba(251, 113, 133, 0.14)';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={answered}
                    onClick={() => choose(oIdx)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: '13px 16px',
                      borderRadius: 12,
                      border: `1px solid ${border}`,
                      background: bg,
                      color: '#fff',
                      textAlign: 'left',
                      cursor: answered ? 'default' : 'pointer',
                      fontSize: '0.95rem',
                    }}
                  >
                    <span className="font-mono" style={{ color: 'var(--accent-blue)', fontWeight: 600 }}>
                      {oIdx + 1}.
                    </span>
                    <span style={{ flex: 1 }}>{opt}</span>
                    {answered && isCorrect && <CheckCircle2 size={18} color="#2DD4BF" />}
                    {answered && isPicked && !isCorrect && <XCircle size={18} color="#FB7185" />}
                  </button>
                );
              })}
            </div>

            {answered && (
              <div
                style={{
                  marginTop: 20,
                  padding: 16,
                  borderRadius: 12,
                  background: 'rgba(67, 140, 255, 0.08)',
                  border: '1px solid rgba(67, 140, 255, 0.35)',
                }}
              >
                <p style={{ margin: '0 0 12px', fontSize: '0.94rem', color: 'var(--text-white)' }}>
                  <strong>Explanation:</strong> {current.explanation}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                  <Link to={current.chapterPath} className="btn btn-secondary btn-sm">
                    Review {current.chapterLabel}
                  </Link>
                  <button type="button" className="btn btn-primary btn-sm" onClick={next}>
                    {idx + 1 >= QUESTIONS.length ? 'View Final Score' : 'Next Question'}{' '}
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </section>
        ) : (
          <section className="panel" style={{ textAlign: 'center', padding: 36 }}>
            <Award size={44} color="var(--accent-blue)" style={{ margin: '0 auto 12px' }} />
            <h2 style={{ fontSize: '2rem', marginBottom: 8 }}>
              Final Score: {score} / {QUESTIONS.length} ({Math.round((score / QUESTIONS.length) * 100)}%)
            </h2>
            <p style={{ color: 'var(--text-silver)', maxWidth: '54ch', margin: '0 auto 24px' }}>
              {score >= 8
                ? 'Strong command of K-pop history, verified statistical caveats, and balanced academic critique.'
                : 'Thank you for exploring the quiz! Revisit Chapters 02–08 to review the verified evidence and methodological nuances.'}
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" onClick={restart}>
                <RotateCcw size={16} /> Restart Quiz
              </button>
              <Link to="/library" className="btn btn-secondary">
                Explore Research Library <ArrowRight size={16} />
              </Link>
            </div>
          </section>
        )}

        <ChapterPager currentPath="/quiz" />
      </div>
    </div>
  );
}
