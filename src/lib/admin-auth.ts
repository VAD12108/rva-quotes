import { requireIdentity } from "../../cursor/identity.js";

const NO_STORE = { "cache-control": "private, no-store" };

export async function requireAdmin(request: Request): Promise<Response | { name: string; email: string }> {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) {
    return new Response(identity.body, {
      status: identity.status,
      headers: { ...NO_STORE, "content-type": "application/json" },
    });
  }
  if (identity.kind !== "person") {
    return Response.json({ error: "Owner sign-in required." }, { status: 403, headers: NO_STORE });
  }
  return { name: identity.name, email: identity.email };
}

export function adminJson(data: unknown, status = 200): Response {
  return Response.json(data, { status, headers: NO_STORE });
}

/** Block cross-site writes that carry a browser session. */
export function rejectCrossSite(request: Request): Response | null {
  const site = request.headers.get("sec-fetch-site");
  if (site === "same-origin" || site === "none") return null;
  if (site) {
    return Response.json({ error: "Cross-site request blocked." }, { status: 403, headers: NO_STORE });
  }
  const origin = request.headers.get("origin");
  if (!origin || origin === "null") {
    return Response.json({ error: "Cross-site request blocked." }, { status: 403, headers: NO_STORE });
  }
  return null;
}
