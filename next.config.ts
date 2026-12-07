import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";

// `next dev` blocks its scripts for any host except localhost, so opening the site on a phone via this PC's
// network IP gave a page where no button worked. Allow only this machine's own addresses.
const ownAddresses = Object.values(networkInterfaces())
  .flat()
  .filter((i) => i && i.family === "IPv4" && !i.internal)
  .map((i) => i!.address);

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ownAddresses,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
