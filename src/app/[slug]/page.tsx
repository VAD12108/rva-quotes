import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { Photo } from "@/components/Photo";
import { StickyCta } from "@/components/StickyCta";
import { brand } from "@/lib/brand";
import { getNiche, niches } from "@/lib/niches";
import { nichePhoto, photos } from "@/lib/photos";
import { faqJsonLd } from "@/lib/schema";
import { seoFor } from "@/lib/seo";

export function generateStaticParams() {
  return niches.map((niche) => ({ slug: niche.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const niche = getNiche(slug);
  if (!niche) return { title: "Service" };
  const seo = seoFor(`/${niche.slug}`);
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: `/${niche.slug}` },
  };
}

export default async function NichePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const niche = getNiche(slug);
  if (!niche) notFound();
  const photoId = nichePhoto[niche.slug];
  const photo = photos[photoId];

  return (
    <main id="content">
      <JsonLd data={faqJsonLd(niche.faq)} />
      {photo ? (
        <>
          <link rel="preload" as="image" href={`/photos/${photo.file}-800.webp`} type="image/webp" media="(max-width: 800px)" />
          <link rel="preload" as="image" href={`/photos/${photo.file}-1400.webp`} type="image/webp" media="(min-width: 801px)" />
        </>
      ) : null}
      <section className="hero-photo">
        <Photo id={photoId} priority sizes="100vw" />
        <div className="wrap hero-copy">
          <p className="eyebrow">{niche.eyebrow}</p>
          <h1>{niche.headline}</h1>
          <p className="lede">{niche.subhead}</p>
          <p>
            <a className="button" href="#request">
              {niche.cta}
            </a>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            {niche.tone === "urgent" ? (
              <p className="urgent">
                If water is still coming in, or you smell gas or see a safety hazard, handle the immediate
                danger first. This form is a request for a follow-up, not emergency dispatch.
              </p>
            ) : null}
            <ul>
              {niche.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="muted">{niche.localNote}</p>
            {niche.category === "insurance" || niche.category === "prep" ? (
              <div className="quote-notes">
                <p>{brand.licenseLine}</p>
                <p>{brand.carrierLine}</p>
                <p>{brand.coverageLimit}</p>
              </div>
            ) : (
              <p className="muted">
                Home-service requests may be shared with partner contractors. This site does not perform the
                work.
              </p>
            )}
          </div>
          <div id="request">
            <LeadForm niche={niche} />
          </div>
        </div>
      </section>

      <section className="section faq">
        <div className="wrap">
          <h2>Questions about {niche.name.toLowerCase()}</h2>
          {niche.faq.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
      <StickyCta href="#request" label={niche.cta} />
    </main>
  );
}
