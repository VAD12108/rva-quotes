import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { sql } from "./db";

export const ADMIN_COOKIE = "rva_admin_session";
const SESSION_HOURS = 12;
const LOGIN_WINDOW_MINUTES = 15;
const MAX_LOGIN_ATTEMPTS = 8;

export function adminPasswordConfigured(): boolean {
  return (process.env.RVA_ADMIN_PASSWORD?.trim() ?? "").length >= 16;
}

function digest(value: string): Buffer {
  return createHash("sha256").update(value).digest();
}

export function passwordMatches(candidate: string): boolean {
  const expected = process.env.RVA_ADMIN_PASSWORD?.trim() ?? "";
  if (expected.length < 16 || candidate.length === 0 || candidate.length > 200) return false;
  return timingSafeEqual(digest(candidate), digest(expected));
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function readCookie(request: Request, name: string): string {
  const header = request.headers.get("cookie") ?? "";
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return "";
}

export function sessionCookie(token: string, maxAgeSeconds: number): string {
  const secure = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "" ? "; Secure" : "";
  return `${ADMIN_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSeconds}${secure}`;
}

export async function createAdminSession(): Promise<string> {
  const token = randomBytes(32).toString("base64url");
  await sql("delete from admin_sessions where expires_at < now()");
  await sql(
    `insert into admin_sessions (token_hash, expires_at)
     values ($1, now() + ($2 || ' hours')::interval)`,
    [hashToken(token), String(SESSION_HOURS)],
  );
  return token;
}

export async function adminSessionValid(token: string): Promise<boolean> {
  if (!token || token.length > 200) return false;
  const rows = await sql<{ token_hash: string }>(
    "select token_hash from admin_sessions where token_hash = $1 and expires_at > now()",
    [hashToken(token)],
  );
  return rows.length > 0;
}

export async function clearAdminSession(token: string): Promise<void> {
  if (!token) return;
  await sql("delete from admin_sessions where token_hash = $1", [hashToken(token)]);
}

export async function loginBlocked(ipHash: string): Promise<boolean> {
  await sql("delete from admin_login_attempts where created_at < now() - interval '1 day'");
  const rows = await sql<{ n: number }>(
    `select count(*)::int as n from admin_login_attempts
     where ip_hash = $1 and created_at > now() - ($2 || ' minutes')::interval`,
    [ipHash, String(LOGIN_WINDOW_MINUTES)],
  );
  return (rows[0]?.n ?? 0) >= MAX_LOGIN_ATTEMPTS;
}

export async function recordLoginFailure(ipHash: string): Promise<void> {
  await sql("insert into admin_login_attempts (ip_hash) values ($1)", [ipHash]);
}

export function hashIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex");
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}
