import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      // The work index and studio page now live as sections of the homepage.
      { source: "/work", destination: "/#work", permanent: true },
      { source: "/studio", destination: "/#studio", permanent: true },
      { source: "/inquire", destination: "/contact", permanent: true },
      // Project pages that moved to new addresses.
      {
        source: "/work/grand-egyptian-museum-design-commissions",
        destination: "/work/grand-egyptian-museum",
        permanent: true,
      },
      {
        source: "/work/youtube-creator-collective-world-cup-watch-party",
        destination: "/work/youtube-creator-collective",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
