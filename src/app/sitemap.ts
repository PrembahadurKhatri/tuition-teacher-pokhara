import type { MetadataRoute } from "next";
import { PUBLIC_SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${PUBLIC_SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${PUBLIC_SITE_URL}/apply`, changeFrequency: "monthly", priority: 0.7 },
  ];
}
