import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static HTML export → ./out (GitHub Pages, no server runtime).
  output: "export",
  // Pages serves directories; emit /route/index.html so refreshes don't 404.
  trailingSlash: true,
  // No Image Optimization server on Pages — ship images as-is.
  images: { unoptimized: true },
  // Pin the workspace root (a stray lockfile in the home dir confuses inference).
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
