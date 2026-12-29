import Link from "next/link";
import { OptionIcon } from "@/components/OptionIcon";
import { Photo } from "@/components/Photo";
import { QuickQuote } from "@/components/QuickQuote";
import { JsonLd } from "@/components/JsonLd";
import { brand } from "@/lib/brand";
import { featuredNiches, moreNiches } from "@/lib/niches";
import { localBusinessJsonLd } from "@/lib/schema";
import { seoFor } from "@/lib/seo";

export const metadata = {
  title: { absolute: seoFor("/").title },
  description: seoFor("/").description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main id="content">
      <JsonLd data={localBusinessJsonLd()} />
      <link rel="preload" as="image" href="/photos/monument-800.webp" type="image/webp" media="(max-width: 800px)" />
      <link rel="preload" as="image" href="/photos/monument-1400.webp" type="image/webp" media="(min-width: 801px)" />
      <section className="hero-photo hero-calm">
        <Photo id="monument" priority sizes="100vw" />
        <div className="wrap hero-split">
          <div className="hero-copy">
            <p className="eyebrow">Richmond homeowners</p>
            <h1>Home repair and maintenance quotes for Richmond.</h1>
            <p className="lede">{brand.heroSubline}</p>
          </div>
          <QuickQuote />
          <p className="hero-actions">
            <Link className="button secondary light" href="/readiness">
              Start the Home Readiness Check
            </Link>
          </p>
        </div>
      </section>

      <section className="section" id="quotes">
        <div className="wrap">
          <h2>Home repair</h2>
          <div className="option-grid featured">
            {featuredNiches.map((niche) => (
              <Link className="option" key={niche.slug} href={`/${niche.slug}`}>
                <OptionIcon name={niche.icon} />
                <span>{niche.shortLabel}</span>
              </Link>
            ))}
          </div>
          <h2>More services</h2>
          <div className="option-grid more-services">
            {moreNiches.map((niche) => (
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
              Richmond Quotes collects home repair and maintenance requests for Richmond City, Henrico,
              Chesterfield, and Hanover. Water damage and mold, roofing, foundation and crawl space, and HVAC are
              the main requests. Gutter cleaning and home cleaning are also available. Requests may be shared with
              partner contractors. This site does not perform the work. Read the <Link href="/prep">home condition
              guide</Link> for a checklist, including issues such as an old roof or past water damage that can
              matter to insurers.
            </p>
          </details>
        </div>
      </section>
    </main>
  );
}
