import TrackedCallLink from "@/components/TrackedCallLink";
import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
};

// 글래스모피즘 카드: 반투명 흰색 + 배경 흐림 + 밝은 테두리 + 아주 옅은 그림자
const cardClass =
  "block w-full rounded-[22px] border border-white/70 bg-white/45 px-6 py-[18px] text-center shadow-[0_8px_28px_-12px_rgb(140_80_45/0.22),inset_0_1px_0_rgb(255_255_255/0.6)] backdrop-blur-xl backdrop-saturate-150";

export default function LinkCard({ link }: Props) {
  const content = (
    <>
      <span className="block text-[16px] font-semibold tracking-[-0.01em]">{link.title}</span>
      {link.detail && (
        <span className="mt-1.5 block text-[13.5px] leading-relaxed text-muted">{link.detail}</span>
      )}
    </>
  );

  // 이동할 주소가 없는 카드는 정보만 보여줍니다.
  if (!link.url) {
    return <div className={cardClass}>{content}</div>;
  }

  // 호버는 절제해서: 살짝 더 불투명해지고 1px 떠오르는 정도. 누르면 아주 약간 눌립니다.
  const interactiveClass = `${cardClass} transition duration-300 ease-out hover:-translate-y-px hover:bg-white/60 hover:shadow-[0_12px_32px_-12px_rgb(140_80_45/0.3),inset_0_1px_0_rgb(255_255_255/0.7)] active:translate-y-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d99a72] motion-reduce:transition-none motion-reduce:hover:translate-y-0`;

  // 전화번호 카드: 누르면 바로 전화 앱이 열립니다.
  if (link.url.startsWith("tel:")) {
    return (
      <TrackedCallLink linkId={link.id} href={link.url} className={interactiveClass}>
        {content}
      </TrackedCallLink>
    );
  }

  return (
    <a
      // 클릭 수를 기록하는 주소를 거쳐 실제 링크로 이동합니다.
      href={`/api/click/${encodeURIComponent(link.id)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={interactiveClass}
    >
      {content}
    </a>
  );
}
