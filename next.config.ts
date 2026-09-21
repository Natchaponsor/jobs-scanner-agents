import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev-only: lets the dev server be reached from another device on the LAN
  // (phone testing) without Next blocking its HMR socket and dev asset requests.
  // Has no effect on a production build.
  allowedDevOrigins: ["192.168.68.50", "localhost", "127.0.0.1"],
};

export default nextConfig;
