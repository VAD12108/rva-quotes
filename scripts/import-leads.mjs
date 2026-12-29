import { readFile } from "node:fs/promises";
import pg from "pg";

const file = process.argv[2] || "leads-backup.json";
const databaseUrl = (process.env.DATABASE_URL || "").trim();
if (!databaseUrl) {
  console.error("Set DATABASE_URL to the new Postgres database before importing.");
  process.exit(1);
}

const payload = JSON.parse(await readFile(file, "utf8"));
if (payload?.version !== 1 || !Array.isArray(payload.leads)) {
  console.error("That file is not a Richmond Quotes lead backup.");
  process.exit(1);
}

const needsSsl = /render\.com|sslmode=require/i.test(databaseUrl);
const client = new pg.Client(
  needsSsl ? { connectionString: databaseUrl, ssl: { rejectUnauthorized: false } } : { connectionString: databaseUrl },
);
await client.connect();

let imported = 0;
try {
  for (const lead of payload.leads) {
    const photo = lead.photo_base64 ? Buffer.from(lead.photo_base64, "base64") : null;
    await client.query(
      `insert into leads (
         id, created_at, niche, status, name, phone, email, zip, out_of_area, consent, fields,
         photo_mime, photo_bytes, utm_source, utm_medium, utm_campaign, referrer
       ) values (
         $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11::jsonb,
         $12, $13, $14, $15, $16, $17
       )
       on conflict (id) do update set
         created_at = excluded.created_at,
         niche = excluded.niche,
         status = excluded.status,
         name = excluded.name,
         phone = excluded.phone,
         email = excluded.email,
         zip = excluded.zip,
         out_of_area = excluded.out_of_area,
         consent = excluded.consent,
         fields = excluded.fields,
         photo_mime = excluded.photo_mime,
         photo_bytes = excluded.photo_bytes,
         utm_source = excluded.utm_source,
         utm_medium = excluded.utm_medium,
         utm_campaign = excluded.utm_campaign,
         referrer = excluded.referrer`,
      [
        lead.id,
        lead.created_at,
        lead.niche,
        lead.status,
        lead.name,
        lead.phone,
        lead.email,
        lead.zip,
        Boolean(lead.out_of_area),
        Boolean(lead.consent),
        JSON.stringify(lead.fields ?? {}),
        lead.photo_mime ?? null,
        photo,
        lead.utm_source ?? "",
        lead.utm_medium ?? "",
        lead.utm_campaign ?? "",
        lead.referrer ?? "",
      ],
    );
    imported += 1;
  }
} finally {
  await client.end();
}

console.log(`Imported ${imported} leads from ${file}`);
