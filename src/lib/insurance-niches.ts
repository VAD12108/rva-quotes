import type { FieldOption, Niche, NicheField } from "./niche-types";

const yesNo: FieldOption[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

const bestTime: NicheField = {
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
};

const contact: NicheField[] = [
  {
    name: "property_address",
    label: "Property or garaging address",
    type: "text",
    required: true,
    maxLength: 120,
  },
  { name: "zip", label: "ZIP code", type: "zip", required: true, hint: "Five-digit ZIP." },
  { name: "name", label: "Name", type: "text", required: true, maxLength: 80 },
  { name: "phone", label: "Phone", type: "tel", required: true, hint: "A 10-digit U.S. number." },
  { name: "email", label: "Email", type: "email", required: true, maxLength: 120 },
  bestTime,
];

const insuranceHistory: NicheField[] = [
  {
    name: "currently_insured",
    label: "Are you currently insured?",
    type: "radio",
    required: true,
    options: yesNo,
  },
  {
    name: "current_insurer",
    label: "Current insurer",
    type: "text",
    required: true,
    maxLength: 80,
    hint: "Enter None if you are not currently insured.",
  },
  {
    name: "renewal_date",
    label: "Renewal or expiration date",
    type: "date",
    required: true,
    hint: "If you are not insured, enter the date you want coverage to start.",
  },
  {
    name: "claims_5_years",
    label: "Claims in the last 5 years",
    type: "select",
    required: true,
    options: [
      { value: "none", label: "None" },
      { value: "1", label: "1" },
      { value: "2", label: "2" },
      { value: "3-plus", label: "3 or more" },
    ],
  },
];

const propertyDetails: NicheField[] = [
  { name: "year_built", label: "Year built", type: "text", required: true, maxLength: 4, hint: "Four-digit year." },
  {
    name: "roof_age",
    label: "Roof age",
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
  { name: "square_feet", label: "Square feet", type: "text", required: true, maxLength: 8 },
  {
    name: "dwelling_type",
    label: "Dwelling type",
    type: "select",
    required: true,
    options: [
      { value: "single-family", label: "Single-family" },
      { value: "townhouse", label: "Townhouse" },
      { value: "condo", label: "Condo" },
      { value: "duplex", label: "Duplex or multi-family" },
      { value: "other", label: "Other" },
    ],
  },
];

const autoDetails: NicheField[] = [
  {
    name: "vehicle_count",
    label: "Number of vehicles",
    type: "select",
    required: true,
    options: [
      { value: "1", label: "1" },
      { value: "2", label: "2" },
      { value: "3", label: "3" },
      { value: "4-plus", label: "4 or more" },
    ],
  },
  {
    name: "vehicle",
    label: "Year, make, and model",
    type: "text",
    required: true,
    maxLength: 80,
    hint: "For more than one vehicle, list the primary vehicle and note the others.",
  },
  {
    name: "driver_count",
    label: "Number of drivers",
    type: "select",
    required: true,
    options: [
      { value: "1", label: "1" },
      { value: "2", label: "2" },
      { value: "3", label: "3" },
      { value: "4-plus", label: "4 or more" },
    ],
  },
  {
    name: "incidents",
    label: "Any accidents or violations in the last 5 years?",
    type: "radio",
    required: true,
    options: yesNo,
  },
];

function coverageField(value: string, label: string): NicheField {
  return {
    name: "coverage_type",
    label: "Coverage type",
    type: "select",
    required: true,
    options: [{ value, label }],
  };
}

const sharedFaq = [
  {
    q: "Will this site give me a price?",
    a: "No. RVA Cover Prep does not quote insurance or give insurance advice. A partner agent or company may contact you about the request.",
  },
  {
    q: "Does sending this guarantee coverage?",
    a: "No. An insurer decides whether to offer, renew, or price a policy. This site cannot guarantee acceptance or renewal.",
  },
];

export const insuranceNiches: Niche[] = [
  {
    slug: "homeowners",
    name: "Homeowners insurance",
    navLabel: "Homeowners",
    shortLabel: "Homeowners",
    icon: "home",
    category: "insurance",
    tone: "standard",
    eyebrow: "Coverage request",
    headline: "Request a homeowners insurance follow-up",
    subhead:
      "Share the property and policy details a partner agent would ask for. This site does not quote the policy.",
    cta: "Request homeowners follow-up",
    summary: "HO-3 style homeowners coverage requests for Richmond-area houses.",
    points: [
      "Include the current insurer and renewal date if you have a policy.",
      "Roof age, year built, and square feet help a partner start the conversation.",
      "A partner decides what they can offer. This form is only a request.",
    ],
    localNote:
      "Requests are meant for homes in Richmond City, Henrico, Chesterfield, and Hanover. Another ZIP can still be submitted and will be flagged.",
    fields: [coverageField("homeowners", "Homeowners"), ...insuranceHistory, ...propertyDetails, ...contact],
    faq: sharedFaq,
  },
  {
    slug: "auto",
    name: "Auto insurance",
    navLabel: "Auto",
    shortLabel: "Auto",
    icon: "auto",
    category: "insurance",
    tone: "standard",
    eyebrow: "Coverage request",
    headline: "Request an auto insurance follow-up",
    subhead: "Share the vehicles, drivers, and current policy details. This site does not quote auto insurance.",
    cta: "Request auto follow-up",
    summary: "Auto coverage requests for Richmond-area drivers.",
    points: [
      "List the number of vehicles and the primary year, make, and model.",
      "Say whether any driver has had an accident or violation in the last 5 years.",
      "A partner agent may contact you. This site does not set a premium.",
    ],
    localNote: "Use the ZIP where the vehicle is usually kept.",
    fields: [coverageField("auto", "Auto"), ...insuranceHistory, ...autoDetails, ...contact],
    faq: sharedFaq,
  },
  {
    slug: "home-auto",
    name: "Home and auto bundle",
    navLabel: "Home + auto",
    shortLabel: "Home + auto",
    icon: "bundle",
    category: "insurance",
    tone: "standard",
    eyebrow: "Coverage request",
    headline: "Request a home and auto follow-up",
    subhead: "One request for both the house and the vehicles. This site does not quote either policy.",
    cta: "Request a bundle follow-up",
    summary: "Combined homeowners and auto requests.",
    points: [
      "Include both the property details and the vehicle details.",
      "Note current insurers and renewal dates.",
      "A partner may discuss a bundle. This site does not promise a discount.",
    ],
    localNote: "Requests are meant for Richmond City, Henrico, Chesterfield, and Hanover.",
    fields: [
      coverageField("home-auto", "Home and auto"),
      ...insuranceHistory,
      ...propertyDetails,
      ...autoDetails,
      ...contact,
    ],
    faq: sharedFaq,
  },
  {
    slug: "landlord",
    name: "Landlord and dwelling fire",
    navLabel: "Landlord",
    shortLabel: "Landlord",
    icon: "landlord",
    category: "insurance",
    tone: "standard",
    eyebrow: "Coverage request",
    headline: "Request a landlord or dwelling-fire follow-up",
    subhead: "For a rental house or dwelling fire policy. This site does not quote the coverage.",
    cta: "Request landlord follow-up",
    summary: "Landlord and dwelling fire requests for Richmond-area rentals.",
    points: [
      "Include year built, roof age, square feet, and dwelling type.",
      "Say whether the property is currently insured and when it renews.",
      "A partner decides whether they can offer a dwelling policy.",
    ],
    localNote: "Use the address of the rental property, not only a mailing address.",
    fields: [coverageField("landlord", "Landlord / dwelling fire"), ...insuranceHistory, ...propertyDetails, ...contact],
    faq: sharedFaq,
  },
  {
    slug: "condo",
    name: "Condo insurance",
    navLabel: "Condo",
    shortLabel: "Condo",
    icon: "condo",
    category: "insurance",
    tone: "standard",
    eyebrow: "Coverage request",
    headline: "Request a condo insurance follow-up",
    subhead: "HO-6 requests for a condominium unit. This site does not quote the policy.",
    cta: "Request condo follow-up",
    summary: "HO-6 condo coverage requests.",
    points: [
      "Include the unit address, year built, and square feet.",
      "Roof age can be the building roof, or not sure if the association maintains it.",
      "A partner agent may contact you about HO-6 coverage.",
    ],
    localNote: "The association master policy is separate from a unit owner’s HO-6 policy.",
    fields: [coverageField("condo", "Condo HO-6"), ...insuranceHistory, ...propertyDetails, ...contact],
    faq: sharedFaq,
  },
  {
    slug: "renters",
    name: "Renters insurance",
    navLabel: "Renters",
    shortLabel: "Renters",
    icon: "renters",
    category: "insurance",
    tone: "standard",
    eyebrow: "Coverage request",
    headline: "Request a renters insurance follow-up",
    subhead: "HO-4 requests for a rented home or apartment. This site does not quote the policy.",
    cta: "Request renters follow-up",
    summary: "HO-4 renters coverage requests.",
    points: [
      "Include the rental address and ZIP.",
      "Say whether you are currently insured and if you have had claims.",
      "A partner may contact you. This site does not bind coverage.",
    ],
    localNote: "Renters coverage is for belongings and liability. The building itself is usually the landlord’s policy.",
    fields: [
      coverageField("renters", "Renters HO-4"),
      ...insuranceHistory,
      { name: "year_built", label: "Year built", type: "text", required: false, maxLength: 4, hint: "Optional." },
      {
        name: "dwelling_type",
        label: "Dwelling type",
        type: "select",
        required: true,
        options: [
          { value: "apartment", label: "Apartment" },
          { value: "single-family", label: "Single-family" },
          { value: "townhouse", label: "Townhouse" },
          { value: "condo", label: "Condo" },
          { value: "other", label: "Other" },
        ],
      },
      ...contact,
    ],
    faq: sharedFaq,
  },
];
