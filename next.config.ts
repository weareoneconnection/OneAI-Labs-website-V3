import type { NextConfig } from "next";

/**
 * Inline scripts and styles are needed by Next.js and by analytics without a per-request nonce,
 * which would stop every page from being static. All other sources are listed one by one.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://pub-8e06b918e48646a6a0dd03b07ab0826d.r2.dev https://www.the1os.io https://images.unsplash.com https://www.googletagmanager.com https://*.google-analytics.com",
  "media-src 'self' https://pub-8e06b918e48646a6a0dd03b07ab0826d.r2.dev",
  "font-src 'self' data:",
  "connect-src 'self' https://formspree.io https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
  "form-action 'self' https://formspree.io",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'"
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    return [
      { source: "/docs", destination: "https://app.oneai.network/docs", permanent: true },
      { source: "/about", destination: "/company", permanent: true },
      { source: "/oneai-core", destination: "/core", permanent: true },
      { source: "/agent-systems", destination: "/agent-os", permanent: true },
      { source: "/oneforge", destination: "/forge", permanent: true },
      { source: "/onevideo-studio", destination: "/video", permanent: true },
      { source: "/:locale(en|zh)/docs", destination: "https://app.oneai.network/docs", permanent: true },
      { source: "/:locale(en|zh)/about", destination: "/:locale/company", permanent: true },
      { source: "/:locale(en|zh)/oneai-core", destination: "/:locale/core", permanent: true },
      { source: "/:locale(en|zh)/agent-systems", destination: "/:locale/agent-os", permanent: true },
      { source: "/:locale(en|zh)/oneforge", destination: "/:locale/forge", permanent: true },
      { source: "/:locale(en|zh)/onevideo-studio", destination: "/:locale/video", permanent: true }
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
        ]
      }
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "pub-8e06b918e48646a6a0dd03b07ab0826d.r2.dev" },
      { protocol: "https", hostname: "www.the1os.io", pathname: "/screens/**" }
    ]
  }
};

export default nextConfig;
