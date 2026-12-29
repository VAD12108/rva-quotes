import { seoFor } from "@/lib/seo";

export const metadata = {
  title: seoFor("/privacy").title,
  description: seoFor("/privacy").description,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="legal" id="content">
      <div className="wrap">
        <h1>Privacy Policy</h1>
        <p>Last updated: December 28, 2026</p>
        <p>
          Richmond Quotes (“we,” “us”) is a licensed local property and casualty agency. People in the Richmond,
          Virginia area can send a home-service request, an insurance-readiness request, or an insurance quote
          request. This policy explains what we collect, why we collect it, and who receives it.
        </p>

        <h2>What we collect</h2>
        <p>When you submit a request, we collect the information on that form. Depending on the request, that can include:</p>
        <ul>
          <li>Your name, phone number, email address, and ZIP code</li>
          <li>A property or garaging address, if the form asks for it</li>
          <li>Details about the property, the problem, vehicles, drivers, or current coverage</li>
          <li>Whether the request came from the short Quick Quote form</li>
          <li>A photo, if you upload one</li>
          <li>The fact that you agreed to be contacted</li>
          <li>The campaign source, medium, and name from the link you used, if those are present</li>
          <li>The page that referred you, if your browser sends it</li>
        </ul>
        <p>
          We also keep basic technical records needed to run the site and limit spam, such as a hashed form of
          the network address used to submit the form.
        </p>

        <h2>How we use it</h2>
        <p>We use request information to:</p>
        <ul>
          <li>Receive and store your request</li>
          <li>Prepare and discuss an insurance quote, or share a home-service request with partner contractors</li>
          <li>Contact you about the request</li>
          <li>Review or decline a request in our internal records</li>
          <li>Protect the site from spam and abuse</li>
        </ul>

        <h2>Who we share it with</h2>
        <p>
          Insurance quote requests are handled by the licensed P&C agent and brokerage for this site. Home-service requests may be shared
          with independent partner contractors, who may contact you by phone, text, or email about the request
          you submitted. We do not sell your information as a public mailing list.
        </p>
        <p>
          We use hosting and database providers to operate the site. They process information only to provide
          that service. An insurance quote may also require sharing the details you submitted with a carrier for
          underwriting.
        </p>

        <h2>Calls, texts, and email</h2>
        <p>
          If you check the consent box on an insurance request, you agree that the licensed P&C agent and brokerage for this site may
          contact you about that request by phone, text, or email, including with automated technology or
          prerecorded messages where the law allows. If you check the consent box on a home-service request, you
          agree that Richmond Quotes and its partner contractors may contact you the same way. Consent is not a
          condition of buying any goods or services. Message and data rates may apply. You can ask a caller to
          stop contacting you. Reply STOP to a text to opt out of further texts from that sender, where that
          option is offered.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep lead records for as long as needed to handle the request, share a home-service request with
          contractors, keep business records, and meet legal obligations. You may ask us to delete a request,
          subject to records we must keep.
        </p>

        <h2>Your choices</h2>
        <p>
          You can choose not to submit a form. Optional fields can be left blank. After a Quick Quote, a longer
          form is optional. To ask about a request you already sent, contact the agent or contractor who reached
          you, or submit a new request that says you want a privacy change and include the phone number or email
          you used before.
        </p>

        <h2>Children</h2>
        <p>This site is for adults requesting home services or insurance quotes. It is not directed to children.</p>

        <h2>Changes</h2>
        <p>We may update this policy. The date at the top shows the latest version.</p>
      </div>
    </main>
  );
}
