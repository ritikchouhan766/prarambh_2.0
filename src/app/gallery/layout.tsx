import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Prarambh Child Rehab Gallery | Therapy Centre Jodhpur",
  description:
    "View child-friendly therapy spaces, physiotherapy activities and rehabilitation facilities at Prarambh in Jodhpur, Rajasthan.",
  path: "/gallery",
});

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
