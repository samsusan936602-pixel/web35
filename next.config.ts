import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    return [
      {
        source: "/product/duratherm-spa-cover-:duty(heavy-duty|standard-duty|light-duty)-4-side-:color",
        destination: "/product/duratherm-spa-cover-4-side",
        permanent: true,
      },
      {
        source: "/product/duratherm-spa-cover-:duty(heavy-duty|standard-duty|light-duty)-8-side-:color",
        destination: "/product/duratherm-spa-cover-8-side",
        permanent: true,
      },
      {
        source: "/product/duratherm-spa-cover-:duty(heavy-duty|standard-duty|light-duty)-round-:color",
        destination: "/product/duratherm-spa-cover-round",
        permanent: true,
      },
    ];
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "cdn.shopify.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "m.media-amazon.com" },
      { protocol: "https", hostname: "ae01.alicdn.com" },
      { protocol: "https", hostname: "sc04.alicdn.com" },
    ],
  },
};

export default nextConfig;
