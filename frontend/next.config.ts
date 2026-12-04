import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static files only (out/), served by Cloudflare Workers Static Assets.
  // The language redirects that src/proxy.ts did live in cloudflare/worker.js.
  output: "export",
  // No image optimizer without a server; the navbar uses a pre-sized logo-96.png.
  images: { unoptimized: true },
};

export default nextConfig;
