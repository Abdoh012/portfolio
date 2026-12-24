import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is fully static and still deploys to gh-pages / Firebase Hosting.
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
