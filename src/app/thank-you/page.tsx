import Link from "next/link";
import { getNiche } from "@/lib/niches";

export const metadata = { title: "Request received" };

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ niche?: string }>;
}) {
  const { niche: slug } = await searchParams;
  const niche = slug ? getNiche(slug) : undefined;

  return (
    <main className="legal" id="content">
      <div className="wrap card">
        <p className="eyebrow">Request received</p>
        <h1>Thank you. Your request is in.</h1>
        <p>
          {niche
            ? `We saved your ${niche.name.toLowerCase()} request.`
            : "We saved your request."}{" "}
          A partner company may contact you by phone, text, or email using the details you provided.
        </p>
        <p className="muted">
          RVA Quote Desk does not perform the work and does not guarantee that a company will call, or when.
          If this is an emergency and anyone is in danger, contact local emergency services.
        </p>
        <p>
          <Link className="button" href="/">
            Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}
