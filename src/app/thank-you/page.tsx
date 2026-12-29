import Link from "next/link";
import { getNiche } from "@/lib/niches";

export const metadata = {
  title: "Request received",
  robots: { index: false, follow: false },
};

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ niche?: string; source?: string }>;
}) {
  const { niche: slug, source } = await searchParams;
  const niche = slug ? getNiche(slug) : undefined;
  const quick = source === "quick-quote";

  return (
    <main className="legal" id="content">
      <div className="wrap card">
        <p className="eyebrow">Request received</p>
        <h1>Thank you. Your request is in.</h1>
        <p>
          {niche ? `We saved your ${niche.name.toLowerCase()} request.` : "We saved your request."}{" "}
          {niche?.category === "home"
            ? "A partner contractor may contact you by phone, text, or email using the details you provided."
            : "The licensed agent and brokerage may contact you by phone, text, or email using the details you provided."}
        </p>
        <p className="muted">
          {niche?.category === "home"
            ? "Home-service requests may be shared with partner contractors. This site does not perform the work."
            : "Quotes and coverage are subject to underwriting and carrier approval. A carrier is not guaranteed to accept or renew a policy."}{" "}
          If anyone is in danger, contact local emergency services.
        </p>
        {quick && niche && niche.slug !== "prep-check" ? (
          <p>
            Optional: <Link href={`/${niche.slug}`}>add details on the longer {niche.name.toLowerCase()} form</Link>.
            You do not have to.
          </p>
        ) : null}
        {quick && niche?.slug === "prep-check" ? (
          <p>
            Optional: <Link href="/readiness">take the Insurance Readiness Check</Link>. You do not have to.
          </p>
        ) : null}
        <p>
          <Link className="button" href="/">
            Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}
