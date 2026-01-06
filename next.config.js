/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config, { isServer }) => {
    // Make database packages optional (only install if needed)
    if (isServer) {
      // Ignore optional database packages during build
      config.resolve.fallback = {
        ...config.resolve.fallback,
        mongodb: false,
        pg: false,
        'mysql2/promise': false,
        mysql2: false,
      }
    }
    return config
  },
}

module.exports = nextConfig

