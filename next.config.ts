import type { NextConfig } from "next";
import { imageWidths } from "./image-widths.mjs";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    loader: "custom",
    loaderFile: "./image-loader.ts",
    deviceSizes: imageWidths,
    imageSizes: [],
  },
};

export default nextConfig;
