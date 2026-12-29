import Link from "next/link";
import { InsuranceOptIn } from "@/components/InsuranceOptIn";
import { getNiche } from "@/lib/niches";

export const metadata = {
  title: "Request received",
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
          {niche ? `We saved your ${niche.name.toLowerCase()} request.` : "We saved your request."} Someone from
          Richmond Quotes may reach out to understand the problem and help connect you with a local pro. A
          partner contractor may also contact you by phone, text, or email.
        </p>
        <p className="muted">
          Home-service requests may be shared with up to 3 partner contractors. This site does not perform the
          work. If anyone is in danger, contact local emergency services.
        </p>
        <InsuranceOptIn />
        {quick && niche && niche.slug !== "prep-check" ? (
          <p>
            Optional: <Link href={`/${niche.slug}`}>add details on the longer {niche.name.toLowerCase()} form</Link>.
            You do not have to.
          </p>
        ) : null}
        {quick && niche?.slug === "prep-check" ? (
          <p>
            Optional: <Link href="/readiness">take the Home Readiness Check</Link>. You do not have to.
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
