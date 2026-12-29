import {
  ADMIN_COOKIE,
  adminPasswordConfigured,
  adminSessionValid,
  readCookie,
} from "./admin-password";

const NO_STORE = { "cache-control": "private, no-store" };

export async function requireAdmin(request: Request): Promise<Response | { name: string }> {
  if (!adminPasswordConfigured()) {
    return Response.json({ error: "The leads dashboard is locked." }, { status: 401, headers: NO_STORE });
  }
  const token = readCookie(request, ADMIN_COOKIE);
  if (!(await adminSessionValid(token))) {
    return Response.json({ error: "Owner password required." }, { status: 401, headers: NO_STORE });
  }
  return { name: "Owner" };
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
