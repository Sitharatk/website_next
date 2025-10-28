import type { NextConfig } from "next";

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "example.com", // change this to your image host domain
      },
    ],
  },
};
export default nextConfig;
