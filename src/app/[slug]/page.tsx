import { notFound } from "next/navigation";
import { LeadForm } from "@/components/LeadForm";
import { getNiche, niches } from "@/lib/niches";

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

  return (
    <main>
      <section className="hero">
        <div className="wrap split">
          <div>
            <p className="eyebrow">{niche.eyebrow}</p>
            <h1>{niche.headline}</h1>
            <p className="lede">{niche.subhead}</p>
            {niche.tone === "urgent" ? (
              <p className="urgent">
                If water is still coming in, or you smell gas or see a safety hazard, handle the immediate
                danger first. This form is a request for a follow-up, not emergency dispatch.
              </p>
            ) : null}
            <p>
              <a className="button" href="#request">
                {niche.cta}
              </a>
            </p>
            <ul>
              {niche.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="muted">{niche.localNote}</p>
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
    </main>
  );
}
