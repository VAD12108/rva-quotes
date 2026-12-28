import { notFound } from "next/navigation";
import { LeadForm } from "@/components/LeadForm";
import { Photo } from "@/components/Photo";
import { StickyCta } from "@/components/SiteChrome";
import { getNiche, niches } from "@/lib/niches";
import { nichePhoto, photos } from "@/lib/photos";

export function generateStaticParams() {
  return niches.map((niche) => ({ slug: niche.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const niche = getNiche(slug);
  if (!niche) return { title: "Service" };
  return { title: niche.name, description: niche.summary };
}

export default async function NichePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const niche = getNiche(slug);
  if (!niche) notFound();
  const photoId = nichePhoto[niche.slug];
  const photo = photos[photoId];

  return (
    <main id="content">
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
              <p className="muted">
                RVA Cover Prep is a free referral service. We are not an insurance company or agent, we do not
                give quotes or insurance advice, and we cannot guarantee that any insurer will accept or renew a
                policy. Partner insurance agents and companies are licensed providers.
              </p>
            ) : null}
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
