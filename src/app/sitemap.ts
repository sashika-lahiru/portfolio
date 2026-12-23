import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// One page with sections; the section addresses help search results link straight to a part of it.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 }];
}
