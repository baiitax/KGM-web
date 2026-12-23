import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  allowedDevOrigins: ["*.e2b.app"],
  experimental: { optimizePackageImports: ["react-icons/lu", "react-icons/tb", "react-icons/fa6"] },
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
  /** Legacy static-site URLs. Unprefixed corporate routes are handled in proxy.ts. */
  async redirects() {
    const to = (source: string, destination: string) => ({ source, destination, permanent: true });
    return [
      to("/index.html", "/"),
      to("/:page(about|services|projects|compliance|contact|saudi-consultancy|real-estate).html", "/:page"),
      to("/real-estate/index.html", "/real-estate"),
      to("/real-estate/advisory.html", "/real-estate/advisors"),
      to("/real-estate/insights.html", "/real-estate/insights"),
      to("/real-estate/contact.html", "/contact"),
      to("/real-estate/:page(properties|property|developments|development|invest|sell|management).html", "/real-estate"),
    ];
  },
};
export default config;
