import { getLeadForAlert } from "./leads";
import { getNiche } from "./niches";

const ADMIN_URL = "https://rvaquotes.com/admin";
const DEFAULT_FROM = "alerts@rvaquotes.com";
const RESEND_URL = "https://api.resend.com/emails";

export type LeadAlertKind = "new" | "insurance-optin";

function envValue(name: string): string {
  return (process.env[name] ?? "").trim();
}

function fromAddress(): string {
  const configured = envValue("ALERT_FROM_EMAIL") || DEFAULT_FROM;
  if (configured.includes("<")) return configured;
  return `Richmond Quotes <${configured}>`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function dash(value: string): string {
  return value.trim() || "—";
}

/**
 * Send a new-lead or insurance opt-in alert. Missing env vars skip silently.
 * Failures are logged without lead contents and never thrown to the caller.
 */
export async function notifyNewLead(
  leadId: string,
  kind: LeadAlertKind = "new",
): Promise<{ sent: boolean; reason: string }> {
  try {
    const to = envValue("LEAD_ALERT_EMAIL");
    const apiKey = envValue("RESEND_API_KEY");
    if (!to || !apiKey) {
      return { sent: false, reason: "not-configured" };
    }

    const lead = await getLeadForAlert(leadId);
    if (!lead) {
      console.error("lead alert skipped: lead not found");
      return { sent: false, reason: "missing-lead" };
    }

    const service = getNiche(lead.niche)?.name ?? lead.niche;
    const optIn = lead.insuranceOptIn ? "yes" : "no";
    const subject =
      kind === "insurance-optin"
        ? `Insurance opt-in: ${service}`
        : `New lead: ${service}`;
    const rows: [string, string][] = [
      ["Service", service],
      ["ZIP", lead.zip],
      ["Name", lead.name],
      ["Phone", lead.phone],
      ["Email", lead.email],
      ["Insurance opt-in", optIn],
      ["UTM source", dash(lead.utm_source)],
      ["UTM campaign", dash(lead.utm_campaign)],
    ];
    const text = [
      kind === "insurance-optin"
        ? "A visitor asked an independent insurance agent to contact them."
        : "A new Richmond Quotes lead was saved.",
      "",
      ...rows.map(([label, value]) => `${label}: ${value}`),
      "",
      `Open the dashboard: ${ADMIN_URL}`,
    ].join("\n");
    const html = `<p>${
      kind === "insurance-optin"
        ? "A visitor asked an independent insurance agent to contact them."
        : "A new Richmond Quotes lead was saved."
    }</p><ul>${rows
      .map(([label, value]) => `<li><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</li>`)
      .join("")}</ul><p><a href="${ADMIN_URL}">Open the dashboard</a></p>`;

    if (envValue("LEAD_ALERT_DRY_RUN") === "1") {
      console.info("lead alert: dry-run, would send");
      return { sent: false, reason: "dry-run" };
    }

    const response = await fetch(RESEND_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `${kind}:${lead.id}`,
      },
      body: JSON.stringify({
        from: fromAddress(),
        to: [to],
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error(`lead alert failed: provider status ${response.status}`);
      return { sent: false, reason: "provider-error" };
    }
    return { sent: true, reason: "sent" };
  } catch {
    console.error("lead alert failed");
    return { sent: false, reason: "error" };
  }
}
