import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/ai.txt": ["AGENTS.md", "src/CHANGELOG.md", "Modern Icon/CHANGELOG.md", "library/CHANGELOG.md", "packages/*/CHANGELOG.md", "native/*/CHANGELOG.md"],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: [require.resolve("@tailwindcss/turbopack")],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
