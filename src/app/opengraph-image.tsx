import { renderCard, OG_SIZE } from '@/lib/og-card';

export const alt = 'The WLFI crash: World Liberty Financial token down about 95% from its peak';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return renderCard({
    kicker: "Trump's crypto empire - updated Nov 28, 2026",
    headline: 'The WLFI crash: down ~95% from its peak',
    path: '',
    stats: [
      { value: '$0.015', label: 'WLFI record low, Nov 28' },
      { value: '$500M+', label: 'WLF token sales to Trump family' },
      { value: '$187M', label: 'UAE deal money to Trump entities' },
    ],
  });
}
