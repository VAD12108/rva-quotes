import Link from "next/link";
import { niches } from "@/lib/niches";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="wrap">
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
        <div className="wrap grid services">
          {niches.map((niche) => (
            <article className="card" key={niche.slug}>
              <p className="eyebrow">{niche.eyebrow}</p>
              <h2>{niche.name}</h2>
              <p className="muted">{niche.summary}</p>
              <p>
                <Link className="button" href={`/${niche.slug}`}>
                  {niche.cta}
                </Link>
              </p>
            </article>
          ))}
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
        <div className="wrap card">
          <h2>Serving the Richmond area</h2>
          <p className="muted">
            Requests are intended for Richmond City and Henrico, Chesterfield, and Hanover counties, including
            places such as the Fan, Church Hill, Scott’s Addition, Short Pump, Glen Allen, Midlothian, Chester,
            Mechanicsville, and Ashland.
          </p>
        </div>
      </section>
    </main>
  );
}
