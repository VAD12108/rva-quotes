import { sql } from "./db";
import { isLeadStatus, type LeadStatus } from "./niches";

export type LeadRecord = {
  id: string;
  created_at: string;
  niche: string;
  status: LeadStatus;
  name: string;
  phone: string;
  email: string;
  zip: string;
  out_of_area: boolean;
  consent: boolean;
  fields: Record<string, string | string[]>;
  has_photo: boolean;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  referrer: string;
};

type LeadRow = {
  id: string;
  created_at: Date | string;
  niche: string;
  status: string;
  name: string;
  phone: string;
  email: string;
  zip: string;
  out_of_area: boolean;
  consent: boolean;
  fields: Record<string, string | string[]> | string;
  has_photo: boolean;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  referrer: string;
};

function asIso(value: Date | string): string {
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

function asFields(value: LeadRow["fields"]): Record<string, string | string[]> {
  if (typeof value === "string") return JSON.parse(value) as Record<string, string | string[]>;
  return value ?? {};
}

function mapLead(row: LeadRow): LeadRecord {
  return {
    id: row.id,
    created_at: asIso(row.created_at),
    niche: row.niche,
    status: isLeadStatus(row.status) ? row.status : "new",
    name: row.name,
    phone: row.phone,
    email: row.email,
    zip: row.zip,
    out_of_area: Boolean(row.out_of_area),
    consent: Boolean(row.consent),
    fields: asFields(row.fields),
    has_photo: Boolean(row.has_photo),
    utm_source: row.utm_source ?? "",
    utm_medium: row.utm_medium ?? "",
    utm_campaign: row.utm_campaign ?? "",
    referrer: row.referrer ?? "",
  };
}

export type LeadFilters = {
  niche?: string;
  status?: string;
  from?: string;
  to?: string;
  insurance?: string;
};

export function wantsInsuranceContact(fields: Record<string, string | string[]>): boolean {
  const value = fields.insurance_agent_contact;
  const text = Array.isArray(value) ? value[0] : value;
  return text === "yes";
}

export async function listLeads(filters: LeadFilters): Promise<LeadRecord[]> {
  const clauses: string[] = [];
  const params: unknown[] = [];

  if (filters.niche) {
    params.push(filters.niche);
    clauses.push(`niche = $${params.length}`);
  }
  if (filters.status && isLeadStatus(filters.status)) {
    params.push(filters.status);
    clauses.push(`status = $${params.length}`);
  }
  if (filters.from && /^\d{4}-\d{2}-\d{2}$/.test(filters.from)) {
    params.push(filters.from);
    clauses.push(`created_at >= $${params.length}::date`);
  }
  if (filters.to && /^\d{4}-\d{2}-\d{2}$/.test(filters.to)) {
    params.push(filters.to);
    clauses.push(`created_at < ($${params.length}::date + interval '1 day')`);
  }
  if (filters.insurance === "yes") {
    clauses.push(`coalesce(fields->>'insurance_agent_contact', 'no') = 'yes'`);
  } else if (filters.insurance === "no") {
    clauses.push(`coalesce(fields->>'insurance_agent_contact', 'no') <> 'yes'`);
  }

  const where = clauses.length ? `where ${clauses.join(" and ")}` : "";
  const rows = await sql<LeadRow>(
    `select id, created_at, niche, status, name, phone, email, zip, out_of_area, consent, fields,
            (photo_bytes is not null) as has_photo, utm_source, utm_medium, utm_campaign, referrer
     from leads
     ${where}
     order by created_at desc
     limit 1000`,
    params,
  );
  return rows.map(mapLead);
}

export async function updateLeadStatus(id: string, status: LeadStatus): Promise<boolean> {
  const rows = await sql<{ id: string }>(
    "update leads set status = $2 where id = $1 returning id",
    [id, status],
  );
  return rows.length > 0;
}

export async function deleteLead(id: string): Promise<boolean> {
  const rows = await sql<{ id: string }>("delete from leads where id = $1 returning id", [id]);
  return rows.length > 0;
}

export type LeadBackup = {
  id: string;
  created_at: string;
  niche: string;
  status: string;
  name: string;
  phone: string;
  email: string;
  zip: string;
  out_of_area: boolean;
  consent: boolean;
  fields: Record<string, string | string[]>;
  photo_mime: string | null;
  photo_base64: string | null;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  referrer: string;
};

export async function exportLeadsForTransfer(): Promise<LeadBackup[]> {
  const rows = await sql<{
    id: string;
    created_at: Date | string;
    niche: string;
    status: string;
    name: string;
    phone: string;
    email: string;
    zip: string;
    out_of_area: boolean;
    consent: boolean;
    fields: Record<string, string | string[]> | string;
    photo_mime: string | null;
    photo_bytes: Buffer | Uint8Array | null;
    utm_source: string;
    utm_medium: string;
    utm_campaign: string;
    referrer: string;
  }>(
    `select id, created_at, niche, status, name, phone, email, zip, out_of_area, consent, fields,
            photo_mime, photo_bytes, utm_source, utm_medium, utm_campaign, referrer
     from leads
     order by created_at asc`,
  );
  return rows.map((row) => {
    const bytes = row.photo_bytes
      ? Buffer.isBuffer(row.photo_bytes)
        ? row.photo_bytes
        : Buffer.from(row.photo_bytes)
      : null;
    return {
      id: row.id,
      created_at: asIso(row.created_at),
      niche: row.niche,
      status: row.status,
      name: row.name,
      phone: row.phone,
      email: row.email,
      zip: row.zip,
      out_of_area: Boolean(row.out_of_area),
      consent: Boolean(row.consent),
      fields: asFields(row.fields),
      photo_mime: row.photo_mime,
      photo_base64: bytes ? bytes.toString("base64") : null,
      utm_source: row.utm_source ?? "",
      utm_medium: row.utm_medium ?? "",
      utm_campaign: row.utm_campaign ?? "",
      referrer: row.referrer ?? "",
    };
  });
}

export type LeadAlert = {
  id: string;
  niche: string;
  name: string;
  phone: string;
  email: string;
  zip: string;
  utm_source: string;
  utm_campaign: string;
  insuranceOptIn: boolean;
};

export async function getLeadForAlert(id: string): Promise<LeadAlert | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<{
    id: string;
    niche: string;
    name: string;
    phone: string;
    email: string;
    zip: string;
    fields: Record<string, string | string[]> | string;
    utm_source: string;
    utm_campaign: string;
  }>(
    `select id, niche, name, phone, email, zip, fields, utm_source, utm_campaign
     from leads
     where id = $1`,
    [id],
  );
  const row = rows[0];
  if (!row) return null;
  return {
    id: row.id,
    niche: row.niche,
    name: row.name,
    phone: row.phone,
    email: row.email,
    zip: row.zip,
    utm_source: row.utm_source ?? "",
    utm_campaign: row.utm_campaign ?? "",
    insuranceOptIn: wantsInsuranceContact(asFields(row.fields)),
  };
}

export async function getLeadPhoto(id: string): Promise<{ mime: string; bytes: Buffer } | null> {
  const rows = await sql<{ photo_mime: string | null; photo_bytes: Buffer | Uint8Array | null }>(
    "select photo_mime, photo_bytes from leads where id = $1",
    [id],
  );
  const row = rows[0];
  if (!row?.photo_mime || !row.photo_bytes) return null;
  const bytes = Buffer.isBuffer(row.photo_bytes) ? row.photo_bytes : Buffer.from(row.photo_bytes);
  return { mime: row.photo_mime, bytes };
}

export function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
