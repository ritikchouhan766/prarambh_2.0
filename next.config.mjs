/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "prarambhrehab.in" }],
        destination: "https://www.prarambhrehab.in/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          { type: "host", value: "www.prarambhrehab.in" },
          { type: "header", key: "x-forwarded-proto", value: "http" },
        ],
        destination: "https://www.prarambhrehab.in/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
