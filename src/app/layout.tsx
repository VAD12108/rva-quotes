import type { Metadata } from "next";
import { Libre_Baskerville, Source_Sans_3 } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { AttributionCapture } from "@/components/AttributionCapture";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { gaMeasurementId } from "@/lib/analytics";
import { brand } from "@/lib/brand";
import { getSiteUrl, seoFor, shareMetadata } from "@/lib/seo";
import "./globals.css";

const serif = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const home = seoFor("/");

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: home.title,
      template: `%s · ${brand.name}`,
    },
    description: home.description,
    alternates: { canonical: "/" },
    ...shareMetadata("/", home.title, home.description),
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const gaId = gaMeasurementId();
  return (
    <html lang="en">
      <body className={`${serif.variable} ${sans.variable}`}>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <AttributionCapture />
        {gaId ? <Analytics measurementId={gaId} /> : null}
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
