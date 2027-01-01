import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = SITE.url;
  const pages = [
    { path: "", changeFrequency: "weekly", priority: 1 },
    { path: "/works", changeFrequency: "weekly", priority: 0.9 },
    { path: "/design", changeFrequency: "weekly", priority: 0.9 },
    { path: "/guest", changeFrequency: "weekly", priority: 0.8 },
    { path: "/booking", changeFrequency: "monthly", priority: 0.7 },
  ] as const;
  return pages.flatMap(({ path, changeFrequency, priority }) => {
    const languages = { en: `${base}${path || "/"}`, tr: `${base}/tr${path}` };
    return [languages.en, languages.tr].map((url) => ({
      url,
      lastModified: now,
      changeFrequency,
      priority,
      alternates: { languages },
    }));
  });
}
