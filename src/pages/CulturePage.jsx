import React from 'react';
import { Globe2, BookOpenCheck, Utensils, Compass, Edit3 } from 'lucide-react';
import Cite from '../components/Cite';
import VocabCards from '../components/VocabCards';
import ImageGallery from '../components/ImageGallery';
import SurveySection from '../components/SurveySection';
import ChapterPager from '../components/ChapterPager';

const BASE = import.meta.env.BASE_URL;

export default function CulturePage() {
  return (
    <div className="page-shell">
      <div className="container">
        <header className="chapter-header">
          <span className="chapter-eyebrow">Chapter 06 · Cultural Exchange & Everyday Impact</span>
          <h1 className="chapter-title">K-pop and Korean Culture</h1>
          <p className="chapter-lead">
            Music rarely travels alone. Across language classrooms, street fashion, cuisine, and
            cross-border study pathways—including between South Korea and Nepal—K-pop functions as a
            highly visible gateway into broader Korean society and bidirectional cultural exchange.
          </p>
        </header>

        {/* Cultural Pillars Grid */}
        <div className="grid-2" style={{ marginBottom: 32 }}>
          <article className="panel">
            <h2 style={{ fontSize: '1.35rem', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
              <BookOpenCheck size={18} color="var(--accent-blue)" /> Korean Language Learning
            </h2>
            <p style={{ color: 'var(--text-silver)', margin: 0 }}>
              In the 2026 MCST/KOFICE Overseas Hallyu Survey, respondents learning the Korean
              language averaged <strong style={{ color: '#fff' }}>23.8 hours per month</strong>{' '}
              and <strong style={{ color: '#fff' }}>US$29.3</strong> in monthly sector spending—the
              highest monthly time commitment among all 14 surveyed domains{' '}
              <Cite id="mcst_kofice2026" />. Exposure to song lyrics, variety captions, and fan
              translations motivates many learners to begin studying Hangul before formal classes.
            </p>
          </article>

          <article className="panel">
            <h2 style={{ fontSize: '1.35rem', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Utensils size={18} color="var(--accent-purple)" /> K-Food, K-Fashion & K-Beauty
            </h2>
            <p style={{ color: 'var(--text-silver)', margin: 0 }}>
              K-pop operates inside a broader ecosystem of consumer culture. In 2026 MCST survey
              data, Korean food topped home-country popularity (<strong style={{ color: '#fff' }}>55.1%</strong>)
              and experience rate (<strong style={{ color: '#fff' }}>78.0%</strong>), ahead of music
              (<strong style={{ color: '#fff' }}>54.0%</strong> / <strong style={{ color: '#fff' }}>71.9%</strong>)
              and beauty (<strong style={{ color: '#fff' }}>52.6%</strong>). Fashion (<strong style={{ color: '#fff' }}>US$33.9</strong>/mo)
              and beauty (<strong style={{ color: '#fff' }}>US$29.7</strong>/mo) led consumer spending,
              with 42.4% citing Korean video content as a fashion touchpoint <Cite id="mcst_kofice2026" />.
            </p>
          </article>

          <article className="panel">
            <h2 style={{ fontSize: '1.35rem', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Compass size={18} color="var(--accent-teal)" /> Tourism, K-Dramas & Screen Synergy
            </h2>
            <p style={{ color: 'var(--text-silver)', margin: 0 }}>
              Music videos, concert tours, and filming locations intersect with K-dramas (72.9%
              experience rate) and Korean cinema (77.9%). While post-2022 inbound visitor growth—reaching
              16.37M in 2024 and surpassing 20M by November 2026—primarily reflects pandemic border
              reopenings <Cite id="mcst_tourism2026" />, MCST notes Hallyu curiosity supports
              cultural heritage tourism such as hanbok experiences at Gyeongbokgung Palace.
            </p>
          </article>

          <article className="panel">
            <h2 style={{ fontSize: '1.35rem', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Globe2 size={18} color="#f9a8d4" /> Transnational Fandom & Identity
            </h2>
            <p style={{ color: 'var(--text-silver)', margin: 0 }}>
              International fan clubs (1,748 tracked communities worldwide{' '}
              <Cite id="kf2024" />) are not passive consumers: cover-dance collectives in Asia,
              Europe, and the Americas actively reinterpret choreography and negotiate local identity{' '}
              <Cite id="ohc2022" /> <Cite id="saeji2023" />. At the same time, Korean identity is
              increasingly viewed abroad through contemporary pop culture rather than Cold War
              geopolitics alone <Cite id="mcst_kofice2026" />.
            </p>
          </article>
        </div>

        {/* Dedicated South Korea – Nepal Cultural Exchange Section */}
        <section
          className="panel"
          aria-labelledby="nepal-heading"
          style={{
            background: 'linear-gradient(135deg, rgba(67,140,255,0.1), rgba(124,92,255,0.08))',
            borderColor: 'rgba(67,140,255,0.35)',
          }}
        >
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <span className="badge badge-blue" style={{ marginBottom: 10 }}>
                Bilateral Focus · South Korea &amp; Nepal
              </span>
              <h2 id="nepal-heading" style={{ fontSize: '1.75rem', marginBottom: 12 }}>
                Cultural Exchange Between South Korea and Nepal
              </h2>
              <p style={{ color: 'var(--text-silver)' }}>
                Cultural connection between South Korea and Nepal operates through two complementary
                channels: digital popular culture and long-standing educational and labor mobility.
                Through the government-to-government <strong>Employment Permit System (EPS)</strong>{' '}
                administered by HRD Korea and Nepal&apos;s Department of Foreign Employment, tens of
                thousands of Nepalese applicants study Korean intensively for the{' '}
                <strong>EPS-TOPIK</strong> examination <Cite id="hrdkorea2026" />.
              </p>
              <p style={{ color: 'var(--text-silver)' }}>
                Alongside economic migration, Nepalese university students enroll in South Korean
                colleges—including industrial and academic hubs such as <strong>Ulsan</strong>—while
                K-pop, K-dramas, and Korean cuisine circulate widely among urban youth in Kathmandu
                and Pokhara. Importantly, Nepal is not one of the 30 nations sampled in KOFICE&apos;s
                2026 Overseas Hallyu Survey, highlighting a gap in formal statistical coverage for
                smaller South Asian markets.
              </p>

              {/* Honest Student Reflection Slot */}
              <div
                style={{
                  marginTop: 16,
                  padding: 16,
                  borderRadius: 12,
                  border: '1px dashed rgba(245, 158, 11, 0.55)',
                  background: 'rgba(8, 11, 20, 0.72)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#fcd34d', marginBottom: 6 }}>
                  <Edit3 size={15} />
                  <strong>[STUDENT TO CONFIRM — Personal Reflection by Mainali Utsab]</strong>
                </div>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-silver)' }}>
                  <em>
                    Editable reflection placeholder for printed essay &amp; oral presentation:
                    Describe in your own words how studying Korean Culture at Ulsan College as a
                    student from Nepal shaped your perception of K-pop, Korean language learning,
                    and everyday cultural exchange—without relying on generalized assumptions.
                  </em>
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 14 }}>
              <figure style={{ margin: 0 }}>
                <img
                  src={`${BASE}assets/images/kathmandu.webp`}
                  alt="Historic temple architecture in Kathmandu Durbar Square, Nepal"
                  width={960}
                  height={676}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: 185, objectFit: 'cover', borderRadius: 12 }}
                />
                <figcaption style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: 6 }}>
                  Kathmandu Durbar Square, Nepal — Vyacheslav Argenberg (CC BY 4.0)
                </figcaption>
              </figure>
              <figure style={{ margin: 0 }}>
                <img
                  src={`${BASE}assets/images/ulsan.webp`}
                  alt="Coastal scenery in Ulju-gun, Ulsan, South Korea"
                  width={960}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: 185, objectFit: 'cover', borderRadius: 12 }}
                />
                <figcaption style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: 6 }}>
                  Ulsan, South Korea (home of Ulsan College) — Hoil Ryu (CC0)
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <VocabCards />
        <ImageGallery />
        <SurveySection />

        <ChapterPager currentPath="/culture" />
      </div>
    </div>
  );
}
