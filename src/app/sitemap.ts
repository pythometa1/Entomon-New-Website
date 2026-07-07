import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { SERVICES, LOCALITIES } from "@/data/loader";
import { listBlogPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = SITE.url.replace(/\/$/, "");

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/pune`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/residential`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/commercial`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  const servicePages: MetadataRoute.Sitemap = SERVICES.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const localityPages: MetadataRoute.Sitemap = LOCALITIES.map((l) => ({
    url: `${base}/pune/${l.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const serviceLocalityPages: MetadataRoute.Sitemap = [];
  for (const l of LOCALITIES) {
    for (const s of SERVICES) {
      serviceLocalityPages.push({
        url: `${base}/pune/${l.slug}/${s.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  const blogPages: MetadataRoute.Sitemap = listBlogPosts().map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: p.date,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticPages,
    ...servicePages,
    ...localityPages,
    ...serviceLocalityPages,
    ...blogPages,
  ];
}
