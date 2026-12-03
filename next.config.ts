import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  // Home and legal pages use separate root layouts (different stylesheets/fonts), so the 404 is global.
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
