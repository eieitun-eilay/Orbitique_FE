import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  async rewrites() {
    const target = process.env.API_PROXY_TARGET;
    if (!target) return [];
    return [
      {
        source: "/api/:path*",
        destination: `${target}/api/:path*`,
      },
      {
        source: "/missions/:mission_id/buildings/:building_id/greenhouse/:path*",
        destination: `${target}/missions/:mission_id/buildings/:building_id/greenhouse/:path*`,
      },
      {
        source: "/missions/:mission_id/buildings/:building_id/greenhouse",
        destination: `${target}/missions/:mission_id/buildings/:building_id/greenhouse`,
      },
      {
        source: "/missions/:mission_id/buildings/:building_id/greenhouse/plant",
        destination: `${target}/missions/:mission_id/buildings/:building_id/greenhouse/plant`,
      },
      {
        source: "/missions/:mission_id/buildings/:building_id/greenhouse/harvest",
        destination: `${target}/missions/:mission_id/buildings/:building_id/greenhouse/harvest`,
      },
      {
        source: "/missions/:mission_id/buildings/:building_id/greenhouse/status",
        destination: `${target}/missions/:mission_id/buildings/:building_id/greenhouse/status`,
      },


    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
