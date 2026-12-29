import type { NextConfig } from "next";

const insurancePaths = ["/homeowners", "/auto", "/home-auto", "/landlord", "/condo", "/renters"];

const nextConfig: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite", "pg"],
  async redirects() {
    return insurancePaths.map((source) => ({
      source,
      destination: "/",
      permanent: true,
    }));
  },
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      { source: "/admin", headers: noindex },
      { source: "/admin/:path*", headers: noindex },
      { source: "/api/admin", headers: noindex },
      { source: "/api/admin/:path*", headers: noindex },
    ];
  },
};

export default nextConfig;
