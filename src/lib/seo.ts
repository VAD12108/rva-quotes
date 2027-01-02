import type { Metadata } from "next";
import { brand } from "./brand";

const GROK_SITE_URL = "https://rva-quotes.apps.grok.bot";
const DEFAULT_SITE_URL = "https://rvaquotes.com";

function trimUrl(value: string): string {
  return value.trim().replace(/\/$/, "");
}

/** Public site origin. SITE_URL wins. Grok Build keeps its apps.grok.bot address. */
export function getSiteUrl(): string {
  const configured = trimUrl(process.env.SITE_URL ?? "");
  if (configured) return configured;
  if ((process.env.CURSOR_APP_ID ?? "").trim() !== "") return GROK_SITE_URL;
  return DEFAULT_SITE_URL;
}

export const pageSeo: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Home Repair Quotes in Richmond, VA",
    description:
      "Request home repair quotes in Richmond, VA for water damage and mold, roofing, foundation, HVAC, gutters, and home cleaning. Serving Richmond City, Henrico, Chesterfield, and Hanover.",
  },
  "/water-damage": {
    title: "Water Damage Restoration Richmond",
    description:
      "Report water damage, leaks, backups, or mold in Richmond, VA. Partner restoration companies can follow up. This site does not send a crew.",
  },
  "/roofing": {
    title: "Roof Replacement Richmond VA",
    description:
      "Request roof repair or roof replacement in Richmond, VA. Share roof age and condition so a partner roofer can follow up.",
  },
  "/foundation": {
    title: "Foundation Repair Richmond VA",
    description:
      "Describe foundation cracks, settling, or a damp crawl space in Richmond, VA. Partner companies can follow up on a foundation or crawl-space request.",
  },
  "/hvac": {
    title: "HVAC Repair and Replacement Richmond VA",
    description:
      "Request HVAC repair, heat pump service, or system replacement in Richmond, VA. Partner contractors can follow up on no heat, no AC, maintenance, or ductwork.",
  },
  "/gutters": {
    title: "Gutter Cleaning Richmond VA",
    description:
      "Request gutter cleaning, guards, repair, or replacement in Richmond, VA so roof water can drain away from the house.",
  },
  "/home-cleaning": {
    title: "Home Cleaning Richmond VA",
    description:
      "Request standard, deep, move-out, or post-work home cleaning in Richmond, VA before a visit, inspection, or move.",
  },
  "/prep-check": {
    title: "Home Service Request Richmond VA",
    description:
      "Not sure which Richmond, VA home repair to request? Send a short request and a partner contractor can follow up.",
  },
  "/readiness": {
    title: "Home Readiness Check Richmond VA",
    description:
      "Answer a short Richmond, VA home checklist about the roof, water, crawl space, HVAC, and gutters. The summary is not an inspection or a quote.",
  },
  "/prep": {
    title: "Home Condition Guide Richmond VA",
    description:
      "A Richmond, VA homeowner checklist for roof, water, crawl space, HVAC, and gutter condition, plus notes on issues that can matter to insurers.",
  },
  "/privacy": {
    title: "Privacy Policy",
    description: "How Richmond Quotes collects, uses, and shares Richmond-area home repair and maintenance requests.",
  },
  "/terms": {
    title: "Terms",
    description: "Terms for Richmond, VA home repair and maintenance requests on Richmond Quotes.",
  },
  "/credits": {
    title: "Photo Credits",
    description: "Photo sources and licenses for the Richmond, Virginia images used on Richmond Quotes.",
  },
};

export function seoFor(path: string) {
  return pageSeo[path] ?? { title: "Richmond Quotes", description: pageSeo["/"].description };
}

export function canonical(path: string) {
  const siteUrl = getSiteUrl();
  return path === "/" ? siteUrl : `${siteUrl}${path}`;
}

export function shareImageUrl(): string {
  return `${getSiteUrl()}/og.jpg`;
}

/** Open Graph and Twitter tags, including the 1200×630 share image. */
export function shareMetadata(path: string, title: string, description: string): Pick<Metadata, "openGraph" | "twitter"> {
  const image = shareImageUrl();
  return {
    openGraph: {
      title,
      description,
      url: canonical(path),
      siteName: brand.name,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, type: "image/jpeg", alt: brand.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image, alt: brand.name }],
    },
  };
}
