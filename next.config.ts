import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the old .html URLs working (e.g. links shared before the move to Next.js).
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:page.html", destination: "/:page", permanent: true },
    ];
  },
};

export default nextConfig;
