import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/books", destination: "https://store.iamristaf.in", permanent: true },
      { source: "/books/:path*", destination: "https://store.iamristaf.in", permanent: true },
    ];
  },
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;
