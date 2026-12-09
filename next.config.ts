import type { NextConfig } from 'next';

const isGitHubPages = process.env.DEPLOY_TARGET === 'github-pages';
const basePath = isGitHubPages ? (process.env.PORTFOLIO_BASE_PATH ?? '') : '';

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  ...(isGitHubPages
    ? {
        output: 'export',
        basePath,
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
