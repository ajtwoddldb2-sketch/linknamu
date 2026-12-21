import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
};

export default function LinkCard({ link }: Props) {
  return (
    <a
      // 클릭 수를 기록하는 주소를 거쳐 실제 링크로 이동합니다.
      href={`/api/click/${encodeURIComponent(link.id)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-xl border border-zinc-200 bg-white px-5 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 dark:border-zinc-800 dark:bg-zinc-900"
    >
      {link.title}
    </a>
  );
}
