import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { readCookie } from "./admin-password";
import { sql } from "./db";
import { isUuid, wantsInsuranceContact } from "./leads";

export const OPTIN_COOKIE = "rva_quote_optin";
const MAX_AGE_SECONDS = 2 * 60 * 60;
const MAX_LEAD_AGE_HOURS = 24;

type OptinLead = {
  id: string;
  fields: Record<string, string | string[]> | string;
  insurance_optin_token_hash: string | null;
  created_at: Date | string;
};

export function hashOptinToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function newOptinToken(): string {
  return randomBytes(32).toString("base64url");
}

export function optinCookie(leadId: string, token: string): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${OPTIN_COOKIE}=${encodeURIComponent(`${leadId}.${token}`)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${MAX_AGE_SECONDS}${secure}`;
}

export function parseOptinCookie(request: Request): { id: string; token: string } | null {
  const raw = readCookie(request, OPTIN_COOKIE);
  const split = raw.indexOf(".");
  if (split < 1) return null;
  const id = raw.slice(0, split);
  const token = raw.slice(split + 1);
  if (!isUuid(id) || token.length < 20 || token.length > 200) return null;
  return { id, token };
}

function asFields(value: OptinLead["fields"]): Record<string, string | string[]> {
  if (typeof value === "string") return JSON.parse(value) as Record<string, string | string[]>;
  return value ?? {};
}

function hashesMatch(stored: string, token: string): boolean {
  const expected = Buffer.from(stored, "hex");
  const actual = Buffer.from(hashOptinToken(token), "hex");
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

function leadIsFresh(createdAt: Date | string): boolean {
  const created = createdAt instanceof Date ? createdAt.getTime() : new Date(createdAt).getTime();
  return Number.isFinite(created) && Date.now() - created <= MAX_LEAD_AGE_HOURS * 60 * 60 * 1000;
}

export async function leadForOptinRequest(request: Request): Promise<{
  id: string;
  optedIn: boolean;
} | null> {
  const parsed = parseOptinCookie(request);
  if (!parsed) return null;
  const rows = await sql<OptinLead>(
    `select id, fields, insurance_optin_token_hash, created_at
     from leads
     where id = $1`,
    [parsed.id],
  );
  const row = rows[0];
  if (!row?.insurance_optin_token_hash || !hashesMatch(row.insurance_optin_token_hash, parsed.token)) {
    return null;
  }
  if (!leadIsFresh(row.created_at)) return null;
  return { id: row.id, optedIn: wantsInsuranceContact(asFields(row.fields)) };
}

export async function recordInsuranceOptIn(leadId: string, tokenHash: string): Promise<boolean> {
  const rows = await sql<{ id: string }>(
    `update leads
     set fields = coalesce(fields, '{}'::jsonb) || $3::jsonb,
         insurance_optin_at = coalesce(insurance_optin_at, now())
     where id = $1
       and insurance_optin_token_hash = $2
     returning id`,
    [
      leadId,
      tokenHash,
      JSON.stringify({
        insurance_agent_contact: "yes",
        insurance_consent: "yes",
      }),
    ],
  );
  return rows.length > 0;
}
