import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/favicon.ico", "/favicon-*.png", "/apple-touch-icon.png", "/images/"],
        disallow: ["/api/", "/assessment/", "/careers/"],
      },
      {
        userAgent: "Googlebot-Image",
        allow: ["/", "/favicon.ico", "/favicon-*.png", "/apple-touch-icon.png", "/images/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
