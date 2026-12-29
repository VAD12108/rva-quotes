import { ReadinessCheck } from "@/components/ReadinessCheck";

import { seoFor } from "@/lib/seo";

export const metadata = {
  title: seoFor("/readiness").title,
  description: seoFor("/readiness").description,
  alternates: { canonical: "/readiness" },
};

export default function ReadinessPage() {
  return (
    <main className="legal" id="content">
      <div className="wrap">
        <p className="eyebrow">Richmond homeowners</p>
        <h1>Home Readiness Check</h1>
        <p>
          Answer a few questions about the roof, water, crawl space, HVAC, and gutters. The summary points to
          matching home-service request forms. It is not an inspection or a quote. Issues such as an old roof or
          past water damage can matter to insurers, but this check does not sell insurance.
        </p>
        <ReadinessCheck />
      </div>
    </main>
  );
}
