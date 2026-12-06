import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Lowveld",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fbfbf7",
    theme_color: "#134630",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
