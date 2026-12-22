/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
  webpack: (config) => {
    // Accounts are off, so don't make every visitor download the Firebase libraries.
    // Set NEXT_PUBLIC_ENABLE_LOGIN=true to include them again.
    if (process.env.NEXT_PUBLIC_ENABLE_LOGIN !== 'true') {
      for (const name of ['app', 'auth', 'firestore', 'storage']) {
        config.resolve.alias[`firebase/${name}$`] = false;
      }
    }
    return config;
  },
  experimental: {
    serverComponentsExternalPackages: ['handlebars', 'genkit'],
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
};

module.exports = nextConfig;
