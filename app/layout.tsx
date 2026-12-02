import type { Metadata, Viewport } from "next";
import { Bitter, Source_Sans_3 } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { ConsentBanner } from "@/components/ConsentBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PlaceholderBanner } from "@/components/PlaceholderBanner";
import { RevealObserver } from "@/components/RevealObserver";
import { Schema } from "@/components/Schema";
import { PLACEHOLDERS, site } from "@/lib/site";
import "./globals.css";

const bitter = Bitter({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-bitter", display: "swap" });
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-source-sans",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Handyman in Ennis, MT | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Rusty Wiseman is a licensed and insured handyman and carpenter in Ennis, Montana. Repairs, remodels, carpentry, cabinetry, paint, drywall, flooring and tile around the Madison Valley.",
  openGraph: { siteName: site.name, locale: "en_US", type: "website" },
  formatDetection: { telephone: true },
  // Keep search engines out until every placeholder (phone, towns, etc.) is confirmed.
  ...(PLACEHOLDERS.length > 0 ? { robots: { index: false, follow: false } } : {}),
};

export const viewport: Viewport = { themeColor: "#1B2B44" };

/* Runs before paint: hides section headers only when JS is present, and reveals them anyway
   after 3s if the app never hydrates (design-system.md §7.3 "No-JS"). */
const revealBoot = `document.documentElement.classList.add('reveal-ready');setTimeout(function(){if(!window.__revealOk)document.documentElement.classList.add('reveal-fallback')},3000);`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${bitter.variable} ${sourceSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBoot }} />
        <Schema />
      </head>
      <body className="relative min-h-dvh">
        <a
          href="#main"
          className="sr-only z-[60] rounded-sm bg-gold px-4 py-3 font-semibold text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        {/* Reserves the header's full (unscrolled) height so nothing jumps when it shrinks */}
        <main id="main" className="pt-[72px] lg:pt-[88px]">
          <PlaceholderBanner />
          {children}
        </main>
        <Footer />
        <RevealObserver />
        <ConsentBanner />
        <Analytics />
      </body>
    </html>
  );
}
