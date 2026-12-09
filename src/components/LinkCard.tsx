import type { LinkItem } from "@/data/profile";
import LinkIcon from "@/components/LinkIcon";

interface LinkCardProps {
  link: LinkItem;
  /** null이면 아직 불러오는 중 */
  count: number | null;
  onClick: (id: string) => void;
}

export default function LinkCard({ link, count, onClick }: LinkCardProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onClick(link.id)}
      className="group flex w-full items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md active:translate-y-0 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-emerald-500"
    >
      <LinkIcon type={link.type} />

      <span className="min-w-0 flex-1 text-left">
        <span className="block truncate font-semibold">{link.title}</span>
        {link.description && (
          <span className="block truncate text-sm text-neutral-500 dark:text-neutral-400">
            {link.description}
          </span>
        )}
      </span>

      <span
        className="shrink-0 rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium tabular-nums text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300"
        aria-label={count === null ? "클릭 수 불러오는 중" : `클릭 ${count}회`}
      >
        {count === null ? "…" : `클릭 ${count.toLocaleString("ko-KR")}`}
      </span>
    </a>
  );
}
