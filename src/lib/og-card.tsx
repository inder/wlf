import { ImageResponse } from 'next/og';

// Shared 1200x630 social card. Figures must match the site's current data
// (homepage story cards, /flows KEY_FLOWS, /melania copy). Plain ASCII only:
// the bundled default font is Latin-only.

export const OG_SIZE = { width: 1200, height: 630 };

// For pages without their own card (entity pages): the home card, with explicit
// dimensions and alt since a metadata-object image gets neither automatically.
export const SHARE_IMAGE = {
  url: '/opengraph-image',
  ...OG_SIZE,
  alt: 'The WLFI crash: World Liberty Financial token down about 95% from its peak',
};

type Stat = { value: string; label: string };

export function renderCard({
  kicker,
  headline,
  stats,
  path,
  accent = '#ef4444',
}: {
  kicker: string;
  headline: string;
  stats: Stat[];
  path: string;
  accent?: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0a0a12',
          color: '#f5f5f5',
          padding: '56px 64px',
          borderTop: `14px solid ${accent}`,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 26,
              letterSpacing: 3,
              color: accent,
              textTransform: 'uppercase',
            }}
          >
            {kicker}
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 18,
              fontSize: 70,
              lineHeight: 1.08,
              fontWeight: 700,
            }}
          >
            {headline}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 28 }}>
          {stats.map((s) => (
            <div
              key={s.label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                flex: 1,
                borderLeft: `5px solid ${accent}`,
                paddingLeft: 20,
              }}
            >
              <div style={{ display: 'flex', fontSize: 60, fontWeight: 700, color: '#ffffff' }}>
                {s.value}
              </div>
              <div style={{ display: 'flex', fontSize: 24, color: '#a3a3a3', marginTop: 4 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, color: '#d4d4d4' }}>
          <div style={{ display: 'flex' }}>{`trumpcorrupti.one${path}`}</div>
          <div style={{ display: 'flex', color: '#737373' }}>Every claim sourced</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
