import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const PAGES = [""];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({ url: `${SITE_URL}${path}`, changeFrequency: "weekly" as const }));
}
