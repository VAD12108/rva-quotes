/**
 * Email delivery is not configured in this environment.
 * New leads are stored and shown in /admin. If an email provider is added later,
 * send from here without logging lead contents.
 */
export async function notifyNewLead(leadId: string): Promise<{ sent: boolean; reason: string }> {
  void leadId;
  return { sent: false, reason: "no-email-capability" };
}
