import { rejectCrossSite } from "@/lib/admin-auth";
import {
  adminPasswordConfigured,
  clientIp,
  createAdminSession,
  hashIp,
  loginBlocked,
  passwordMatches,
  recordLoginFailure,
  sessionCookie,
} from "@/lib/admin-password";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;

  if (!adminPasswordConfigured()) {
    return Response.json(
      { error: "The leads dashboard stays locked until the owner password is set." },
      { status: 503, headers: { "cache-control": "private, no-store" } },
    );
  }

  const ipHash = hashIp(clientIp(request));
  if (await loginBlocked(ipHash)) {
    return Response.json(
      { error: "Too many attempts. Please wait and try again." },
      { status: 429, headers: { "cache-control": "private, no-store" } },
    );
  }

  let password = "";
  try {
    const body = (await request.json()) as { password?: string };
    password = String(body.password ?? "");
  } catch {
    return Response.json({ error: "Could not read the password." }, { status: 400 });
  }

  if (!passwordMatches(password)) {
    await recordLoginFailure(ipHash);
    return Response.json(
      { error: "That password did not match." },
      { status: 401, headers: { "cache-control": "private, no-store" } },
    );
  }

  const token = await createAdminSession();
  return Response.json(
    { ok: true },
    {
      headers: {
        "cache-control": "private, no-store",
        "set-cookie": sessionCookie(token, 12 * 60 * 60),
      },
    },
  );
}
