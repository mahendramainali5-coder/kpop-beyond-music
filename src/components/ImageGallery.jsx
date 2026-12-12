import React, { useState } from 'react';
import { X, ExternalLink, Image as ImageIcon } from 'lucide-react';

const BASE = import.meta.env.BASE_URL;

export const GALLERY_ITEMS = [
  {
    file: 'concert-ive.webp',
    w: 960,
    h: 572,
    title: '2023 World Scout Jamboree K-POP Super Live Concert',
    credit: 'Korea.net / KOCIS',
    license: 'CC BY-SA 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:IVE_(%EC%95%84%EC%9D%B4%EB%B8%8C)_performing_at_the_2023_World_Scout_Jamboree_K-POP_Super_Live_Concert.jpg',
    alt: 'K-pop girl group IVE performing under blue stage lighting before a large crowd',
  },
  {
    file: 'concert-worldfest.webp',
    w: 960,
    h: 601,
    title: 'K-POP World Festival in Changwon',
    credit: 'Korea.net / Jeon Han',
    license: 'CC BY-SA 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Korea_KPOP_World_Festival_22.jpg',
    alt: 'Performers on an illuminated outdoor concert stage during the Korea K-POP World Festival',
  },
  {
    file: 'concert-salefesta.webp',
    w: 960,
    h: 494,
    title: 'Korea Sale Festa Opening K-pop Concert',
    credit: 'Republic of Korea',
    license: 'CC BY-SA 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Korea_Sale_Festa_71_(29974832371).jpg',
    alt: 'Audience gathered at a public K-pop festival stage in Seoul',
  },
  {
    file: 'seoul-skyline.webp',
    w: 960,
    h: 640,
    title: 'Seoul Skyline at Night from Namsan Mountain',
    credit: 'Matt Kieffer',
    license: 'CC BY-SA 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Seoul_city_skyline_at_night_from_Namsan_Mountain_(49174548523).jpg',
    alt: 'Illuminated Seoul cityscape seen from Namsan Mountain at night',
  },
  {
    file: 'hongdae-night.webp',
    w: 960,
    h: 541,
    title: 'Hongdae District at Night, Seoul',
    credit: 'Ken Eckert',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Hongdae_Party_District_at_Night,_Seoul.jpg',
    alt: 'Crowded pedestrian street in Seoul’s Hongdae youth music and busking district at night',
  },
  {
    file: 'gyeongbokgung.webp',
    w: 960,
    h: 640,
    title: 'Gyeonghoeru Pavilion at Gyeongbokgung Palace',
    credit: 'Frank Schulenburg',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Gyeonghoeru_(Royal_Banquet_Hall)_at_Gyeongbokgung_Palace,_Seoul.jpg',
    alt: 'Traditional Joseon-era Gyeonghoeru royal banquet pavilion reflected in calm water in Seoul',
  },
  {
    file: 'hanbok.webp',
    w: 960,
    h: 640,
    title: 'Traditional Korean Hanbok Attire',
    credit: 'Vanvelthem Cédric',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Hanbok_-_Korean_traditional_dress_05.jpg',
    alt: 'Visitors wearing brightly colored traditional Korean hanbok attire',
  },
  {
    file: 'bibimbap.webp',
    w: 960,
    h: 640,
    title: 'Korean Bibimbap (K-Food)',
    credit: 'Peachyeung316',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Korean_bibimbap_at_Food_Court_TST.jpg',
    alt: 'Stone bowl Korean bibimbap served with seasoned vegetables and gochujang',
  },
  {
    file: 'hangul-hunmin.webp',
    w: 960,
    h: 720,
    title: 'Hunminjeongeum Haerye (1446 Hangul Proclamation)',
    credit: 'Kbarends (Historical Scan)',
    license: 'Public Domain',
    source: 'https://commons.wikimedia.org/wiki/File:Hunminjeongeumhaerye.jpg',
    alt: 'Historical page of the 1446 Hunminjeongeum Haerye manuscript explaining the Korean alphabet',
  },
  {
    file: 'ulsan.webp',
    w: 960,
    h: 640,
    title: 'Ulju-gun, Ulsan, South Korea',
    credit: 'Hoil Ryu (Unsplash / Commons)',
    license: 'CC0 (Public Domain)',
    source: 'https://commons.wikimedia.org/wiki/File:%EC%9A%B8%EC%A3%BC%EA%B5%B0,_Ulsan,_South_Korea_(Unsplash).jpg',
    alt: 'Coastal landscape in Ulju-gun, Ulsan, home city of Ulsan College',
  },
  {
    file: 'kathmandu.webp',
    w: 960,
    h: 676,
    title: 'Kathmandu Durbar Square, Nepal',
    credit: 'Vyacheslav Argenberg',
    license: 'CC BY 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Kathmandu_Durbar_Square,_Shiva_Parvati_Temple,_Nepal_(edit).jpg',
    alt: 'Historic brick and carved wood pagoda temple architecture in Kathmandu Durbar Square, Nepal',
  },
  {
    file: 'studio-console.webp',
    w: 960,
    h: 719,
    title: 'Recording Studio Mixing Console',
    credit: 'VACANT FEVER',
    license: 'CC BY-SA 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Larry_Crane_mixing_on_Rupert_Neve_Designs_5088_console,_Jackpot!_Recording_Studio_(Portland,_Oregon).jpg',
    alt: 'Close-up of studio mixing console faders used in music recording and arrangement',
  },
];

