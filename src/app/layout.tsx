import type { Metadata, Viewport } from "next";
// Pretendard: 한글·영문 모두 깔끔한 산세리프. 페이지에 쓰인 글자 조각만 내려받는 dynamic subset 버전입니다.
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "링크나무",
  description: "내 모든 링크를 한 페이지에",
};

// 모바일 브라우저 상단 바 색을 배경(크림색)과 맞춥니다.
export const viewport: Viewport = {
  themeColor: "#fdf8f1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
