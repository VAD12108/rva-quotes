/** GA4 measurement ID from env. Empty or invalid values disable analytics. */
export function gaMeasurementId(): string {
  const value = (process.env.NEXT_PUBLIC_GA_ID ?? "").trim();
  return /^G-[A-Z0-9]+$/i.test(value) ? value : "";
}
