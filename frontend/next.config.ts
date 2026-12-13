import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
      },
      {
        protocol: "https",
        hostname: "api.alevate.space",
      },
      {
        protocol: "https",
        hostname: "api.superhomes.app",
      },
      {
        protocol: "http",
        hostname: "api.superhomes.app",
      },
      {
        protocol: "https",
        hostname: "cdn.superhomes.app",
      },
    ],
  },
};

export default nextConfig;
