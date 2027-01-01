import type { NextConfig } from "next";

// The self-hosted image (Dockerfile) builds with NEXT_OUTPUT=standalone: a
// minimal server it can run on the School Kit VPS. Unset on Vercel, so its
// builds are unchanged.
const nextConfig: NextConfig = {
  ...(process.env.NEXT_OUTPUT === "standalone" ? { output: "standalone" as const } : {}),
  async redirects() {
    return [
      // Pioneer programme closed Jan 2027. Old links, ads and newsletter
      // clicks land on the current offer instead of a dead page.
      { source: "/pioneer", destination: "/get-started", permanent: true },
    ];
  },
};

export default nextConfig;
