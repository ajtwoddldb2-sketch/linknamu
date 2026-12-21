import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 같은 와이파이의 스마트폰에서 개발 서버(http://172.30.1.4:3000)에 접속할 수 있게 허용합니다.
  // 컴퓨터의 IP가 바뀌면 이 값도 바꿔야 합니다. 개발 중에만 쓰이고 배포에는 영향이 없습니다.
  allowedDevOrigins: ["172.30.1.4"],
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
