import type { FieldOption, Niche, NicheField } from "./niche-types";

export type { FieldOption, Niche, NicheFaq, NicheField } from "./niche-types";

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
    shortLabel: "Water and mold",
    icon: "water",
    category: "home",
    tone: "urgent",
    eyebrow: "Water and mold",
    headline: "Past leaks, standing water, or mold?",
    subhead:
      "Tell us what happened. Partner restoration companies can follow up. This site does not send a crew.",
    cta: "Request water or mold help",
    summary:
      "Leaks, backups, storm water, and mold that need a restoration follow-up.",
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
        a: "No. Richmond Quotes collects your request and shares it with partner companies. A partner may call, text, or email you. Arrival times and pricing come from that company, not from this site.",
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
    shortLabel: "Roof",
    icon: "roof",
    category: "home",
    tone: "standard",
    eyebrow: "Roofing",
    headline: "Need a roof repair or replacement?",
    subhead:
      "Describe the roof and the work you need. Partner roofing companies can follow up. This site does not inspect the roof.",
    cta: "Request a roofing quote",
    summary:
      "Repair, replacement, leaks, and inspections for Richmond-area roofs.",
    points: [
      "Tell us the roof type if you know it, or choose not sure.",
      "Say how soon you need the work, from an active leak to research only.",
      "Roof age and visible wear help a partner know what to ask on the first call.",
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
    shortLabel: "Foundation",
    icon: "foundation",
    category: "home",
    tone: "standard",
    eyebrow: "Foundation and crawl space",
    headline: "Cracks, settling, or a damp crawl space?",
    subhead:
      "Describe what you see. Partner companies can follow up on foundation or crawl-space work. This site does not inspect the house.",
    cta: "Request a foundation quote",
    summary:
      "Cracks, settling, and wet or musty crawl spaces in Richmond-area homes.",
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
    slug: "hvac",
    name: "HVAC repair and replacement",
    navLabel: "HVAC",
    shortLabel: "HVAC",
    icon: "hvac",
    category: "home",
    tone: "urgent",
    eyebrow: "HVAC",
    headline: "No heat, no AC, or a system that needs replacing?",
    subhead:
      "Tell us what the heating or cooling system needs. Partner HVAC contractors can follow up on repair, heat pumps, replacement, maintenance, or ductwork. This site does not send a technician.",
    cta: "Request HVAC help",
    summary: "Repair, heat pumps, replacement, tune-ups, and ductwork for Richmond-area homes.",
    points: [
      "Say whether you have no heat, no AC, or another service need.",
      "Note the system type if you know it, including a heat pump.",
      "Mark the request as an emergency if the house has no heat or no cooling.",
    ],
    localNote:
      "Richmond summers and winter cold snaps both drive HVAC calls. Heat pumps are common on houses across the city, Henrico, Chesterfield, and Hanover. If you smell gas, leave the house and call the gas utility or 911 before you submit a form.",
    fields: [
      {
        name: "service_needed",
        label: "What do you need?",
        type: "select",
        required: true,
        options: [
          { value: "no-heat", label: "No heat" },
          { value: "no-ac", label: "No AC" },
          { value: "repair", label: "Repair" },
          { value: "full-replacement", label: "Full system replacement" },
          { value: "heat-pump", label: "Heat pump" },
          { value: "maintenance", label: "Maintenance / tune-up" },
          { value: "ductwork", label: "Ductwork" },
        ],
      },
      {
        name: "system_type",
        label: "System type",
        type: "select",
        required: true,
        options: [
          { value: "heat-pump", label: "Heat pump" },
          { value: "gas-furnace-ac", label: "Gas furnace + AC" },
          { value: "electric", label: "Electric" },
          { value: "boiler", label: "Boiler" },
          { value: "not-sure", label: "Not sure" },
        ],
      },
      {
        name: "system_age",
        label: "System age",
        type: "select",
        required: true,
        options: [
          { value: "under-5", label: "Under 5 years" },
          { value: "5-10", label: "5 to 10 years" },
          { value: "11-15", label: "11 to 15 years" },
          { value: "16-20", label: "16 to 20 years" },
          { value: "over-20", label: "Over 20 years" },
          { value: "not-sure", label: "Not sure" },
        ],
      },
      { name: "emergency", label: "Is this an emergency?", type: "radio", required: true, options: yesNo },
      { name: "property_type", label: "Property type", type: "select", required: true, options: propertyTypes },
      { name: "owner", label: "Are you the owner?", type: "radio", required: true, options: yesNo },
      ...contactFields,
    ],
    faq: [
      {
        q: "Will this page give me a price?",
        a: "No. A partner HVAC contractor sets any price after understanding the system and the work. This form only sends the request.",
      },
      {
        q: "Can I ask about a heat pump?",
        a: "Yes. Choose heat pump as the service, or choose heat pump as the system type if that is what the house has.",
      },
      {
        q: "What if the house has no heat or no AC?",
        a: "Choose no heat or no AC, and say whether it is an emergency. This form is a request for a follow-up, not emergency dispatch. If you smell gas, leave and call the gas utility or 911.",
      },
      {
        q: "Which areas do you cover?",
        a: "Richmond City, Henrico, Chesterfield, and Hanover. A ZIP outside those areas can still be submitted and will be flagged for review.",
      },
    ],
  },
  {
    slug: "gutters",
    name: "Gutter cleaning",
    navLabel: "Gutters",
    shortLabel: "Gutters",
    icon: "gutters",
    category: "home",
    tone: "standard",
    eyebrow: "Gutters",
    headline: "Clogged gutters or debris on the roof edge?",
    subhead:
      "Tell us what the gutters need. Partner companies can follow up on cleaning, guards, repair, or replacement.",
    cta: "Request gutter help",
    summary:
      "Cleaning, guards, repair, and replacement so water can leave the roof and foundation.",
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
    shortLabel: "Cleaning",
    icon: "cleaning",
    category: "home",
    tone: "standard",
    eyebrow: "Home cleaning",
    headline: "Need the house cleaned before a visit or move?",
    subhead:
      "Describe the cleaning you want. Partner companies can follow up. This site does not send a cleaning crew.",
    cta: "Request a cleaning quote",
    summary:
      "Standard, deep, move-out, and post-work cleaning for Richmond-area homes.",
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
  {
    slug: "prep-check",
    name: "Not sure",
    navLabel: "Not sure",
    shortLabel: "Not sure",
    icon: "home",
    category: "prep",
    tone: "standard",
    eyebrow: "Home request",
    headline: "Not sure what the house needs?",
    subhead: "Start with the Home Readiness Check, or send a short request and a partner contractor can follow up.",
    cta: "Send a home request",
    summary: "A short request when the homeowner is not sure which home service to ask about.",
    points: ["Tell us how to reach you.", "A partner contractor may follow up.", "You can add details later."],
    localNote: "Requests are meant for Richmond City, Henrico, Chesterfield, and Hanover.",
    fields: [
      { name: "zip", label: "ZIP code", type: "zip", required: true },
      { name: "name", label: "Name", type: "text", required: true, maxLength: 80 },
      { name: "phone", label: "Phone", type: "tel", required: true },
      { name: "email", label: "Email", type: "email", required: true, maxLength: 120 },
    ],
    faq: [
      {
        q: "What if I am not sure what I need?",
        a: "Send the short request or take the Home Readiness Check. A partner contractor may follow up. This site does not perform the work.",
      },
    ],
  },
];

export function getNiche(slug: string): Niche | undefined {
  return niches.find((niche) => niche.slug === slug);
}

export const homeNiches = niches.filter((niche) => niche.category === "home");
export const featuredNiches = homeNiches.filter((niche) =>
  ["water-damage", "roofing", "foundation", "hvac"].includes(niche.slug),
);
export const moreNiches = homeNiches.filter((niche) => ["gutters", "home-cleaning"].includes(niche.slug));

export const LEAD_STATUSES = ["new", "sold", "contacted", "rejected"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export function isLeadStatus(value: string): value is LeadStatus {
  return (LEAD_STATUSES as readonly string[]).includes(value);
}
