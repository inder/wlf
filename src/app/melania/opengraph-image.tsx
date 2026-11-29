import { renderCard, OG_SIZE } from '@/lib/og-card';

export const alt = 'The $MELANIA memecoin: down more than 99% from its peak';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return renderCard({
    kicker: 'The $MELANIA memecoin',
    headline: 'Briefly worth $2 billion. Then fell more than 99%.',
    path: '/melania',
    accent: '#ec4899',
    stats: [
      { value: '$64.7M', label: "withdrawn by Melania's company" },
      { value: '>99%', label: 'fall from peak' },
    ],
  });
}
