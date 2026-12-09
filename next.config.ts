import type { NextConfig } from "next";

// Address of the Flask backend (job_cv_automation_server).
// 127.0.0.1 is used instead of "localhost" because Flask binds to IPv4 only,
// while Node may resolve "localhost" to IPv6 (::1) first on Windows.
const API_SERVER_URL = process.env.API_SERVER_URL ?? "http://127.0.0.1:8000";

const nextConfig: NextConfig = {
  experimental: {
    // CV analysis (S3 upload + AI call + sheet update) can take longer than the
    // default 30 seconds the dev proxy waits for a response.
    proxyTimeout: 120_000,
  },
  // Forward /api/* requests from the browser to the Flask server, so the
  // frontend can call same-origin URLs and no CORS setup is needed on the backend.
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${API_SERVER_URL}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
