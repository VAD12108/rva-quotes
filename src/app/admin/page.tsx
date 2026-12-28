import { headers } from "next/headers";
import { AdminDashboard } from "@/components/AdminDashboard";
import { getIdentity } from "../../../cursor/identity.js";

export const dynamic = "force-dynamic";
export const metadata = { title: "Leads", robots: { index: false, follow: false } };

export default async function AdminPage() {
  const identity = await getIdentity(await headers());
  if (!identity.verified || identity.kind !== "person") {
    return (
      <main className="legal" id="content">
        <div className="wrap card">
          <h1>Owner sign-in required</h1>
          <p>
            The leads dashboard is only for the site owner. Open this page while signed in to Grok Bot. This
            site does not use a separate password.
          </p>
        </div>
      </main>
    );
  }

  const label = identity.name || identity.email || "Owner";
  return (
    <>
      {identity.simulated ? (
        <div className="wrap">
          <p className="warning">
            Local preview is using a simulated viewer, not a real Grok Bot sign-in. The published dashboard
            uses the owner’s Grok Bot sign-in.
          </p>
        </div>
      ) : null}
      <AdminDashboard viewerLabel={label} />
    </>
  );
}
