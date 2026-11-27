
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://sentenca-digital-api.vercel.app/api/:path*",
      },
    ];
  },
};

export default nextConfig;
