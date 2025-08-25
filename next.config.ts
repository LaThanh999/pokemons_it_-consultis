import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        port: '',
        pathname: '/PokeAPI/sprites/**',
      },
    ],
  },
  // Disable Next.js development tools
  devIndicators: {
    position: 'bottom-right',
  },
  // Enable React Strict Mode
  reactStrictMode: true,
};

export default nextConfig;
