import { renderCard, OG_SIZE } from '@/lib/og-card';

export const alt = 'Money flows into and out of Trump family crypto ventures';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return renderCard({
    kicker: 'Follow the money',
    headline: 'Where the crypto money went',
    path: '/flows',
    stats: [
      { value: '$635M', label: '$TRUMP royalties to Trump' },
      { value: '$500M+', label: 'to Trump family from WLF sales' },
      { value: '$187M', label: 'UAE deal to Trump entities' },
    ],
  });
}
