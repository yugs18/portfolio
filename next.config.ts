import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.e2b.app"],
  onDemandEntries: {
    maxInactiveAge: 15000,
    pagesBufferLength: 1,
  },
  experimental: {
    webpackMemoryOptimizations: true,
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "static.hackthebox.com",
      },
      {
        protocol: "https",
        hostname: "htb-experience-prod-public-storage.s3.amazonaws.com",
      },
    ],
  },
};

export default nextConfig;
