import type { NextConfig } from "next";

const walksZone = "https://walks.beyondthestops.com";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/walks", destination: `${walksZone}/walks` },
      { source: "/walks/:path+", destination: `${walksZone}/walks/:path+` },
      { source: "/walks-static/:path+", destination: `${walksZone}/walks-static/:path+` },
    ];
  },
  async headers() {
    return [
      {
        source: "/between-stops-sw.js",
        headers: [
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          {
            key: "Service-Worker-Allowed",
            value: "/",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
