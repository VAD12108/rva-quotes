import { rejectCrossSite } from "@/lib/admin-auth";
import { ADMIN_COOKIE, clearAdminSession, readCookie, sessionCookie } from "@/lib/admin-password";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;
  await clearAdminSession(readCookie(request, ADMIN_COOKIE));
  return Response.json(
    { ok: true },
    {
      headers: {
        "cache-control": "private, no-store",
        "set-cookie": sessionCookie("", 0),
      },
    },
  );
}
