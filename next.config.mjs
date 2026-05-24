/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
  },

  async redirects() {
    // 301s from legacy v1 routes (see Entomon-New-Website/src/App.js).
    // Every old URL must land somewhere indexable — losing existing rankings is unacceptable.
    return [
      // Service pages: short slug → /services/[long-slug]
      { source: "/termite", destination: "/services/termite-control", permanent: true },
      { source: "/cockroach", destination: "/services/cockroach-control", permanent: true },
      { source: "/mosquito", destination: "/services/mosquito-control", permanent: true },
      { source: "/mouse", destination: "/services/rodent-control", permanent: true },
      { source: "/ant", destination: "/services/ant-control", permanent: true },
      { source: "/bedbug", destination: "/services/bed-bug-control", permanent: true },
      { source: "/sanitization", destination: "/services/sanitization", permanent: true },
      { source: "/fleafly", destination: "/services/flea-fly-control", permanent: true },

      // Service+locality short paths from v1 → /pune/[locality]/[service]
      { source: "/ter/:location", destination: "/pune/:location/termite-control", permanent: true },
      { source: "/cock/:location", destination: "/pune/:location/cockroach-control", permanent: true },
      { source: "/mos/:location", destination: "/pune/:location/mosquito-control", permanent: true },
      { source: "/mousep/:location", destination: "/pune/:location/rodent-control", permanent: true },
      { source: "/antp/:location", destination: "/pune/:location/ant-control", permanent: true },
      { source: "/fly/:location", destination: "/pune/:location/flea-fly-control", permanent: true },
      { source: "/bedbugp/:location", destination: "/pune/:location/bed-bug-control", permanent: true },
      { source: "/woodborerp/:location", destination: "/pune/:location/wood-borer-control", permanent: true },

      // Misc legacy paths
      { source: "/thankYou", destination: "/thank-you", permanent: true },

      // Mumbai dropped for v1 — concentrate authority on Pune. Reactivate in month 4.
      { source: "/mumbai", destination: "/pune", permanent: true },
      { source: "/mumbai/:location*", destination: "/pune", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|ico|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
