/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
    remotePatterns: [],
  },
  basePath: process.env.NODE_ENV === "production" ? "/mtn-dew-website" : "",
  assetPrefix: process.env.NODE_ENV === "production" ? "/mtn-dew-website/" : "",
};

module.exports = nextConfig;
