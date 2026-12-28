import { adminJson, rejectCrossSite, requireAdmin } from "@/lib/admin-auth";
import { deleteLead, isUuid, updateLeadStatus } from "@/lib/leads";
import { isLeadStatus } from "@/lib/niches";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;

  const { id } = await context.params;
  if (!isUuid(id)) return adminJson({ error: "Lead not found." }, 404);

  let body: { status?: string };
  try {
    body = (await request.json()) as { status?: string };
  } catch {
    return adminJson({ error: "Could not read the request." }, 400);
  }
  if (!body.status || !isLeadStatus(body.status)) {
    return adminJson({ error: "Choose a valid status." }, 400);
  }
  const updated = await updateLeadStatus(id, body.status);
  if (!updated) return adminJson({ error: "Lead not found." }, 404);
  return adminJson({ ok: true });
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;

  const { id } = await context.params;
  if (!isUuid(id)) return adminJson({ error: "Lead not found." }, 404);
  const deleted = await deleteLead(id);
  if (!deleted) return adminJson({ error: "Lead not found." }, 404);
  return adminJson({ ok: true });
}
