import type { MetadataRoute } from "next";
import { SERVICE_PAGES } from "@/lib/site-content";
import { THERAPISTS } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/+$/, "");
  if (!baseUrl) return [];

  const staticRoutes: Array<{ path: string; changeFrequency: "weekly" | "monthly" | "yearly"; priority: number }> = [
    { path: "", changeFrequency: "weekly", priority: 1 },
    { path: "services", changeFrequency: "monthly", priority: 0.9 },
    { path: "conditions", changeFrequency: "monthly", priority: 0.8 },
    { path: "therapist", changeFrequency: "monthly", priority: 0.7 },
    { path: "gallery", changeFrequency: "monthly", priority: 0.6 },
    { path: "faq", changeFrequency: "monthly", priority: 0.7 },
    { path: "founder", changeFrequency: "yearly", priority: 0.6 },
    { path: "contact", changeFrequency: "monthly", priority: 0.8 },
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map(({ path, changeFrequency, priority }) => ({
    url: `${baseUrl}${path ? `/${path}` : ""}`,
    lastModified: new Date("2026-12-09"),
    changeFrequency,
    priority,
    ...(path === "" ? { images: [`${baseUrl}/images/prarambh-social-sharing.jpg`] } : {}),
  }));

  for (const service of SERVICE_PAGES) {
    entries.push({ url: `${baseUrl}/services/${service.slug}`, changeFrequency: "monthly", priority: 0.8 });
  }
  for (const therapist of THERAPISTS) {
    entries.push({ url: `${baseUrl}/therapist/${therapist.slug}`, changeFrequency: "yearly", priority: 0.6 });
  }

  return entries;
}
