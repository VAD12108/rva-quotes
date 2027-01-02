import { createHash, randomUUID } from "node:crypto";
import { sql } from "@/lib/db";
import { hashOptinToken, newOptinToken, optinCookie } from "@/lib/insurance-optin";
import { notifyNewLead } from "@/lib/notify";
import { sanitizeLeadSource } from "@/lib/attribution";
import { sniffImageMime, validateLead } from "@/lib/validate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const WINDOW_MINUTES = 15;
const MAX_PER_WINDOW = 6;

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function hashIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex");
}

function fieldMap(form: FormData): Record<string, string | string[]> {
  const fields: Record<string, string | string[]> = {};
  for (const key of new Set(form.keys())) {
    if (key === "photo" || key === "company_website") continue;
    const values = form.getAll(key).filter((value): value is string => typeof value === "string");
    fields[key] = values.length > 1 ? values : (values[0] ?? "");
  }
  return fields;
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") || "0");
  if (length > 4.5 * 1024 * 1024) {
    return Response.json({ error: "That upload is too large." }, { status: 413 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "Could not read the form." }, { status: 400 });
  }

  const honeypot = String(form.get("company_website") ?? "").trim();
  if (honeypot) {
    return Response.json({ ok: true, id: randomUUID() });
  }

  const ipHash = hashIp(clientIp(request));
  await sql("delete from lead_rate_limits where created_at < now() - interval '1 day'");
  const recent = await sql<{ n: number }>(
    `select count(*)::int as n from lead_rate_limits
     where ip_hash = $1 and created_at > now() - ($2 || ' minutes')::interval`,
    [ipHash, String(WINDOW_MINUTES)],
  );
  if ((recent[0]?.n ?? 0) >= MAX_PER_WINDOW) {
    return Response.json(
      { error: "Too many requests. Please wait a few minutes and try again." },
      { status: 429, headers: { "retry-after": String(WINDOW_MINUTES * 60) } },
    );
  }

  let photo: { mime: string; bytes: Buffer } | null = null;
  const upload = form.get("photo");
  if (upload instanceof File && upload.size > 0) {
    const bytes = Buffer.from(await upload.arrayBuffer());
    const mime = sniffImageMime(bytes);
    if (!mime) {
      return Response.json({ errors: { photo: "Upload a JPG, PNG, or WebP photo." } }, { status: 400 });
    }
    photo = { mime, bytes };
  }

  const niche = String(form.get("niche") ?? "");
  const checked = validateLead({ niche, fields: fieldMap(form), photo });
  if (!checked.ok) {
    return Response.json({ errors: checked.errors }, { status: 400 });
  }

  const id = randomUUID();
  const lead = checked.lead;
  const source = sanitizeLeadSource(fieldMap(form));
  const optinToken = newOptinToken();
  await sql(
    `insert into leads (
      id, niche, status, name, phone, email, zip, out_of_area, consent, fields, photo_mime, photo_bytes,
      utm_source, utm_medium, utm_campaign, referrer, insurance_optin_token_hash
    ) values ($1, $2, 'new', $3, $4, $5, $6, $7, true, $8::jsonb, $9, $10, $11, $12, $13, $14, $15)`,
    [
      id,
      lead.niche,
      lead.name,
      lead.phone,
      lead.email,
      lead.zip,
      lead.outOfArea,
      JSON.stringify(lead.fields),
      lead.photo?.mime ?? null,
      lead.photo?.bytes ?? null,
      source.utm_source,
      source.utm_medium,
      source.utm_campaign,
      source.referrer,
      hashOptinToken(optinToken),
    ],
  );
  await sql("insert into lead_rate_limits (ip_hash) values ($1)", [ipHash]);
  try {
    await notifyNewLead(id);
  } catch {
    console.error("lead alert failed");
  }

  return Response.json(
    { ok: true, niche: lead.niche },
    { headers: { "set-cookie": optinCookie(id, optinToken) } },
  );
}
