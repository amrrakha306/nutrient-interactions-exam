/** @type {import('next').NextConfig} */
const isExport = process.env.NEXT_STATIC_EXPORT === 'true'
const basePath = process.env.NEXT_BASE_PATH || ''

const nextConfig = {
  reactStrictMode: true,
  ...(isExport ? { output: 'export', trailingSlash: true } : {}),
  images: {
    unoptimized: true,
  },
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
