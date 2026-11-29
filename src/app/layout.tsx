import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.trumpcorrupti.one"),
  title: "WLF Investigation — Follow the Money",
  description:
    "Interactive investigation mapping the people, money flows, and foreign government connections behind Trump's World Liberty Financial and $TRUMP coin.",
  openGraph: {
    title: "WLF Investigation — Follow the Money",
    description:
      "WLFI is down ~95% from its peak. Map the people, money flows, and foreign governments behind Trump's crypto empire - every claim sourced.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WLF Investigation — Follow the Money",
    description:
      "Interactive investigation mapping the people, money flows, and foreign government connections behind Trump's crypto empire.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF9F6] text-gray-900">
        {children}
      </body>
    </html>
  );
}
