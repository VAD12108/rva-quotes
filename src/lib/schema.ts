import { brand } from "./brand";
import { siteUrl } from "./seo";

export function agencyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["InsuranceAgency", "LocalBusiness"],
    name: brand.name,
    description:
      "Licensed local property and casualty agent for Richmond, Virginia homeowners. Home fixes and insurance quotes in one place.",
    url: siteUrl,
    areaServed: [
      { "@type": "City", name: "Richmond", containedInPlace: { "@type": "State", name: "Virginia" } },
      { "@type": "AdministrativeArea", name: "Henrico County, Virginia" },
      { "@type": "AdministrativeArea", name: "Chesterfield County, Virginia" },
      { "@type": "AdministrativeArea", name: "Hanover County, Virginia" },
    ],
    knowsAbout: [
      "Homeowners insurance",
      "Auto insurance",
      "Renters insurance",
      "Landlord insurance",
      "Condo insurance",
    ],
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
