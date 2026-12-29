import { requireAdmin } from "@/lib/admin-auth";
import { toCsv } from "@/lib/csv";
import { listLeads, wantsInsuranceContact } from "@/lib/leads";
import { getNiche } from "@/lib/niches";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function cell(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value.join("; ");
  return value ?? "";
}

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

  const fieldNames = new Set<string>();
  for (const lead of leads) {
    for (const key of Object.keys(lead.fields)) fieldNames.add(key);
    const niche = getNiche(lead.niche);
    for (const field of niche?.fields ?? []) {
      if (field.type !== "file") fieldNames.add(field.name);
    }
  }
  const extra = [...fieldNames]
    .filter((name) => !["name", "phone", "email", "zip", "insurance_agent_contact", "insurance_consent"].includes(name))
    .sort();
  const headers = [
    "id",
    "created_at",
    "niche",
    "status",
    "name",
    "phone",
    "email",
    "zip",
    "out_of_area",
    "consent",
    "insurance_interest",
    "has_photo",
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "referrer",
    ...extra,
  ];
  const rows = leads.map((lead) => [
    lead.id,
    lead.created_at,
    lead.niche,
    lead.status,
    lead.name,
    lead.phone,
    lead.email,
    lead.zip,
    lead.out_of_area ? "yes" : "no",
    lead.consent ? "yes" : "no",
    wantsInsuranceContact(lead.fields) ? "yes" : "no",
    lead.has_photo ? "yes" : "no",
    lead.utm_source,
    lead.utm_medium,
    lead.utm_campaign,
    lead.referrer,
    ...extra.map((name) => cell(lead.fields[name])),
  ]);

  return new Response(toCsv(headers, rows), {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": 'attachment; filename="rva-quotes-leads.csv"',
      "cache-control": "private, no-store",
    },
  });
}
