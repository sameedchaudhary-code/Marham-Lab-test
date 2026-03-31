/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: ".next-build",
  typescript: {
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
