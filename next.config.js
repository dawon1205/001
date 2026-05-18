const { createVanillaExtractPlugin } = require('@vanilla-extract/next-plugin');

const withVanillaExtract = createVanillaExtractPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',       // 깃허브 Pages 배포를 위해 추가
  images: {
    unoptimized: true,    // Next.js 이미지 최적화 에러 방지를 위해 추가
  },
};

module.exports = withVanillaExtract(nextConfig);