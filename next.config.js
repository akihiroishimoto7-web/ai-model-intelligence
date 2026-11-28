/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // 2026-11: Meta の系列を「Muse / Llama」から「Muse」に改名し slug も変更。
      { source: "/models/llama", destination: "/models/muse", permanent: true },
    ];
  },
};

module.exports = nextConfig;
