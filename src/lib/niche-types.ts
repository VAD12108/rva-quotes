export type FieldOption = { value: string; label: string };

export type NicheField = {
  name: string;
  label: string;
  type: "select" | "radio" | "checkboxes" | "text" | "tel" | "email" | "zip" | "file" | "date";
  required: boolean;
  /** Extra questions kept off the short first step. */
  detail?: boolean;
  options?: FieldOption[];
  hint?: string;
  maxLength?: number;
};

export type NicheFaq = { q: string; a: string };

export type Niche = {
  slug: string;
  name: string;
  navLabel: string;
  shortLabel: string;
  icon: string;
  category: "home" | "prep";
  tone: "urgent" | "standard";
  eyebrow: string;
  headline: string;
  subhead: string;
  cta: string;
  summary: string;
  points: string[];
  localNote: string;
  fields: NicheField[];
  faq: NicheFaq[];
};
