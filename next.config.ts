import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tree-shake les barrels : n'embarque que les icônes / helpers réellement
  // importés au lieu de tout le paquet.
  experimental: {
    optimizePackageImports: ["lucide-react", "date-fns", "date-fns/locale"],
  },
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },
};

export default nextConfig;
