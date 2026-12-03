import type { MetadataRoute } from "next";
import { COFFEES } from "@/data/coffees";
import { SITE_URL } from "@/lib/site";

const PAGES = ["", ...COFFEES.map((c) => `/coffee/${c.id}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({ url: `${SITE_URL}${path}`, changeFrequency: "weekly" as const }));
}
