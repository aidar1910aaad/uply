/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true, // ⛔ Отключает ESLint при билде
  },
  typescript: {
    ignoreBuildErrors: true, // ⛔ Отключает TypeScript-ошибки при билде
  },
  experimental: {
    appDir: true, // ⛔ Включает поддержку `app` директории (если используешь)
  },
  reactStrictMode: false, // ⛔ Отключает строгий режим React
  swcMinify: true, // ✅ Включает оптимизацию через SWC
};

module.exports = nextConfig;
