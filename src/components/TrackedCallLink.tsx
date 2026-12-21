"use client";

import type { ReactNode } from "react";

type Props = {
  linkId: string;
  href: string;
  className: string;
  children: ReactNode;
};

// 전화 걸기(tel:) 링크입니다. 같은 창에서 바로 전화 앱을 열고, 클릭 수는 백그라운드로 기록합니다.
// (새 창 + 서버 경유 방식은 빈 탭이 남거나 iPhone에서 전화 연결이 안 될 수 있어 따로 처리합니다.)
export default function TrackedCallLink({ linkId, href, className, children }: Props) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => {
        navigator.sendBeacon?.(`/api/click/${encodeURIComponent(linkId)}`);
      }}
    >
      {children}
    </a>
  );
}
