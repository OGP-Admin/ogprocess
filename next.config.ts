import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Employee portal disabled 2026-12-10 (contractors only, weekly reports via Excel template).
  // /hub pages redirect to the home page. To re-enable: remove these redirects,
  // restore src/middleware.ts and the /hub links in Header.tsx and Footer.tsx.
  async redirects() {
    return [
      { source: "/hub", destination: "/", permanent: false },
      { source: "/hub/:path*", destination: "/", permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
    ],
  },
};

export default nextConfig;
