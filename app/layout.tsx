import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Analytics } from "@/components/Analytics";
import { Amplitude } from "@/components/Amplitude";
import { site } from "@/lib/site";
import { og } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.seoDescription,
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
  // The share image comes from app/opengraph-image.tsx; pages with their own picture (case studies, posts) set openGraph.images.
  openGraph: { ...og, title: `${site.name} · ${site.tagline}`, description: site.seoDescription },
  twitter: { card: "summary_large_image" },
};

// Angel's one family (2026-12-08): Onest, self-hosted at build time.
const onest = Onest({ subsets: ["latin"], display: "swap", variable: "--font-onest" });

// The browser bar and the home-screen splash take Jazzberry Jam, as the app icon does.
export const viewport: Viewport = { themeColor: "#AE1C52" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={onest.variable}>
      <body className="antialiased min-h-screen flex flex-col">
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <Analytics />
        <Amplitude />
      </body>
    </html>
  );
}
