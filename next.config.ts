import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 개발 중 같은 Wi-Fi의 휴대폰에서 접속 허용 (이 PC의 내부 IP가 바뀌면 같이 수정)
  allowedDevOrigins: ["172.30.1.4"],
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
