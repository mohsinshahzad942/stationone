import type { NextConfig } from "next";
// @ts-expect-error plain ESM data module shared with docs tooling
import { redirectMap } from "./lib/redirects.mjs";

const security = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const config: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  // One legacy URL differs from a live page only by letter case
  // (/brands/tesla-repair-dubai/Transmission-Service/), so routes and
  // redirects match the exact case.
  experimental: { caseSensitiveRoutes: true },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [420, 640, 828, 1080, 1280, 1600, 1920, 2560, 3840],
    // One high quality for every photo, for sharp results on 4K and Retina screens.
    qualities: [90],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async redirects() {
    return (redirectMap as [string, string][]).map(([source, destination]) => ({
      source,
      destination,
      statusCode: 301,
    }));
  },
  async headers() {
    return [
      { source: "/:path*", headers: security },
      {
        source: "/media/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default config;
