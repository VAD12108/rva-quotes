import { ReadinessCheck } from "@/components/ReadinessCheck";

export const metadata = { title: "Insurance Readiness Check" };

export default function ReadinessPage() {
  return (
    <main className="legal" id="content">
      <div className="wrap">
        <p className="eyebrow">Richmond homeowners</p>
        <h1>Insurance Readiness Check</h1>
        <p>
          Answer a few questions about the roof, water, crawl space, and gutters. The summary points to matching
          request forms. It does not decide coverage.
        </p>
        <ReadinessCheck />
      </div>
    </main>
  );
}
