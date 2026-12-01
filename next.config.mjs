/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },

  async redirects() {
    return [
      /* مخفي مؤقتاً للعرض
      {
        source: "/signup",
        destination: "/register",
        permanent: true,
      },
      */
      {
        source: "/",
        destination: "/login",
        permanent: false,
      },
      {
        source: "/:section(register|signup|profile|favorites|books|libraries)/:path*",
        destination: "/login",
        permanent: false,
      },
      // مخفي مؤقتاً للعرض
      {
        source: "/dashboard/:section(users|borrow-requests|borrows)",
        destination: "/dashboard",
        permanent: false,
        missing: [{ type: "header", key: "accept", value: ".*application/json.*" }],
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/dashboard/:path*",
          // Django uses the same prefix for JSON APIs as the dashboard pages.
          has: [{ type: "header", key: "accept", value: ".*application/json.*" }],
          destination: "https://library-management-system-piim.onrender.com/dashboard/:path*",
        },
      ],
      afterFiles: [
        {
          source: "/accounts/:path*",
          destination: "https://library-management-system-piim.onrender.com/accounts/:path*",
        },
        {
          source: "/api/:path*",
          destination: "https://library-management-system-piim.onrender.com/api/:path*",
        },
      ],
    };
  },
};

export default nextConfig;
