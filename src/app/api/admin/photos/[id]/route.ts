import { requireAdmin } from "@/lib/admin-auth";
import { getLeadPhoto, isUuid } from "@/lib/leads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;

  const { id } = await context.params;
  if (!isUuid(id)) return new Response("Not found", { status: 404, headers: { "cache-control": "private, no-store" } });
  const photo = await getLeadPhoto(id);
  if (!photo) return new Response("Not found", { status: 404, headers: { "cache-control": "private, no-store" } });

  return new Response(new Uint8Array(photo.bytes), {
    headers: {
      "content-type": photo.mime,
      "cache-control": "private, no-store",
      "x-content-type-options": "nosniff",
    },
  });
}
