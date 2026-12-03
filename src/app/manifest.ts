import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Alto Coffee",
    short_name: "Alto Coffee",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#3d2319",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
