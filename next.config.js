const nextConfig = {
  output: 'standalone',

  images: {
    unoptimized: true,
  },

  serverExternalPackages: ['mongodb'],
};

module.exports = nextConfig;