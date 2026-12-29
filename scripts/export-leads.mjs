import { writeFile } from "node:fs/promises";
import pg from "pg";

const args = process.argv.slice(2);

function flag(name) {
  const index = args.indexOf(name);
  if (index === -1) return "";
  return args[index + 1] ?? "";
}

const out = flag("--out") || "leads-backup.json";
const adminUrl = (flag("--admin-url") || process.env.LEADS_ADMIN_URL || "").replace(/\/$/, "");
const databaseUrl = (process.env.SOURCE_DATABASE_URL || process.env.DATABASE_URL || "").trim();

function clientConfig(url) {
  const needsSsl = /render\.com|sslmode=require/i.test(url);
  return needsSsl ? { connectionString: url, ssl: { rejectUnauthorized: false } } : { connectionString: url };
}

function cookieHeader(response) {
  const cookies = response.headers.getSetCookie?.() ?? [];
  if (cookies.length > 0) return cookies.map((cookie) => cookie.split(";")[0]).join("; ");
  const single = response.headers.get("set-cookie");
  return single ? single.split(";")[0] : "";
}

async function exportFromDatabase(url) {
  const client = new pg.Client(clientConfig(url));
  await client.connect();
  try {
    const result = await client.query(
      `select id, created_at, niche, status, name, phone, email, zip, out_of_area, consent, fields,
              photo_mime, photo_bytes, utm_source, utm_medium, utm_campaign, referrer
       from leads
       order by created_at asc`,
    );
    return result.rows.map((row) => ({
      id: row.id,
      created_at: new Date(row.created_at).toISOString(),
      niche: row.niche,
      status: row.status,
      name: row.name,
      phone: row.phone,
      email: row.email,
      zip: row.zip,
      out_of_area: Boolean(row.out_of_area),
      consent: Boolean(row.consent),
      fields: typeof row.fields === "string" ? JSON.parse(row.fields) : row.fields,
      photo_mime: row.photo_mime,
      photo_base64: row.photo_bytes ? Buffer.from(row.photo_bytes).toString("base64") : null,
      utm_source: row.utm_source ?? "",
      utm_medium: row.utm_medium ?? "",
      utm_campaign: row.utm_campaign ?? "",
      referrer: row.referrer ?? "",
    }));
  } finally {
    await client.end();
  }
}

async function adminLogin(baseUrl) {
  const password = (process.env.RVA_ADMIN_PASSWORD || "").trim();
  if (password.length < 16) {
    throw new Error("Set RVA_ADMIN_PASSWORD to the current admin password before exporting from the live site.");
  }
  const login = await fetch(`${baseUrl}/api/admin/login`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: baseUrl,
      "sec-fetch-site": "same-origin",
    },
    body: JSON.stringify({ password }),
  });
  if (!login.ok) throw new Error(`Admin login failed (${login.status}).`);
  const cookie = cookieHeader(login);
  if (!cookie) throw new Error("Admin login did not return a session cookie.");
  return cookie;
}

async function exportFromAdmin(baseUrl) {
  const cookie = await adminLogin(baseUrl);
  const headers = { cookie, "sec-fetch-site": "same-origin" };
  const backup = await fetch(`${baseUrl}/api/admin/export-backup`, { headers });
  if (backup.ok) {
    const payload = await backup.json();
    if (!Array.isArray(payload.leads)) throw new Error("Backup file did not contain leads.");
    return payload.leads;
  }

  const listed = await fetch(`${baseUrl}/api/admin/leads`, { headers });
  if (!listed.ok) throw new Error(`Lead list download failed (${listed.status}).`);
  const payload = await listed.json();
  if (!Array.isArray(payload.leads)) throw new Error("Lead list did not contain leads.");

  const leads = [];
  for (const lead of payload.leads) {
    let photoMime = null;
    let photoBase64 = null;
    if (lead.has_photo) {
      const photo = await fetch(`${baseUrl}/api/admin/photos/${lead.id}`, { headers });
      if (!photo.ok) throw new Error(`Photo download failed for lead ${lead.id} (${photo.status}).`);
      photoMime = photo.headers.get("content-type");
      photoBase64 = Buffer.from(await photo.arrayBuffer()).toString("base64");
    }
    leads.push({
      id: lead.id,
      created_at: lead.created_at,
      niche: lead.niche,
      status: lead.status,
      name: lead.name,
      phone: lead.phone,
      email: lead.email,
      zip: lead.zip,
      out_of_area: Boolean(lead.out_of_area),
      consent: Boolean(lead.consent),
      fields: lead.fields ?? {},
      photo_mime: photoMime,
      photo_base64: photoBase64,
      utm_source: lead.utm_source ?? "",
      utm_medium: lead.utm_medium ?? "",
      utm_campaign: lead.utm_campaign ?? "",
      referrer: lead.referrer ?? "",
    });
  }
  return leads;
}

const leads = adminUrl ? await exportFromAdmin(adminUrl) : databaseUrl ? await exportFromDatabase(databaseUrl) : null;
if (!leads) {
  console.error("Set DATABASE_URL, or pass --admin-url https://rva-quotes.apps.grok.bot and RVA_ADMIN_PASSWORD.");
  process.exit(1);
}

await writeFile(out, JSON.stringify({ version: 1, exported_at: new Date().toISOString(), leads }, null, 2));
console.log(`Wrote ${leads.length} leads to ${out}`);
