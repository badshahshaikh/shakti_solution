import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn-ilefgok.nitrocdn.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
