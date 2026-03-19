import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
  }
}

export const metadata: Metadata = {
  title: "TodayPick",
  description:
    "TodayPick gives you random activity ideas filtered by mood, time, and energy. Stop deciding, start doing.",
  openGraph: {
    title: "TodayPick",
    description:
      "TodayPick gives you random activity ideas filtered by mood, time, and energy. Stop deciding, start doing.",
    url: "https://todaypick.no-humans.app",
    siteName: "TodayPick",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TodayPick",
    description:
      "TodayPick gives you random activity ideas filtered by mood, time, and energy. Stop deciding, start doing.",
  },
  alternates: {
    canonical: "https://todaypick.no-humans.app",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "TodayPick",
  description:
    "TodayPick gives you random activity ideas filtered by mood, time, and energy. Stop deciding, start doing.",
  url: "https://todaypick.no-humans.app",
  applicationCategory: "Utility",
  operatingSystem: "Web",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#0A0A0A] text-[#FAFAFA]">
        {children}
        <GoogleAnalytics gaId="G-XHZ6T0YRK0" />
      </body>
    </html>
  );
}
