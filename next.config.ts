import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Static files only: never call /_next/image. See src/image-loader.ts.
    loader: "custom",
    loaderFile: "./src/image-loader.ts",
    imageSizes: [128, 480],
    deviceSizes: [960, 1920],
  },
};

export default nextConfig;
