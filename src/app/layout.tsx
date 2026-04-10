import type { Metadata } from "next";
import { Noto_Sans_JP, Zen_Old_Mincho } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MobileCtaBar } from "@/components/layout/mobile-cta-bar";
import { siteConfig } from "@/lib/site";

const notoSans = Noto_Sans_JP({
  variable: "--font-sans",
  subsets: ["latin"],
});

const mincho = Zen_Old_Mincho({
  weight: ["400", "700"],
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "自然とお肉 green | 新町の炭焼きと土鍋ごはん",
    template: "%s | 自然とお肉 green",
  },
  description: siteConfig.description,
  keywords: [
    "自然とお肉 green",
    "新町 居酒屋",
    "四ツ橋 居酒屋",
    "西大橋 居酒屋",
    "親子丼 大阪",
    "炭焼き 居酒屋 大阪",
    "土鍋ごはん 大阪",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  twitter: {
    card: "summary_large_image",
    title: "自然とお肉 green | 新町の炭焼きと土鍋ごはん",
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  openGraph: {
    title: "自然とお肉 green | 新町の炭焼きと土鍋ごはん",
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${notoSans.variable} ${mincho.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--paper)] text-[var(--ink-700)]">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <MobileCtaBar />
      </body>
    </html>
  );
}
