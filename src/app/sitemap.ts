import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { LANGS } from "@/site/language";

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
    const languages = Object.fromEntries(
      LANGS.map((l) => [l, l === "en" ? `${base}${path || "/"}` : `${base}/${l}${path}`]),
    );
    return Object.values(languages).map((url) => ({
      url,
      lastModified: now,
      changeFrequency,
      priority,
      alternates: { languages },
    }));
  });
}
