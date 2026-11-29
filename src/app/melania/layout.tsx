import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "The $MELANIA Memecoin — WLF Investigation",
  description: "The $MELANIA token briefly hit $2 billion, then fell more than 99%. Melania's company withdrew $64.7M.",
  openGraph: { title: "The $MELANIA Memecoin — WLF Investigation", description: "The $MELANIA token briefly hit $2 billion, then fell more than 99%. Melania's company withdrew $64.7M." },
  twitter: { card: 'summary_large_image', title: "The $MELANIA Memecoin — WLF Investigation", description: "The $MELANIA token briefly hit $2 billion, then fell more than 99%. Melania's company withdrew $64.7M." },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
