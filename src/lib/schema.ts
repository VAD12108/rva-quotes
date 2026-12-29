import { brand } from "./brand";
import { getSiteUrl } from "./seo";

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: brand.name,
    description:
      "Home repair quotes for Richmond, Virginia homeowners. Richmond Quotes may help sort out the need and connect a visitor with a local pro for water damage, roofing, foundation, HVAC, gutters, and cleaning.",
    url: getSiteUrl(),
    areaServed: [
      { "@type": "City", name: "Richmond", containedInPlace: { "@type": "State", name: "Virginia" } },
      { "@type": "AdministrativeArea", name: "Henrico County, Virginia" },
      { "@type": "AdministrativeArea", name: "Chesterfield County, Virginia" },
      { "@type": "AdministrativeArea", name: "Hanover County, Virginia" },
    ],
    knowsAbout: [
      "Water damage restoration",
      "Mold remediation",
      "Roof repair and replacement",
      "Foundation and crawl space repair",
      "HVAC repair and replacement",
      "Gutter cleaning",
      "Home cleaning",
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
