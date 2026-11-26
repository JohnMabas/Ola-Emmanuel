import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "loadnaija.com.ng",
      },
      {
        protocol: "https",
        hostname: "loadnaija.com",
      },
    ],
  },
};

export default nextConfig;
