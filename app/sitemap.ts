import type { MetadataRoute } from "next";
import { projectPages } from "@/lib/projects";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/gallery", priority: 0.7 },
    { path: "/contact", priority: 0.8 },
    ...projectPages.map((p) => ({ path: `/work/${p.slug}`, priority: 0.8 })),
  ];
  return pages.map(({ path, priority }) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
