"use client";

import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  /** 이 링크의 클릭 수. 카드 오른쪽에 작게 보여줍니다. */
  count: number;
  /** 카드를 눌렀을 때 (화면의 클릭 수를 바로 1 올리는 용도) */
  onClick: () => void;
};

// 글래스모피즘 카드: 반투명 흰색 + 배경 흐림 + 밝은 테두리 + 아주 옅은 그림자
// 좌우 여백을 같게 두어 제목은 가운데 정렬을 유지하고, 오른쪽 여백에 클릭 수를 놓습니다.
const cardClass =
  "relative block w-full rounded-[22px] border border-white/70 bg-white/45 px-14 py-[18px] text-center shadow-[0_8px_28px_-12px_rgb(140_80_45/0.22),inset_0_1px_0_rgb(255_255_255/0.6)] backdrop-blur-xl backdrop-saturate-150";

// 호버는 절제해서: 살짝 더 불투명해지고 1px 떠오르는 정도. 누르면 아주 약간 눌립니다.
const interactiveClass = `${cardClass} transition duration-300 ease-out hover:-translate-y-px hover:bg-white/60 hover:shadow-[0_12px_32px_-12px_rgb(140_80_45/0.3),inset_0_1px_0_rgb(255_255_255/0.7)] active:translate-y-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d99a72] motion-reduce:transition-none motion-reduce:hover:translate-y-0`;

export default function LinkCard({ link, count, onClick }: Props) {
  const text = (
    <>
      <span className="block text-[16px] font-semibold tracking-[-0.01em]">{link.title}</span>
      {link.detail && (
        <span className="mt-1.5 block text-[13.5px] leading-relaxed text-muted">{link.detail}</span>
      )}
    </>
  );

  // 이동할 주소가 없는 카드는 누를 수 없으니 클릭 수도 보여주지 않습니다.
  if (!link.url) {
    return <div className={cardClass}>{text}</div>;
  }

  const content = (
    <>
      {text}
      <span className="absolute top-1/2 right-5 -translate-y-1/2 text-[12px] text-muted/80 tabular-nums">
        {count.toLocaleString("ko-KR")}회
      </span>
    </>
  );

  // 전화번호 카드: 같은 창에서 바로 전화 앱을 열고, 클릭 수는 백그라운드로 기록합니다.
  // (새 창 + 서버 경유 방식은 빈 탭이 남거나 iPhone에서 전화 연결이 안 될 수 있어 따로 처리합니다.)
  if (link.url.startsWith("tel:")) {
    return (
      <a
        href={link.url}
        className={interactiveClass}
        onClick={() => {
          navigator.sendBeacon?.(`/api/click/${encodeURIComponent(link.id)}`);
          onClick();
        }}
      >
        {content}
      </a>
    );
  }

  return (
    <a
      // 클릭 수를 기록하는 주소를 거쳐 실제 링크로 이동합니다.
      href={`/api/click/${encodeURIComponent(link.id)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={interactiveClass}
      onClick={onClick}
    >
      {content}
    </a>
  );
}
