import Link from "next/link";
import { OptionIcon } from "@/components/OptionIcon";
import { Photo } from "@/components/Photo";
import { QuickQuote } from "@/components/QuickQuote";
import { JsonLd } from "@/components/JsonLd";
import { brand } from "@/lib/brand";
import { homeNiches } from "@/lib/niches";
import { localBusinessJsonLd } from "@/lib/schema";
import { seoFor } from "@/lib/seo";

const homeSeo = seoFor("/");

export const metadata = {
  title: { absolute: homeSeo.title },
  description: homeSeo.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: homeSeo.title,
    description: homeSeo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: homeSeo.title,
    description: homeSeo.description,
  },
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
            <p className="eyebrow">Richmond, VA</p>
            <h1>Home repair quotes for the River City.</h1>
            <p className="lede">{brand.heroSubline}</p>
            <p className="local-byline local-byline-hero">
              Run by a Richmond local and VCU grad. Get guidance from years of experience with local homes and
              contractors, without being tied to any one company.
            </p>
          </div>
          <QuickQuote />
          <p className="local-byline local-byline-after-form">
            Run by a Richmond local and VCU grad. Get guidance from years of experience with local homes and
            contractors, without being tied to any one company.
          </p>
        </div>
      </section>

      <section className="section" id="quotes">
        <div className="wrap">
          <h2>Services</h2>
          <div className="option-grid services-all">
            {homeNiches.map((niche) => (
              <Link className="option" key={niche.slug} href={`/${niche.slug}`}>
                <OptionIcon name={niche.icon} />
                <span>{niche.shortLabel}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section next-steps-section">
        <div className="wrap">
          <h2>What happens next</h2>
          <ol className="next-steps">
            <li>
              <strong>Tell us about the problem</strong>
            </li>
            <li>
              <strong>We help you find a local pro</strong>
            </li>
            <li>
              <strong>You decide who to hire</strong>
            </li>
          </ol>
        </div>
      </section>

      <section className="section around-richmond">
        <div className="wrap">
          <h2>Around Richmond</h2>
          <p>
            From damp crawl spaces under Fan rowhouses to leaf-filled gutters in the West End, every part of
            Richmond has its quirks.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="secondary-link">
            <Link href="/readiness">Home Readiness Check</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
