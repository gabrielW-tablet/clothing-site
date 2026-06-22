import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Fast local images — avoids Windows optimizer hangs
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
    ],
  },
  poweredByHeader: false,
  devIndicators: false,
  experimental: {
    optimizePackageImports: ["lucide-react", "zod", "zustand"],
  },
};

export default nextConfig;
