import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Prarambh Therapy Centre Gallery | Jodhpur",
  description:
    "View the child-friendly therapy spaces and activities at Prarambh Rehabilitation Centre in Jodhpur, Rajasthan.",
  path: "/gallery",
});

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
