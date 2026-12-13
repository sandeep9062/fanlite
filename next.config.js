/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  webpack: (config, { isServer }) => {
    // Safety net: Mongoose only runs on the server. If a model is ever imported
    // into client code, stub it instead of shipping the driver to the browser
    // (where it throws "Cannot read properties of undefined (reading 'Content')").
    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        mongoose: false,
      };
    }
    return config;
  },
};

module.exports = nextConfig;
