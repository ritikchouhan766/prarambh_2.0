import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.prarambhrehab.in"
).replace(/\/+$/, "");

export const SITE_NAME = "Prarambh Rehabilitation Centre";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/prarambh-social-sharing.jpg`;

export function canonical(path = "/") {
  if (!SITE_URL) return undefined;
  const normalized = path === "/" ? "/" : `/${path.replace(/^\/+/, "")}`;
  return `${SITE_URL}${normalized}`;
}

export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = canonical(path);
  const ogImage = image ?? DEFAULT_OG_IMAGE;
  return {
    title,
    description,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      title,
      description,
      siteName: "Prarambh",
      ...(SITE_URL ? { images: [{ url: ogImage, width: 1200, height: 630, alt: `${title} — ${SITE_NAME}` }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(SITE_URL ? { images: [ogImage] } : {}),
    },
  };
}

export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
