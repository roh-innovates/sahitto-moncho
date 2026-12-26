import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  outputFileTracingIncludes: {
    "/api/og": ["./src/assets/fonts/**/*", "./public/assets/**/*"],
    "/opengraph-image": ["./src/assets/fonts/**/*", "./public/assets/**/*"],
    "/sahitya/[slug]/opengraph-image": [
      "./src/assets/fonts/**/*",
      "./public/assets/**/*",
    ],
    "/events/[slug]/opengraph-image": [
      "./src/assets/fonts/**/*",
      "./public/assets/**/*",
    ],
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/sahitya/harche-ancholik-bhashar-dosha",
        destination: "/sahitya/harghe-ancholik-bhashar-dosha",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
