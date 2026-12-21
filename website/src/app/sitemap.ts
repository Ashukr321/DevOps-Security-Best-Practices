import type { MetadataRoute } from "next";
import { docHref, getAllDocs } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...getAllDocs().map((d) => ({ url: site.url + docHref(d), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
