import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Type errors kini ditangkap saat build (type-check tsc --noEmit sudah bersih),
  // agar bug tidak lolos ke production.
  reactStrictMode: true,
};

export default nextConfig;
