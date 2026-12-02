import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  compiler: {
    styledComponents: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },

  // Note: used because of a 'Blocked cross-origin request to Next.js dev' error
  allowedDevOrigins: [
    "127.0.0.1",
    "127.178.53.25",
  ],
};
export default nextConfig;
