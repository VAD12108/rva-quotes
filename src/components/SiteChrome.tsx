import Link from "next/link";
import { brand } from "@/lib/brand";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {brand.name}
        </Link>
        <nav className="nav" aria-label="Primary">
          <Link href="/readiness">Readiness check</Link>
          <Link href="/prep">Home guide</Link>
          <Link href="/#quotes">Quotes</Link>
          <Link className="button" href="/#quick-quote">
            Get a quote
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
        <p>{brand.shortDisclaimer}</p>
        <p>
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
        </p>
        <p>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/prep">Home guide</Link>
          <Link href="/credits">Photo credits</Link>
        </p>
      </div>
    </footer>
  );
}
