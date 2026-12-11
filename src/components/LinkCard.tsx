import { isCounted, type LinkItem } from "@/data/profile";
import LinkIcon from "@/components/LinkIcon";

interface LinkCardProps {
  link: LinkItem;
  /** null이면 아직 불러오는 중 */
  count: number | null;
  onClick: (id: string) => void;
}

const cardBase =
  "flex w-full items-center gap-4 rounded-3xl border border-white/70 bg-white/45 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_28px_-10px_rgba(122,72,40,0.18)] backdrop-blur-xl";

export default function LinkCard({ link, count, onClick }: LinkCardProps) {
  const content = (
    <>
      <LinkIcon type={link.type} />

      <span className="min-w-0 flex-1 text-left">
        <span className="block truncate font-semibold">{link.title}</span>
        {link.description && (
          <span className="block truncate mt-0.5 text-sm text-muted">
            {link.description}
          </span>
        )}
      </span>
    </>
  );

  // url이 없으면 링크가 아닌 텍스트 카드 (클릭 수 표시 없음)
  if (!link.url) {
    return <div className={cardBase}>{content}</div>;
  }

  const counted = isCounted(link);
  // 웹 주소만 새 탭으로 열고, tel: 같은 링크는 같은 창에서 바로 실행
  const isWeb = /^https?:\/\//.test(link.url);

  return (
    <a
      href={link.url}
      {...(isWeb && { target: "_blank", rel: "noopener noreferrer" })}
      onClick={counted ? () => onClick(link.id) : undefined}
      className={`group ${cardBase} transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground active:translate-y-0 motion-reduce:transform-none motion-reduce:transition-none`}
    >
      {content}

      {counted && (
        <span
          className="shrink-0 text-xs tabular-nums text-muted"
          aria-label={count === null ? "클릭 수 불러오는 중" : `클릭 ${count}회`}
        >
          {count === null ? "…" : `클릭 ${count.toLocaleString("ko-KR")}`}
        </span>
      )}
    </a>
  );
}
