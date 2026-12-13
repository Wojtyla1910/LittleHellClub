import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // 60: large darkened backgrounds, 75: everything else
    qualities: [60, 75],
  },
};

export default nextConfig;
