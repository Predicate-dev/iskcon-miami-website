import type { NextConfig } from "next";

// GitHub Pages serves static files only, so the whole site is exported to `out/`.
const isGithubPages = process.env.GITHUB_PAGES === "true";

// Project pages live at https://<user>.github.io/<repo>, so assets need the repo
// name as a prefix. Set BASE_PATH="" for a custom domain or a <user>.github.io repo.
const basePath = isGithubPages ? process.env.BASE_PATH ?? "/iskcon-miami-website" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  // `unoptimized` images bypass the loader that would prepend basePath, so files
  // served straight out of public/ need the prefix applied by hand. Exposing it
  // here keeps that one step in sync with basePath above.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: true,
  images: {
    // No image optimization server exists on Pages.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "res.cloudinary.com" }
    ]
  }
};

export default nextConfig;
