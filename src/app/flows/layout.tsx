import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Money Flows — WLF Investigation",
  description: "Where the money went: $TRUMP royalties, WLF token sales, and UAE deal money flowing to Trump family entities.",
  openGraph: { title: "Money Flows — WLF Investigation", description: "Where the money went: $TRUMP royalties, WLF token sales, and UAE deal money flowing to Trump family entities." },
  twitter: { card: 'summary_large_image', title: "Money Flows — WLF Investigation", description: "Where the money went: $TRUMP royalties, WLF token sales, and UAE deal money flowing to Trump family entities." },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
