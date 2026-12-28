import Link from "next/link";
import { Photo } from "@/components/Photo";
import { StickyCta } from "@/components/SiteChrome";
import { niches } from "@/lib/niches";
import { nichePhoto } from "@/lib/photos";

export default function HomePage() {
  return (
    <main id="content">
      <link rel="preload" as="image" href="/photos/home-800.webp" type="image/webp" media="(max-width: 800px)" />
      <link rel="preload" as="image" href="/photos/home-1400.webp" type="image/webp" media="(min-width: 801px)" />
      <section className="hero-photo">
        <Photo id="home" priority sizes="100vw" />
        <div className="wrap hero-copy">
          <p className="eyebrow">Richmond, Henrico, Chesterfield, Hanover</p>
          <h1>Tell us what the house needs. Local companies can follow up.</h1>
          <p className="lede">
            RVA Quote Desk is a request service for homeowners and property decision-makers around Richmond.
            Choose a service, send the details, and partner companies may contact you. We do not do the work
            ourselves.
          </p>
          <p>
            <a className="button" href="#services">
              Choose a service
            </a>
          </p>
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <h2>Request a quote</h2>
          <p className="muted">Each service has its own short form. Start with the job that matches the house.</p>
          <div className="grid services" style={{ marginTop: 18 }}>
            {niches.map((niche) => (
              <article className="card service-card" key={niche.slug}>
                <Photo id={nichePhoto[niche.slug]} sizes="(min-width: 1040px) 33vw, (min-width: 800px) 50vw, 100vw" />
                <div className="card-body">
                  <p className="eyebrow">{niche.eyebrow}</p>
                  <h3>{niche.name}</h3>
                  <p className="muted">{niche.summary}</p>
                  <p>
                    <Link className="button" href={`/${niche.slug}`}>
                      {niche.cta}
                    </Link>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>How a request works</h2>
          <div className="grid three">
            <article className="card">
              <h3>1. Describe the problem</h3>
              <p className="muted">Each form asks for the details that matter for that kind of work.</p>
            </article>
            <article className="card">
              <h3>2. We share the request</h3>
              <p className="muted">Your request is stored and shared with partner service providers.</p>
            </article>
            <article className="card">
              <h3>3. A partner may contact you</h3>
              <p className="muted">A company may call, text, or email about the request you sent.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap place-band">
          <Photo id="monument" sizes="(min-width: 800px) 40vw, 100vw" />
          <div className="card">
            <h2>Serving the Richmond area</h2>
            <p className="muted">
              Requests are intended for Richmond City and Henrico, Chesterfield, and Hanover counties, including
              places such as the Fan, Church Hill, Scott’s Addition, Short Pump, Glen Allen, Midlothian, Chester,
              Mechanicsville, and Ashland.
            </p>
            <p className="muted">
              We do not invent reviews, license numbers, or response times. A partner company decides whether and
              when to contact you.
            </p>
          </div>
        </div>
      </section>
      <StickyCta href="#services" label="Request a quote" />
    </main>
  );
}
