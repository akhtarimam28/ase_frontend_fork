import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  // AVIF/WebP at high quality keeps photos HD while cutting bytes.
  images: { unoptimized: true, formats: ["image/avif", "image/webp"], qualities: [75, 90], minimumCacheTTL: 2678400 },
  compress: true,
  poweredByHeader: false,
  // Old and previously indexed URLs → final site structure (301).
  async redirects() {
    const map: [string, string][] = [
      ["/who-we-are", "/about"],
      ["/why-astral-solar", "/about"],
      ["/franchise-partner-with-us", "/about"],
      ["/about/company-overview", "/about"],
      ["/about/vision-mission", "/about#vision-mission"],
      ["/about/leadership", "/about"],
      ["/about/careers", "/about#careers"],
      ["/projects/residential", "/services/residential-solar-solutions"],
      ["/projects/commercial", "/services/commercial-solar-solutions"],
      ["/projects/industrial", "/services/industrial-solar-solutions"],
      ["/projects/agriculture", "/services/solar-pumping-system"],
      ["/projects/government", "/projects"],
      ["/projects/case-studies", "/projects"],
      ["/contact-us", "/contact"],
      ["/residential-solar-rooftop", "/services/residential-solar-solutions"],
      ["/commercial-and-industrial-solar-installation", "/services/commercial-solar-solutions"],
      ["/resco-model-solar", "/services/commercial-solar-solutions"],
      ["/enterprises-solar-solution", "/industries/commercial"],
      ["/solar-park-development", "/services/epc-services"],
      ["/experience", "/projects"],
      ["/services/agriculture-solar-solutions", "/services/solar-pumping-system"],
      ["/products/brands/renewsys-rayzon", "/products/brands/renewsys"],
      ["/terms-and-conditions", "/terms-conditions"],
      ["/services/energy-storage-solutions", "/services/solar-energy-storage-battery-systems"],
      ["/products/solar-inverters/on-grid-inverters", "/products/solar-inverters/on-grid-grid-tie-inverters"],
    ];
    return map.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  // CRM API lives in ../backend; proxying keeps its auth cookie first-party.
  // Baseline security headers for every page (CSP left out: the site loads 3D scenes, maps and embeds).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Dev skips it so the mobile app's browser preview (Expo web, another port) can frame the admin.
          ...(process.env.NODE_ENV === "production" ? [{ key: "X-Frame-Options", value: "SAMEORIGIN" }] : []),
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
        ],
      },
      { source: "/:all*(jpg|jpeg|png|webp|avif|svg|woff2|glb|gltf)", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }] },
      // Admin pages are private: never index them.
      { source: "/admin", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }, { key: "Cache-Control", value: "private, no-store" }] },
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }, { key: "Cache-Control", value: "private, no-store" }] },
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${process.env.API_URL ?? "http://localhost:5000"}/api/:path*` }];
  },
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
