import { renderCard, OG_SIZE } from '@/lib/og-card';

export const alt = 'Timeline of foreign money, policy decisions, and the 2026 crypto crash';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return renderCard({
    kicker: 'Timeline - through Nov 28, 2026',
    headline: 'Foreign money, policy favors, and the crash',
    path: '/timeline',
    stats: [
      { value: '49%', label: "of WLF bought by UAE royal's firm" },
      { value: '~95%', label: 'WLFI fall from peak' },
      { value: '$0.729', label: '$TRUMP record low, Nov 2026' },
    ],
  });
}