export default function ImageGallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section aria-labelledby="gallery-heading" style={{ marginTop: 40 }}>
      <div style={{ marginBottom: 18 }}>
        <span className="badge badge-blue" style={{ marginBottom: 8 }}>
          <ImageIcon size={12} /> Verified Creative Commons & Public Domain Archive
        </span>
        <h2 id="gallery-heading" style={{ fontSize: '1.65rem', marginBottom: 6 }}>
          Visual Exhibition Gallery (With Full Licensing Credits)
        </h2>
        <p style={{ color: 'var(--text-silver)', margin: 0, fontSize: '0.93rem' }}>
          All 12 museum photographs are hosted locally with verified Creative Commons or Public
          Domain attribution. Click any photograph to inspect full metadata.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
          gap: 14,
        }}
      >
        {GALLERY_ITEMS.map((item) => (
          <button
            key={item.file}
            type="button"
            onClick={() => setSelected(item)}
            className="panel"
            style={{
              padding: 0,
              overflow: 'hidden',
              textAlign: 'left',
              cursor: 'pointer',
              color: 'inherit',
            }}
          >
            <img
              src={`${BASE}assets/images/${item.file}`}
              alt={item.alt}
              width={item.w}
              height={item.h}
              loading="lazy"
              decoding="async"
              style={{ width: '100%', height: 155, objectFit: 'cover' }}
            />
            <div style={{ padding: '10px 12px' }}>
              <strong style={{ display: 'block', fontSize: '0.86rem', marginBottom: 4 }}>
                {item.title}
              </strong>
              <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                {item.license} · {item.credit}
              </span>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(4, 6, 12, 0.88)',
            zIndex: 995,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            className="panel"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: 780, width: '100%', maxHeight: '90vh', overflowY: 'auto' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span className="badge badge-blue">{selected.license}</span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setSelected(null)}
                aria-label="Close image preview"
              >
                <X size={15} /> Close
              </button>
            </div>
            <img
              src={`${BASE}assets/images/${selected.file}`}
              alt={selected.alt}
              style={{ width: '100%', maxHeight: 460, objectFit: 'contain', borderRadius: 10, background: '#05070e' }}
            />
            <h3 style={{ marginTop: 14, marginBottom: 6 }}>{selected.title}</h3>
            <p style={{ margin: '0 0 10px', fontSize: '0.9rem', color: 'var(--text-silver)' }}>
              {selected.alt}
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              <span>Creator: {selected.credit}</span>
              <a href={selected.source} target="_blank" rel="noreferrer">
                Wikimedia Commons Source <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
