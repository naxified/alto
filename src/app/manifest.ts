import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Alto",
    short_name: "Alto",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#111113",
  };
}
