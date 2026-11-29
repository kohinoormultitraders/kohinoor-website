/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Allow admin image uploads up to 8 MB through route handlers
  experimental: {},
};

export default nextConfig;
