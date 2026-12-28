import Link from "next/link";
import { niches } from "@/lib/niches";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          RVA Quote Desk
        </Link>
        <nav className="nav" aria-label="Primary">
          {niches.map((niche) => (
            <Link key={niche.slug} href={`/${niche.slug}`}>
              {niche.navLabel}
            </Link>
          ))}
          <Link className="button" href="/#services">
            Request a quote
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          RVA Quote Desk is a request service for Richmond City, Henrico, Chesterfield, and Hanover. We share
          requests with partner companies. We are not the contractor doing the work.
        </p>
        <p>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
        </p>
      </div>
    </footer>
  );
}
