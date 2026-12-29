import { seoFor } from "@/lib/seo";

export const metadata = {
  title: seoFor("/terms").title,
  description: seoFor("/terms").description,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="legal" id="content">
      <div className="wrap">
        <h1>Terms</h1>
        <p>Last updated: December 28, 2026</p>
        <p>
          These terms cover your use of the Richmond Quotes website. By submitting a request, you agree to them.
        </p>

        <h2>What this site is</h2>
        <p>
          Richmond Quotes is operated by a licensed Virginia property and casualty agent working through an
          insurance brokerage. The agent helps Richmond homeowners get a house ready for a policy review and
          quotes home, auto, home and auto, landlord, condo, and renters coverage through the brokerage. The
          agent is independent, works with multiple carriers, and has no loyalty to any single carrier. Home
          repairs are not performed by this site. Home-service requests may be shared with partner contractors.
        </p>

        <h2>Quotes and coverage</h2>
        <p>
          Submitting a form does not guarantee that a carrier will quote, accept, renew, or bind coverage.
          Quotes and coverage are subject to underwriting and carrier approval. A carrier decides whether to
          offer, renew, or price a policy. This site does not promise a discount or a savings amount.
        </p>

        <h2>Home-service requests</h2>
        <p>
          A home-service request may be shared with a partner contractor. Submitting that form does not
          guarantee that a contractor will contact you, visit the property, offer a price, or do the work.
          Timing, licensing, price, and workmanship are between you and the contractor you choose.
        </p>

        <h2>Your information</h2>
        <p>
          You agree that the information you submit is accurate and that you are allowed to request contact
          about the property. If you are a renter or are not the owner, say so on the form. A contractor may
          need the owner’s approval before inspecting or repairing a property.
        </p>

        <h2>Contact consent</h2>
        <p>
          The consent box on each form is required to submit a request. On an insurance request, you agree that
          the licensed P&C agent and brokerage for this site may contact you by phone, text, or email about that request, including at the
          number and email you provide, and including with automated technology or prerecorded messages where
          permitted by law. On a home-service request, you agree that Richmond Quotes and its partner contractors
          may contact you the same way. Consent is not a condition of purchase. Message and data rates may
          apply.
        </p>

        <h2>Emergencies</h2>
        <p>
          This site is not an emergency service. If anyone is in danger, call 911 or your local emergency
          number. Do not wait for a form response.
        </p>

        <h2>Acceptable use</h2>
        <p>
          Do not submit false requests, someone else’s information without permission, or automated spam. We
          may reject or delete requests that look abusive.
        </p>

        <h2>Limitation</h2>
        <p>
          To the extent the law allows, Richmond Quotes is not responsible for a carrier’s underwriting or
          coverage decision, or for a partner contractor’s acts, omissions, quotes, or work, or for delays in
          someone contacting you.
        </p>

        <h2>Changes</h2>
        <p>We may update these terms. The date at the top shows the latest version.</p>
      </div>
    </main>
  );
}
