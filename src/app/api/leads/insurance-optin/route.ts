import { rejectCrossSite } from "@/lib/admin-auth";
import { leadForOptinRequest, parseOptinCookie, recordInsuranceOptIn, hashOptinToken } from "@/lib/insurance-optin";
import { notifyNewLead } from "@/lib/notify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE = { "cache-control": "private, no-store" };

export async function GET(request: Request) {
  const lead = await leadForOptinRequest(request);
  if (!lead) {
    return Response.json({ eligible: false, optedIn: false }, { headers: NO_STORE });
  }
  return Response.json({ eligible: true, optedIn: lead.optedIn }, { headers: NO_STORE });
}

export async function POST(request: Request) {
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;

  const lead = await leadForOptinRequest(request);
  const parsed = parseOptinCookie(request);
  if (!lead || !parsed) {
    return Response.json({ error: "This confirmation is no longer available." }, { status: 403, headers: NO_STORE });
  }

  let body: { consent?: unknown };
  try {
    body = (await request.json()) as { consent?: unknown };
  } catch {
    return Response.json({ error: "Could not read the request." }, { status: 400, headers: NO_STORE });
  }

  if (body.consent !== true && body.consent !== "yes") {
    return Response.json(
      { error: "Please agree to be contacted by an independent insurance agent." },
      { status: 400, headers: NO_STORE },
    );
  }

  if (lead.optedIn) {
    return Response.json({ ok: true, optedIn: true }, { headers: NO_STORE });
  }

  const saved = await recordInsuranceOptIn(lead.id, hashOptinToken(parsed.token));
  if (!saved) {
    return Response.json({ error: "This confirmation is no longer available." }, { status: 403, headers: NO_STORE });
  }
  try {
    await notifyNewLead(lead.id, "insurance-optin");
  } catch {
    console.error("lead alert failed");
  }
  return Response.json({ ok: true, optedIn: true }, { headers: NO_STORE });
}
