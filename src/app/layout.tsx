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
  title: {
    default: "学習プラットフォーム",
    template: "%s | 学習プラットフォーム",
  },
  description: "動画で学べるオンライン学習プラットフォーム。厳選されたコースでスキルアップしよう。",
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "学習プラットフォーム",
    title: "学習プラットフォーム",
    description: "動画で学べるオンライン学習プラットフォーム",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
