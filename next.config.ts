import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  //This increases faster compile times in dev mode
  experimental: {
    turbopackFileSystemCacheForDev: true,
  }
};

export default nextConfig;
