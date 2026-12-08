/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  images: { unoptimized: true },
  async headers() {
    return [
      // Los navegadores que aún tengan el service worker antiguo lo reemplazan por el de limpieza
      { source: '/sw.js', headers: [{ key: 'Cache-Control', value: 'no-store, max-age=0' }] },
      { source: '/manifest.json', headers: [{ key: 'Cache-Control', value: 'no-cache, must-revalidate' }] },
    ];
  },
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:path+/', destination: '/:path+', permanent: true },
    ];
  },
};
module.exports = nextConfig;
