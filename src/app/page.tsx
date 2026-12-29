import Link from "next/link";
import { OptionIcon } from "@/components/OptionIcon";
import { Photo } from "@/components/Photo";
import { QuickQuote } from "@/components/QuickQuote";
import { JsonLd } from "@/components/JsonLd";
import { brand } from "@/lib/brand";
import { homeNiches, insuranceNiches } from "@/lib/niches";
import { agencyJsonLd } from "@/lib/schema";
import { seoFor } from "@/lib/seo";

export const metadata = {
  title: { absolute: seoFor("/").title },
  description: seoFor("/").description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main id="content">
      <JsonLd data={agencyJsonLd()} />
      <link rel="preload" as="image" href="/photos/monument-800.webp" type="image/webp" media="(max-width: 800px)" />
      <link rel="preload" as="image" href="/photos/monument-1400.webp" type="image/webp" media="(min-width: 801px)" />
      <section className="hero-photo hero-calm">
        <Photo id="monument" priority sizes="100vw" />
        <div className="wrap hero-split">
          <div className="hero-copy">
            <p className="eyebrow">Richmond homeowners</p>
            <h1>Get the house ready before the policy is reviewed.</h1>
            <p className="lede">{brand.heroSubline}</p>
            <p className="lede">{brand.carrierLine}</p>
          </div>
          <QuickQuote />
          <p className="hero-actions">
            <Link className="button secondary light" href="/readiness">
              Start the Insurance Readiness Check
            </Link>
          </p>
        </div>
      </section>

      <section className="section" id="quotes">
        <div className="wrap">
          <h2>Home fixes</h2>
          <div className="option-grid">
            {homeNiches.map((niche) => (
              <Link className="option" key={niche.slug} href={`/${niche.slug}`}>
                <OptionIcon name={niche.icon} />
                <span>{niche.shortLabel}</span>
              </Link>
            ))}
          </div>
          <h2>Insurance quotes</h2>
          <div className="option-grid">
            {insuranceNiches.map((niche) => (
              <Link className="option" key={niche.slug} href={`/${niche.slug}`}>
                <OptionIcon name={niche.icon} />
                <span>{niche.shortLabel}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <details className="more">
            <summary>What this site does</summary>
            <p>
              A licensed local agent helps Richmond homeowners get the house ready and quotes home, auto, home
              and auto, landlord, condo, and renters coverage through the brokerage. {brand.carrierLine}{" "}
              Home-service requests may be shared with partner contractors. Read the{" "}
              <Link href="/prep">prep guide</Link> for what insurers often inspect, Virginia renewal notices,
              and a homeowner checklist.
            </p>
          </details>
        </div>
      </section>
    </main>
  );
}
