import { brand } from "@/lib/brand";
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
        <p>Last updated: January 2, 2027</p>
        <p>
          Richmond Quotes (“we,” “us”) collects home repair and maintenance requests for the Richmond, Virginia
          area. This policy explains what we collect, why we collect it, and who receives it.
        </p>

        <h2>What we collect</h2>
        <p>When you submit a request, we collect the information on that form. Depending on the request, that can include:</p>
        <ul>
          <li>Your name, phone number, email address, and ZIP code</li>
          <li>A street address, if you choose to add one</li>
          <li>Details about the property, the problem, or the service you want</li>
          <li>Whether the request came from the short Quick Quote form</li>
          <li>
            Whether you later asked, on the confirmation page, for an independent insurance agent to contact you
          </li>
          <li>A photo, if you upload one</li>
          <li>The fact that you agreed to be contacted</li>
          <li>The campaign source, medium, and name from the link you used, if those are present</li>
          <li>The page that referred you, if your browser sends it</li>
        </ul>
        <p>
          We also keep basic technical records needed to run the site and limit spam, such as a hashed form of
          the network address used to submit the form.
        </p>
        <p>
          If analytics is turned on, the site may use Google Analytics cookies and similar usage data, such as
          pages visited, approximate location, and browser or device type. We do not send names, phone numbers,
          or email addresses to analytics.
        </p>

        <h2>How we use it</h2>
        <p>We use request information to:</p>
        <ul>
          <li>Receive and store your request</li>
          <li>Share a home-service request with up to 3 partner contractors</li>
          <li>
            Share the request with an independent insurance agent only if you asked for that contact on the
            confirmation page
          </li>
          <li>Contact you about the request</li>
          <li>Review or decline a request in our internal records</li>
          <li>Protect the site from spam and abuse</li>
          <li>Understand how the site is used, if analytics is enabled</li>
        </ul>

        <h2>Who we share it with</h2>
        <p>
          Home-service requests may be shared with up to 3 independent partner contractors, who may contact you
          by phone, text, or email about the request you submitted. If you ask on the confirmation page for an
          independent insurance agent to contact you, the request may also be shared with that agent so the agent
          can contact you about coverage options. If you do not make that optional request, we do not share the
          request with an insurance agent. We do not sell your information as a public mailing list.
        </p>
        <p>
          We use hosting, database, email, and analytics providers to operate the site. They process information
          only to provide that service.
        </p>

        <h2>Calls, texts, and email</h2>
        <p>
          If you check the required consent box, you agree that Richmond Quotes and its partner contractors may
          contact you about that request by phone, text, or email. If you later ask an independent insurance
          agent to contact you, you agree that the agent may contact you by phone, text, or email about coverage
          options. Consent is not a condition of buying any goods or services. Message and data rates may apply.
          You can ask a caller to stop contacting you. Reply STOP to a text to opt out of further texts from that
          sender, where that option is offered.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep lead records for as long as needed to handle the request, share a home-service request with
          contractors, keep business records, and meet legal obligations. You may ask us to delete a request,
          subject to records we must keep.
        </p>

        <h2>Your choices</h2>
        <p>
          You can choose not to submit a form. Optional fields can be left blank. The insurance-agent request on
          the confirmation page is optional and starts unchecked. After a Quick Quote, a longer form is optional.
          To ask about a request you already sent, or to request a privacy change, email{" "}
          <a href={`mailto:${brand.email}`}>{brand.email}</a> and include the phone number or email you used.
        </p>

        <h2>Contact</h2>
        <p>
          Email <a href={`mailto:${brand.email}`}>{brand.email}</a>.
        </p>

        <h2>Children</h2>
        <p>This site is for adults requesting home services. It is not directed to children.</p>

        <h2>Changes</h2>
        <p>We may update this policy. The date at the top shows the latest version.</p>
      </div>
    </main>
  );
}
