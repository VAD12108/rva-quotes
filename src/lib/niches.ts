export type FieldOption = { value: string; label: string };

export type NicheField = {
  name: string;
  label: string;
  type: "select" | "radio" | "checkboxes" | "text" | "tel" | "email" | "zip" | "file" | "date";
  required: boolean;
  options?: FieldOption[];
  hint?: string;
  maxLength?: number;
};

export type NicheFaq = { q: string; a: string };

export type Niche = {
  slug: string;
  name: string;
  navLabel: string;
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

const propertyTypes: FieldOption[] = [
  { value: "single-family", label: "Single-family" },
  { value: "townhouse", label: "Townhouse" },
  { value: "condo", label: "Condo" },
  { value: "rental", label: "Rental" },
  { value: "commercial", label: "Commercial" },
];

const yesNo: FieldOption[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

const budget: FieldOption[] = [
  { value: "under-2500", label: "Under $2,500" },
  { value: "2500-7500", label: "$2,500 to $7,500" },
  { value: "7500-15000", label: "$7,500 to $15,000" },
  { value: "15000-30000", label: "$15,000 to $30,000" },
  { value: "over-30000", label: "Over $30,000" },
  { value: "not-sure", label: "Not sure yet" },
];

const contactFields: NicheField[] = [
  { name: "zip", label: "ZIP code", type: "zip", required: true, hint: "Five-digit ZIP for the property." },
  { name: "name", label: "Name", type: "text", required: true, maxLength: 80 },
  { name: "phone", label: "Phone", type: "tel", required: true, hint: "A 10-digit U.S. number." },
  { name: "email", label: "Email", type: "email", required: true, maxLength: 120 },
];

export const niches: Niche[] = [
  {
    slug: "water-damage",
    name: "Water damage and mold",
    navLabel: "Water and mold",
    tone: "urgent",
    eyebrow: "Urgent request",
    headline: "Water in the house, or mold after a leak?",
    subhead:
      "Tell us what happened at your Richmond-area property. Partner companies that handle water damage and mold can follow up. This site does not send a crew.",
    cta: "Request water or mold help",
    summary:
      "For leaks, flooding, sewage backups, storm water, mold, and fire or smoke damage in Richmond City, Henrico, Chesterfield, and Hanover.",
    points: [
      "Say whether water is still standing and which rooms are affected.",
      "Note if the problem is an emergency so a partner can judge how soon to call.",
      "Optional photos help a company understand the damage before they reach you.",
    ],
    localNote:
      "Heavy rain and storms around Richmond can push water into basements, crawl spaces, and first floors in neighborhoods from Church Hill and the Fan to Bon Air, Lakeside, and Mechanicsville. If water is near outlets or the electrical panel, stay clear of it.",
    fields: [
      {
        name: "problem_type",
        label: "What happened?",
        type: "select",
        required: true,
        options: [
          { value: "water-leak-or-flood", label: "Water leak or flood" },
          { value: "sewage-backup", label: "Sewage backup" },
          { value: "storm-damage", label: "Storm damage" },
          { value: "mold", label: "Mold" },
          { value: "fire-or-smoke", label: "Fire or smoke" },
        ],
      },
      {
        name: "when_happened",
        label: "When did it happen?",
        type: "select",
        required: true,
        options: [
          { value: "today", label: "Today" },
          { value: "yesterday", label: "Yesterday" },
          { value: "this-week", label: "This week" },
          { value: "earlier", label: "Earlier than this week" },
        ],
      },
      { name: "emergency", label: "Is this an emergency?", type: "radio", required: true, options: yesNo },
      { name: "standing_water", label: "Is there standing water?", type: "radio", required: true, options: yesNo },
      {
        name: "affected_areas",
        label: "Which areas are affected?",
        type: "checkboxes",
        required: true,
        options: [
          { value: "basement", label: "Basement" },
          { value: "crawl-space", label: "Crawl space" },
          { value: "kitchen", label: "Kitchen" },
          { value: "bathroom", label: "Bathroom" },
          { value: "attic", label: "Attic" },
          { value: "whole-home", label: "Whole home" },
        ],
      },
      { name: "property_type", label: "Property type", type: "select", required: true, options: propertyTypes },
      {
        name: "occupancy",
        label: "Are you the owner or a renter?",
        type: "radio",
        required: true,
        options: [
          { value: "owner", label: "Owner" },
          { value: "renter", label: "Renter" },
        ],
      },
      {
        name: "insurance_claim",
        label: "Insurance claim",
        type: "select",
        required: true,
        options: [
          { value: "filed", label: "A claim is already filed" },
          { value: "planned", label: "I plan to file a claim" },
          { value: "no", label: "No claim filed or planned" },
          { value: "unsure", label: "Not sure" },
        ],
      },
      ...contactFields,
      {
        name: "street_address",
        label: "Street address",
        type: "text",
        required: false,
        maxLength: 120,
        hint: "Optional. Helps a partner confirm the property.",
      },
      {
        name: "best_time",
        label: "Best time to call",
        type: "select",
        required: true,
        options: [
          { value: "morning", label: "Morning" },
          { value: "afternoon", label: "Afternoon" },
          { value: "evening", label: "Evening" },
          { value: "anytime", label: "Anytime" },
        ],
      },
      {
        name: "photo",
        label: "Photo of the damage",
        type: "file",
        required: false,
        hint: "Optional. JPG, PNG, or WebP, up to 3 MB.",
      },
    ],
    faq: [
      {
        q: "Does this site send a restoration crew?",
        a: "No. RVA Quote Desk collects your request and shares it with partner companies. A partner may call, text, or email you. Arrival times and pricing come from that company, not from this site.",
      },
      {
        q: "What should I do while I wait for a call?",
        a: "If it is safe, stop the water at the source and keep people away from wet electrical equipment. Do not enter a flooded room if you are unsure it is safe. This page is not emergency dispatch.",
      },
      {
        q: "Can I submit if I rent?",
        a: "Yes. Say that you are a renter. A partner may still need the owner or property manager before work begins.",
      },
      {
        q: "Which areas do you cover?",
        a: "Requests are meant for Richmond City, Henrico County, Chesterfield County, and Hanover County. You can still submit another ZIP; we flag it so the request can be reviewed.",
      },
    ],
  },
  {
    slug: "roofing",
    name: "Roofing",
    navLabel: "Roofing",
    tone: "standard",
    eyebrow: "Roofing request",
    headline: "Leak, storm damage, or a roof that is due?",
    subhead:
      "Describe the roof and the work you need. Partner roofing companies serving the Richmond area can follow up with you.",
    cta: "Request a roofing quote",
    summary:
      "Repair, replacement, leaks, storm or wind damage, inspections, and gutters for homes and other properties around Richmond.",
    points: [
      "Tell us the roof type if you know it, or choose not sure.",
      "Say how soon you need the work, from an active leak to research only.",
      "Insurance details help a partner know what to ask on the first call.",
    ],
    localNote:
      "Older roofs in the Fan, Museum District, and Church Hill, and newer roofs in Short Pump, Midlothian, and Glen Allen, fail in different ways. Wind, missing shingles, and ice or debris after a storm are common reasons people ask for an inspection.",
    fields: [
      {
        name: "service_needed",
        label: "What do you need?",
        type: "select",
        required: true,
        options: [
          { value: "repair", label: "Repair" },
          { value: "full-replacement", label: "Full replacement" },
          { value: "leak", label: "Leak" },
          { value: "storm-or-wind", label: "Storm or wind damage" },
          { value: "inspection", label: "Inspection" },
          { value: "gutters", label: "Gutters" },
        ],
      },
      {
        name: "roof_type",
        label: "Roof type",
        type: "select",
        required: true,
        options: [
          { value: "asphalt", label: "Asphalt" },
          { value: "metal", label: "Metal" },
          { value: "slate", label: "Slate" },
          { value: "flat", label: "Flat" },
          { value: "not-sure", label: "Not sure" },
        ],
      },
      {
        name: "roof_age",
        label: "Roof age",
        type: "select",
        required: true,
        options: [
          { value: "under-5", label: "Under 5 years" },
          { value: "5-10", label: "5 to 10 years" },
          { value: "11-20", label: "11 to 20 years" },
          { value: "over-20", label: "Over 20 years" },
          { value: "not-sure", label: "Not sure" },
        ],
      },
      {
        name: "urgency",
        label: "How soon?",
        type: "select",
        required: true,
        options: [
          { value: "emergency", label: "Emergency" },
          { value: "within-2-weeks", label: "Within 2 weeks" },
          { value: "1-3-months", label: "1 to 3 months" },
          { value: "researching", label: "Just researching" },
        ],
      },
      { name: "property_type", label: "Property type", type: "select", required: true, options: propertyTypes },
      {
        name: "decision_maker",
        label: "Are you the owner or an authorized decision-maker?",
        type: "radio",
        required: true,
        options: yesNo,
      },
      { name: "insurance_claim", label: "Is an insurance claim involved?", type: "radio", required: true, options: yesNo },
      {
        name: "budget",
        label: "Budget range",
        type: "select",
        required: false,
        options: budget,
        hint: "Optional.",
      },
      ...contactFields,
    ],
    faq: [
      {
        q: "Will I get a price on this page?",
        a: "No. This form sends your request to partner roofing companies. Any estimate comes from the company that contacts you, after they understand the roof.",
      },
      {
        q: "What if I am only comparing options?",
        a: "Choose “Just researching.” Partners can still follow up, and you can decide whether to continue.",
      },
      {
        q: "Do I need to be the owner?",
        a: "The form asks whether you are the owner or an authorized decision-maker. A partner may decline a request if the person who can approve the work is not involved.",
      },
      {
        q: "Which areas do you cover?",
        a: "Richmond City, Henrico, Chesterfield, and Hanover. A ZIP outside those areas can still be submitted and will be flagged for review.",
      },
    ],
  },
  {
    slug: "foundation",
    name: "Foundation and crawl space",
    navLabel: "Foundation",
    tone: "standard",
    eyebrow: "Foundation and crawl space",
    headline: "Cracks, settling, or a wet crawl space?",
    subhead:
      "Describe what you are seeing under or around the house. Partner companies that inspect foundations and crawl spaces in the Richmond area can follow up.",
    cta: "Request a foundation quote",
    summary:
      "Foundation cracks, settling, sticking doors, bowing walls, and wet, musty, or moldy crawl spaces.",
    points: [
      "Note the foundation type if you know it: crawl space, basement, or slab.",
      "Mention standing water or mold so a partner knows moisture may be involved.",
      "Say whether anyone has already inspected or repaired the problem.",
    ],
    localNote:
      "Many Richmond-area houses sit on crawl spaces, including older homes in the city and ranches in Henrico and Chesterfield. Clay soil and humid summers can leave a crawl space damp, and that moisture is often tied to musty smells, mold, and floors that no longer feel level.",
    fields: [
      {
        name: "issue",
        label: "What are you seeing?",
        type: "checkboxes",
        required: true,
        options: [
          { value: "foundation-cracks", label: "Foundation cracks" },
          { value: "settling-or-uneven-floors", label: "Settling or uneven floors" },
          { value: "sticking-doors", label: "Sticking doors" },
          { value: "bowing-walls", label: "Bowing walls" },
          { value: "wet-or-musty-crawl-space", label: "Wet or musty crawl space" },
          { value: "mold", label: "Mold" },
          { value: "standing-water", label: "Standing water" },
        ],
      },
      {
        name: "foundation_type",
        label: "Foundation type",
        type: "select",
        required: true,
        options: [
          { value: "crawl-space", label: "Crawl space" },
          { value: "basement", label: "Basement" },
          { value: "slab", label: "Slab" },
          { value: "not-sure", label: "Not sure" },
        ],
      },
      {
        name: "home_age",
        label: "Home age",
        type: "select",
        required: true,
        options: [
          { value: "under-10", label: "Under 10 years" },
          { value: "10-25", label: "10 to 25 years" },
          { value: "26-50", label: "26 to 50 years" },
          { value: "over-50", label: "Over 50 years" },
          { value: "not-sure", label: "Not sure" },
        ],
      },
      {
        name: "urgency",
        label: "Timeline",
        type: "select",
        required: true,
        options: [
          { value: "emergency", label: "Emergency" },
          { value: "within-2-weeks", label: "Within 2 weeks" },
          { value: "1-3-months", label: "1 to 3 months" },
          { value: "researching", label: "Just researching" },
        ],
      },
      {
        name: "prior_work",
        label: "Has anyone already inspected or repaired this?",
        type: "radio",
        required: true,
        options: yesNo,
      },
      { name: "owner", label: "Are you the owner?", type: "radio", required: true, options: yesNo },
      { name: "property_type", label: "Property type", type: "select", required: true, options: propertyTypes },
      {
        name: "budget",
        label: "Budget range",
        type: "select",
        required: false,
        options: budget,
        hint: "Optional.",
      },
      ...contactFields,
    ],
    faq: [
      {
        q: "Is a crack always a structural emergency?",
        a: "Not always. Hairline cracks and a sudden change in doors, floors, or walls are different situations. A partner company can say what an inspection would involve. This site does not diagnose the house.",
      },
      {
        q: "Why ask about the crawl space?",
        a: "Wet or musty crawl spaces are common in this area and often show up with mold, standing water, or uneven floors. The details help a partner prepare for the first conversation.",
      },
      {
        q: "What if I am not the owner?",
        a: "You can still describe the problem. Say that you are not the owner. Repair decisions usually need the owner.",
      },
      {
        q: "Which areas do you cover?",
        a: "Richmond City, Henrico County, Chesterfield County, and Hanover County, including places such as the Fan, Short Pump, Midlothian, Mechanicsville, and Ashland.",
      },
    ],
  },
  {
    slug: "gutters",
    name: "Gutter cleaning",
    navLabel: "Gutters",
    tone: "standard",
    eyebrow: "Gutter request",
    headline: "Clogged gutters, or time to add guards?",
    subhead:
      "Tell us what the gutters need. Partner companies that clean, repair, and replace gutters around Richmond can follow up.",
    cta: "Request gutter help",
    summary:
      "Gutter cleaning, guard installation, repair, and replacement for homes in Richmond City, Henrico, Chesterfield, and Hanover.",
    points: [
      "Say whether you need cleaning, guards, a repair, or a replacement.",
      "Stories and the last cleaning help a partner judge the visit.",
      "Linear feet or home size is optional if you do not know it.",
    ],
    localNote:
      "Leaf drop around older neighborhoods such as the Fan, Museum District, and Lakeside, and pine needles in parts of Chesterfield and Hanover, fill gutters quickly. Overflow can soak fascia, foundations, and crawl spaces after a hard rain.",
    fields: [
      {
        name: "service_needed",
        label: "What do you need?",
        type: "select",
        required: true,
        options: [
          { value: "cleaning", label: "Cleaning" },
          { value: "guard-installation", label: "Guard installation" },
          { value: "repair", label: "Repair" },
          { value: "replacement", label: "Replacement" },
        ],
      },
      {
        name: "stories",
        label: "Stories in the home",
        type: "select",
        required: true,
        options: [
          { value: "1", label: "1" },
          { value: "2", label: "2" },
          { value: "3-plus", label: "3+" },
        ],
      },
      {
        name: "size",
        label: "Approximate linear feet or home size",
        type: "text",
        required: false,
        maxLength: 80,
        hint: "Optional. For example, 150 linear feet or 1,800 sq ft.",
      },
      {
        name: "last_cleaned",
        label: "When were the gutters last cleaned?",
        type: "select",
        required: true,
        options: [
          { value: "within-6-months", label: "Within 6 months" },
          { value: "6-12-months", label: "6 to 12 months ago" },
          { value: "1-2-years", label: "1 to 2 years ago" },
          { value: "over-2-years", label: "More than 2 years ago" },
          { value: "never-or-unsure", label: "Never, or not sure" },
        ],
      },
      {
        name: "schedule",
        label: "One-time or recurring?",
        type: "radio",
        required: true,
        options: [
          { value: "one-time", label: "One-time" },
          { value: "recurring", label: "Recurring" },
        ],
      },
      {
        name: "urgency",
        label: "How soon?",
        type: "select",
        required: true,
        options: [
          { value: "emergency", label: "Emergency" },
          { value: "within-2-weeks", label: "Within 2 weeks" },
          { value: "1-3-months", label: "1 to 3 months" },
          { value: "researching", label: "Just researching" },
        ],
      },
      { name: "property_type", label: "Property type", type: "select", required: true, options: propertyTypes },
      { name: "owner", label: "Are you the owner?", type: "radio", required: true, options: yesNo },
      ...contactFields,
    ],
    faq: [
      {
        q: "Do I need to know the linear feet?",
        a: "No. That field is optional. A partner can measure during a visit or ask follow-up questions.",
      },
      {
        q: "Can I ask for guards and cleaning together?",
        a: "Choose the service that matters most on this form. You can mention the other need when a partner contacts you.",
      },
      {
        q: "What if I am not the owner?",
        a: "Say so on the form. A partner may need the owner’s approval before scheduling work.",
      },
      {
        q: "Which areas do you cover?",
        a: "Richmond City, Henrico, Chesterfield, and Hanover. A ZIP outside those areas can still be submitted and will be flagged for review.",
      },
    ],
  },
  {
    slug: "home-cleaning",
    name: "Home cleaning",
    navLabel: "Cleaning",
    tone: "standard",
    eyebrow: "Home cleaning request",
    headline: "Need a standard clean, a deep clean, or a move-out?",
    subhead:
      "Describe the home and the kind of cleaning you want. Partner cleaning companies in the Richmond area can follow up.",
    cta: "Request a cleaning quote",
    summary:
      "Standard, deep, move-in or move-out, post-construction, and recurring home cleaning.",
    points: [
      "Choose the service type and how often you want it.",
      "Bedrooms, bathrooms, and pets help a partner size the visit.",
      "Square footage is optional if you do not know it.",
    ],
    localNote:
      "Move-out cleans are common around semester changes near VCU and the University of Richmond, and post-construction cleans follow renovations in older city houses and newer homes in Short Pump, Midlothian, and Mechanicsville.",
    fields: [
      {
        name: "service_type",
        label: "Service type",
        type: "select",
        required: true,
        options: [
          { value: "standard", label: "Standard" },
          { value: "deep-clean", label: "Deep clean" },
          { value: "move-in-move-out", label: "Move-in / move-out" },
          { value: "post-construction", label: "Post-construction" },
          { value: "recurring", label: "Recurring" },
        ],
      },
      {
        name: "frequency",
        label: "Frequency",
        type: "select",
        required: true,
        options: [
          { value: "one-time", label: "One-time" },
          { value: "weekly", label: "Weekly" },
          { value: "biweekly", label: "Biweekly" },
          { value: "monthly", label: "Monthly" },
        ],
      },
      {
        name: "bedrooms",
        label: "Bedrooms",
        type: "select",
        required: true,
        options: [
          { value: "studio", label: "Studio" },
          { value: "1", label: "1" },
          { value: "2", label: "2" },
          { value: "3", label: "3" },
          { value: "4", label: "4" },
          { value: "5-plus", label: "5+" },
        ],
      },
      {
        name: "bathrooms",
        label: "Bathrooms",
        type: "select",
        required: true,
        options: [
          { value: "1", label: "1" },
          { value: "1.5", label: "1.5" },
          { value: "2", label: "2" },
          { value: "2.5", label: "2.5" },
          { value: "3", label: "3" },
          { value: "3.5-plus", label: "3.5+" },
        ],
      },
      {
        name: "square_feet",
        label: "Approximate square feet",
        type: "text",
        required: false,
        maxLength: 20,
        hint: "Optional.",
      },
      { name: "pets", label: "Are there pets in the home?", type: "radio", required: true, options: yesNo },
      {
        name: "preferred_start",
        label: "Preferred start date",
        type: "date",
        required: true,
      },
      { name: "property_type", label: "Property type", type: "select", required: true, options: propertyTypes },
      ...contactFields,
    ],
    faq: [
      {
        q: "Will this page give me a price?",
        a: "No. A partner company sets the price after it understands the home and the service. This form only sends the request.",
      },
      {
        q: "What if I want a one-time deep clean?",
        a: "Choose deep clean as the service type and one-time as the frequency.",
      },
      {
        q: "Do I have to list square footage?",
        a: "No. Bedrooms and bathrooms are required. Square footage is optional.",
      },
      {
        q: "Which areas do you cover?",
        a: "Richmond City, Henrico, Chesterfield, and Hanover, including the Fan, Scott’s Addition, Short Pump, Midlothian, and Ashland.",
      },
    ],
  },
];

export function getNiche(slug: string): Niche | undefined {
  return niches.find((niche) => niche.slug === slug);
}

export const LEAD_STATUSES = ["new", "sold", "contacted", "rejected"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export function isLeadStatus(value: string): value is LeadStatus {
  return (LEAD_STATUSES as readonly string[]).includes(value);
}
