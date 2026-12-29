import { getNiche, type NicheField } from "./niches";
import { isRichmondAreaZip } from "./zips";

export type LeadInput = {
  niche: string;
  fields: Record<string, string | string[]>;
  photo?: { mime: string; bytes: Buffer } | null;
};

export type ValidLead = {
  niche: string;
  name: string;
  phone: string;
  email: string;
  zip: string;
  outOfArea: boolean;
  fields: Record<string, string | string[]>;
  photo: { mime: string; bytes: Buffer } | null;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ZIP_RE = /^\d{5}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isRealDate(value: string): boolean {
  if (!DATE_RE.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

export function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return digits;
  if (digits.length === 11 && digits.startsWith("1")) return digits.slice(1);
  return null;
}

function asString(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

function allowed(field: NicheField, value: string): boolean {
  return Boolean(field.options?.some((option) => option.value === value));
}

export function validateLead(input: LeadInput): { ok: true; lead: ValidLead } | { ok: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  const niche = getNiche(input.niche);
  if (!niche) {
    return { ok: false, errors: { niche: "Choose a service." } };
  }

  const cleaned: Record<string, string | string[]> = {};
  const quickQuote = asString(input.fields.source).trim() === "quick-quote";

  for (const field of niche.fields) {
    if (quickQuote) continue;
    if (field.type === "file") continue;
    const raw = input.fields[field.name];

    if (field.type === "checkboxes") {
      const values = (Array.isArray(raw) ? raw : raw ? [raw] : [])
        .map((value) => value.trim())
        .filter(Boolean);
      const unique = [...new Set(values)];
      if (field.required && unique.length === 0) {
        errors[field.name] = "Choose at least one option.";
      } else if (unique.some((value) => !allowed(field, value))) {
        errors[field.name] = "Choose a listed option.";
      } else if (unique.length > 0) {
        cleaned[field.name] = unique;
      }
      continue;
    }

    const value = asString(raw).trim();
    if (!value) {
      if (field.required) errors[field.name] = "This field is required.";
      continue;
    }
    if (field.maxLength && value.length > field.maxLength) {
      errors[field.name] = "This entry is too long.";
      continue;
    }
    if ((field.type === "select" || field.type === "radio") && !allowed(field, value)) {
      errors[field.name] = "Choose a listed option.";
      continue;
    }
    if (field.type === "date" && !isRealDate(value)) {
      errors[field.name] = "Enter a valid date.";
      continue;
    }
    cleaned[field.name] = value;
  }

  const name = asString(quickQuote ? input.fields.name : cleaned.name).trim();
  if (name.length < 2 || name.length > 80) {
    errors.name = "Enter your name.";
  } else {
    cleaned.name = name;
  }

  const phone = normalizePhone(asString(input.fields.phone));
  if (!phone) errors.phone = "Enter a 10-digit phone number.";
  else cleaned.phone = phone;

  const email = asString(input.fields.email).trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 120) errors.email = "Enter a valid email address.";
  else cleaned.email = email;

  const zip = asString(input.fields.zip).trim();
  if (!ZIP_RE.test(zip)) errors.zip = "Enter a 5-digit ZIP code.";
  else cleaned.zip = zip;

  const consent = asString(input.fields.consent).trim().toLowerCase();
  if (consent !== "yes" && consent !== "on" && consent !== "true") {
    errors.consent = "Please agree to be contacted about this request.";
  }

  if (quickQuote) cleaned.source = "quick-quote";

  const agentContact = asString(input.fields.insurance_agent_contact).trim().toLowerCase();
  cleaned.insurance_agent_contact =
    agentContact === "yes" || agentContact === "on" || agentContact === "true" ? "yes" : "no";

  if (input.photo) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(input.photo.mime)) {
      errors.photo = "Upload a JPG, PNG, or WebP photo.";
    } else if (input.photo.bytes.length > 3 * 1024 * 1024) {
      errors.photo = "Photo must be 3 MB or smaller.";
    }
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    lead: {
      niche: niche.slug,
      name,
      phone: phone as string,
      email,
      zip,
      outOfArea: !isRichmondAreaZip(zip),
      fields: cleaned,
      photo: input.photo ?? null,
    },
  };
}

export function sniffImageMime(bytes: Buffer): string | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return "image/png";
  }
  if (
    bytes.length >= 12 &&
    bytes.toString("ascii", 0, 4) === "RIFF" &&
    bytes.toString("ascii", 8, 12) === "WEBP"
  ) {
    return "image/webp";
  }
  return null;
}
