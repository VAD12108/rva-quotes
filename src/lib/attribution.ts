const KEY = "rva-lead-source";

export type LeadSource = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  referrer: string;
};

function clean(value: string, max: number): string {
  return value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max);
}

export function readLeadSource(): LeadSource {
  if (typeof window === "undefined") {
    return { utm_source: "", utm_medium: "", utm_campaign: "", referrer: "" };
  }
  const params = new URLSearchParams(window.location.search);
  const current: LeadSource = {
    utm_source: clean(params.get("utm_source") ?? "", 80),
    utm_medium: clean(params.get("utm_medium") ?? "", 80),
    utm_campaign: clean(params.get("utm_campaign") ?? "", 120),
    referrer: clean(document.referrer, 300),
  };
  try {
    const saved = sessionStorage.getItem(KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as LeadSource;
      if (!current.utm_source && !current.utm_medium && !current.utm_campaign) {
        current.utm_source = clean(parsed.utm_source ?? "", 80);
        current.utm_medium = clean(parsed.utm_medium ?? "", 80);
        current.utm_campaign = clean(parsed.utm_campaign ?? "", 120);
      }
      if (!current.referrer) current.referrer = clean(parsed.referrer ?? "", 300);
    }
    sessionStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // Ignore storage failures. The current page values are still submitted.
  }
  return current;
}

export function appendLeadSource(data: FormData): void {
  const source = readLeadSource();
  data.set("utm_source", source.utm_source);
  data.set("utm_medium", source.utm_medium);
  data.set("utm_campaign", source.utm_campaign);
  data.set("referrer", source.referrer);
}

export function sanitizeLeadSource(fields: Record<string, string | string[]>): LeadSource {
  const one = (value: string | string[] | undefined, max: number) =>
    clean(Array.isArray(value) ? (value[0] ?? "") : (value ?? ""), max);
  const referrer = one(fields.referrer, 300);
  let safeReferrer = "";
  if (referrer) {
    try {
      const url = new URL(referrer);
      if (url.protocol === "http:" || url.protocol === "https:") safeReferrer = url.toString().slice(0, 300);
    } catch {
      safeReferrer = "";
    }
  }
  return {
    utm_source: one(fields.utm_source, 80),
    utm_medium: one(fields.utm_medium, 80),
    utm_campaign: one(fields.utm_campaign, 120),
    referrer: safeReferrer,
  };
}
