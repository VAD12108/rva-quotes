import { brand } from "@/lib/brand";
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
        <p>Last updated: December 29, 2026</p>
        <p>
          These terms cover your use of the Richmond Quotes website. By submitting a request, you agree to them.
        </p>

        <h2>What this site is</h2>
        <p>
          Richmond Quotes collects home repair and maintenance requests for Richmond City, Henrico, Chesterfield,
          and Hanover. Someone from Richmond Quotes may contact you to understand the request and help connect
          you with a local pro. Requests may be shared with up to 3 partner contractors. This site does not
          perform the work. The site does not sell insurance. An independent insurance agent may contact you
          about coverage options only if you ask for that contact on the confirmation page.
        </p>

        <h2>Home-service requests</h2>
        <p>
          A home-service request may be shared with up to 3 partner contractors. Submitting that form does not
          guarantee that Richmond Quotes or a contractor will contact you, that a contractor will be a match,
          visit the property, offer a price, or do the work. Timing, licensing, price, and workmanship are
          between you and the contractor you choose.
        </p>

        <h2>Optional insurance contact</h2>
        <p>
          After a request is saved, the confirmation page has an optional, unchecked box: Interested in shopping
          your home &amp; auto insurance? Check to have an independent insurance agent contact you. Checking the
          box is a request for that agent to contact you by phone, text, or email about coverage options. It does
          not guarantee that an agent will contact you, quote coverage, or that a carrier will accept or renew a
          policy. Leaving the box unchecked means the request is not shared with an insurance agent.
        </p>

        <h2>Your information</h2>
        <p>
          You agree that the information you submit is accurate and that you are allowed to request contact
          about the property. If you are a renter or are not the owner, say so on the form. A contractor may
          need the owner’s approval before inspecting or repairing a property.
        </p>

        <h2>Contact consent</h2>
        <p>
          The consent box on each form is required to submit a request. You agree that Richmond Quotes and its
          partner contractors may contact you by phone, text, or email about that request, including at the
          number and email you provide. If you ask on the confirmation page for an independent insurance agent
          to contact you, that agent may contact you by phone, text, or email about coverage options. Consent is
          not a condition of purchase. Message and data rates may apply.
        </p>

        <h2>Contact</h2>
        <p>
          Email <a href={`mailto:${brand.email}`}>{brand.email}</a>.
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
          To the extent the law allows, Richmond Quotes is not responsible for a partner contractor’s acts,
          omissions, quotes, or work, for an independent insurance agent’s contact or coverage discussion, or
          for delays in someone contacting you.
        </p>

        <h2>Changes</h2>
        <p>We may update these terms. The date at the top shows the latest version.</p>
      </div>
    </main>
  );
}
