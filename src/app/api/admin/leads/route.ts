import { adminJson, requireAdmin } from "@/lib/admin-auth";
import { listLeads } from "@/lib/leads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;

  const url = new URL(request.url);
  const leads = await listLeads({
    niche: url.searchParams.get("niche") ?? undefined,
    status: url.searchParams.get("status") ?? undefined,
    from: url.searchParams.get("from") ?? undefined,
    to: url.searchParams.get("to") ?? undefined,
    insurance: url.searchParams.get("insurance") ?? undefined,
  });
  return adminJson({ leads });
}
