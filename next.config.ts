import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Force webpack bundler instead of Turbopack
  experimental: {
    forceSwcTransforms: false,
  },
  
  // Configure for Web3 apps
  webpack: (config, { dev, isServer }) => {
    // Fallbacks for node modules
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      net: false,
      tls: false,
      crypto: false,
      stream: false,
      url: false,
      zlib: false,
      http: false,
      https: false,
      assert: false,
      os: false,
      path: false,
    };
    
    // Ignore node modules warnings
    config.ignoreWarnings = [
      { module: /node_modules/ },
    ];

    return config;
  },
  
  // Enable strict mode
  reactStrictMode: true,
  
  // Configure image domains for IPFS
  images: {
    domains: ['ipfs.io', 'gateway.pinata.cloud', 'nftstorage.link'],
  },
};

export default nextConfig;
