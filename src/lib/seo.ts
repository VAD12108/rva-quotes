export const siteUrl = "https://rva-quote-desk.apps.grok.bot";

export const pageSeo: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Home Insurance Quotes and Home Repair Richmond VA",
    description:
      "Licensed local agent for Richmond, VA homeowners. Get a home insurance quote and request roof, water, foundation, gutter, or cleaning help in one place.",
  },
  "/roofing": {
    title: "Roof Replacement Richmond VA",
    description:
      "Request roof repair or roof replacement in Richmond, VA. Share roof age and condition so a partner roofer can follow up before a policy review.",
  },
  "/water-damage": {
    title: "Water Damage Restoration Richmond",
    description:
      "Report water damage, leaks, backups, or mold in Richmond, VA. Partner restoration companies can follow up. This site does not send a crew.",
  },
  "/foundation": {
    title: "Foundation Repair Richmond VA",
    description:
      "Describe foundation cracks, settling, or a damp crawl space in Richmond, VA. Partner companies can follow up on a foundation or crawl-space request.",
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
  "/homeowners": {
    title: "Home Insurance Quote Richmond VA",
    description:
      "Request a homeowners insurance quote in Richmond, VA from a licensed local P&C agent. Multiple carriers. Quotes depend on underwriting.",
  },
  "/auto": {
    title: "Auto Insurance Quote Richmond VA",
    description:
      "Request an auto insurance quote in Richmond, VA. A licensed local agent shops multiple carriers. Coverage depends on underwriting.",
  },
  "/home-auto": {
    title: "Home and Auto Insurance Richmond VA",
    description:
      "Request a home and auto insurance quote in Richmond, VA from a licensed local agent who shops multiple carriers.",
  },
  "/landlord": {
    title: "Landlord Insurance Richmond",
    description:
      "Request landlord or dwelling-fire insurance in Richmond, VA for a rental house. A licensed local agent can quote the coverage.",
  },
  "/condo": {
    title: "Condo Insurance Quote Richmond VA",
    description:
      "Request an HO-6 condo insurance quote in Richmond, VA. Include the unit details a licensed local agent needs to start the quote.",
  },
  "/renters": {
    title: "Renters Insurance Richmond",
    description:
      "Request renters insurance in Richmond, VA for an apartment or rented home. A licensed local agent can quote HO-4 coverage.",
  },
  "/prep-check": {
    title: "Insurance Prep Check Richmond VA",
    description:
      "Not sure which Richmond, VA home fix or insurance quote to request? Send a short prep check and the licensed local agent can follow up.",
  },
  "/readiness": {
    title: "Insurance Readiness Check Richmond VA",
    description:
      "Answer a short Richmond, VA home checklist about the roof, water, crawl space, and gutters. The summary is not an inspection or a quote.",
  },
  "/prep": {
    title: "Insurance Prep Guide Richmond VA",
    description:
      "What insurers often inspect on a Richmond, VA house, plus Virginia renewal-notice basics and a homeowner checklist.",
  },
  "/privacy": {
    title: "Privacy Policy",
    description: "How Richmond Quotes collects, uses, and shares Richmond-area home and insurance requests.",
  },
  "/terms": {
    title: "Terms",
    description: "Terms for Richmond, VA home-service requests and insurance quote requests on Richmond Quotes.",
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
  return path === "/" ? siteUrl : `${siteUrl}${path}`;
}
