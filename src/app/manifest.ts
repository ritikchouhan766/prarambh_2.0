import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Prarambh Child Rehabilitation Centre",
    short_name: "Prarambh",
    description:
      "Pediatric rehabilitation and therapy services for children in Jodhpur, Rajasthan.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#00666B",
    icons: [
      {
        src: "/favicon-48x48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        src: "/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        src: "/favicon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
