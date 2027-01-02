import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Izinkan membuka `npm run dev` dari HP di jaringan lokal (hanya berlaku saat development).
  allowedDevOrigins: ["192.168.*.*"],
  images: {
    loader: "custom",
    loaderFile: "./src/lib/cloudinary-loader.ts",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dnq9io0mf/**",
      },
    ],
  },
};

export default nextConfig;
