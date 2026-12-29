import type { MetadataRoute } from "next";
import { niches } from "@/lib/niches";
import { canonical } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/readiness",
    "/prep",
    "/privacy",
    "/terms",
    "/credits",
    ...niches.map((niche) => `/${niche.slug}`),
  ];
  return paths.map((path) => ({
    url: canonical(path),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
