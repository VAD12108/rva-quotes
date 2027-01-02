type GtagFn = (...args: unknown[]) => void;

function gtagFn(): GtagFn | null {
  if (typeof window === "undefined") return null;
  const gtag = (window as Window & { gtag?: GtagFn }).gtag;
  return typeof gtag === "function" ? gtag : null;
}

/** Record a quote conversion. Sends the service slug only — never name, phone, or email. */
export function trackGenerateLead(service: string): void {
  if (typeof window === "undefined") return;
  const analyticsOn = Boolean(document.querySelector('script[src*="googletagmanager.com/gtag/js"]'));
  const gtag = gtagFn();
  if (!analyticsOn && !gtag) return;
  const safeService = service.replace(/[^a-z0-9-]/gi, "").slice(0, 40);
  if (!safeService) return;
  if (gtag) {
    gtag("event", "generate_lead", { service: safeService });
    return;
  }
  const dataLayer = ((window as Window & { dataLayer?: unknown[] }).dataLayer ??= []);
  dataLayer.push(["event", "generate_lead", { service: safeService }]);
}
