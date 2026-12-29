import { requireAdmin } from "@/lib/admin-auth";
import { exportLeadsForTransfer } from "@/lib/leads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;

  const leads = await exportLeadsForTransfer();
  const body = JSON.stringify({
    version: 1,
    exported_at: new Date().toISOString(),
    leads,
  });

  return new Response(body, {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "content-disposition": 'attachment; filename="rva-quotes-leads-backup.json"',
      "cache-control": "private, no-store",
    },
  });
}
