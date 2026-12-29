import { JsonLd } from "@/components/JsonLd";
import { faqJsonLd } from "@/lib/schema";
import { seoFor } from "@/lib/seo";

const prepFaq = [
  {
    q: "Does a better-kept house guarantee anything?",
    a: "No. This guide is general information. A contractor decides whether to take a job, and an insurer decides whether to accept, renew, or price a policy.",
  },
  {
    q: "Does this site sell insurance?",
    a: "No. After a request is sent, the confirmation page has an optional box if you want an independent insurance agent to contact you about home and auto coverage. Leaving the box unchecked means the request is not shared with an agent.",
  },
  {
    q: "Who does the home repairs?",
    a: "Home-service requests may be shared with partner contractors. Those contractors are expected to hold the licenses their work requires. This site does not perform the repairs.",
  },
];

export const metadata = {
  title: seoFor("/prep").title,
  description: seoFor("/prep").description,
  alternates: { canonical: "/prep" },
};

export default function PrepPage() {
  return (
    <main className="legal" id="content">
      <JsonLd data={faqJsonLd(prepFaq)} />
      <div className="wrap">
        <p className="eyebrow">Richmond homeowners</p>
        <h1>Home condition guide</h1>
        <p>
          This page is general information about the condition of a house. Issues such as an old roof or past
          water damage can matter to insurers. This site does not sell insurance and does not inspect the house.
        </p>

        <h2>What often matters on a house</h2>
        <p>
          The Insurance Information Institute says roof age, condition, material, and shape can affect how an
          insurer assesses risk. It also says that if a roof is over 20 years old when someone applies, most
          insurers will require it to pass an inspection, and some may decline the application or settle a later
          roof claim at actual cash value. A small leak, the Institute notes, can lead to water damage, mold,
          and mildew.
        </p>
        <p>
          Insurance.com describes homeowners inspections as reviews of claim risk. Items it lists include the
          roof, foundation, electrical and plumbing systems, basement moisture, mold or mildew, water damage,
          gutter clogs, and trees or limbs near the roof. An inspection can lead to a repair request, a higher
          premium, a nonrenewal, or a refusal to issue a new policy. Many inspections now use aerial images
          rather than a visit.
        </p>
        <p>
          Source:{" "}
          <a href="https://www.iii.org/article/how-your-roof-influences-your-home-and-business-insurance">
            Insurance Information Institute, How Your Roof Influences Your Home and Business Insurance
          </a>
          .
        </p>
        <p>
          Source:{" "}
          <a href="https://www.insurance.com/home-and-renters-insurance/homeowners-insurance-inspection/">
            Insurance.com, Homeowners insurance inspection: What do they check?
          </a>
          .
        </p>

        <h2>Virginia renewal and cancellation rules</h2>
        <p>
          For an owner-occupied dwelling policy in Virginia, a cancellation or refusal to renew generally
          requires written notice at least 30 days ahead. Nonpayment can use a shorter notice, at least 10 days.
          The notice must state the specific reason, except for nonpayment. Within 10 days of receiving the
          notice, the insured may ask the Commissioner of Insurance to review the action. These rules are in
          Code of Virginia § 38.2-2114.
        </p>
        <p>
          The same section says an insurer may not refuse to renew an owner-occupied dwelling policy solely
          because of certain factors, including a claim that resulted primarily from natural causes, or claims
          incurred more than 60 months before the current policy expires. The statute also says nothing in that
          section prohibits an insurer from setting rates using relevant actuarial data.
        </p>
        <p>
          Until January 1, 2027, cancellation during the policy term is limited to listed reasons. Those include
          willful or reckless acts, or physical changes that make the property uninsurable, when that finding
          comes from a physical inspection.
        </p>
        <p>
          Starting January 1, 2027, subsection K adds roof-age limits for asphalt shingle roofs on owner-occupied
          dwellings. An insurer may not refuse coverage, cancel, or refuse to renew solely because of roof age
          if the asphalt shingle roof is less than 15 years old, or without letting the owner prove the actual
          age. Regardless of age, the insurer may not take that action solely because of roof condition if an
          authorized inspector reports five or more years of useful life remaining. The insurer may still
          require repair of damaged or deficient portions noted in the report, and the protection does not cover
          unrepaired damage, deterioration, moisture intrusion, or similar conditions noted by an inspector.
        </p>
        <p>
          The Virginia SCC homeowners guide says a company may nonrenew at the end of a term for any reason with
          30 days’ written notice, subject to the limits above. It also says homeowners policies in Virginia
          generally do not cover flood, and that mold is covered when it results from a covered loss, but not
          when mold is the direct cause of loss.
        </p>
        <p>
          Source:{" "}
          <a href="https://law.lis.virginia.gov/vacode/title38.2/chapter22/section38.2-2114/">
            Code of Virginia § 38.2-2114
          </a>
          .
        </p>
        <p>
          Source:{" "}
          <a href="https://www.scc.virginia.gov/consumers/insurance/property-casualty-consumer/virginia-homeowners-insurance-guide/">
            Virginia SCC, Virginia Homeowners Insurance Guide
          </a>
          .
        </p>

        <h2>Home checklist</h2>
        <ul>
          <li>Find the roof age, or gather receipts, permits, or an inspection if you do not know it.</li>
          <li>Look for missing or curling shingles, leaks, and debris on the roof.</li>
          <li>Clear gutters and check that downspouts carry water away from the foundation.</li>
          <li>Note past leaks, stains, mold, or a musty crawl space, and whether repairs were finished.</li>
          <li>Look for foundation cracks, sticking doors, or uneven floors.</li>
          <li>Note whether the heating or cooling system is working, and whether it is a heat pump.</li>
          <li>Trim limbs that touch or hang over the roof.</li>
          <li>Keep photos and repair records.</li>
        </ul>

        <h2>Questions</h2>
        {prepFaq.map((item) => (
          <details className="more" key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </main>
  );
}
