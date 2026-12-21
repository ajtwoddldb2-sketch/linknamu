"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

/** /api/clicks 응답에서 숫자 값만 골라냅니다. 형식이 다르면 빈 객체를 돌려줍니다. */
function parseCounts(data: unknown): Counts {
  if (!data || typeof data !== "object") return {};
  return Object.fromEntries(
    Object.entries(data).filter((entry): entry is [string, number] => typeof entry[1] === "number"),
  );
}

type Props = {
  links: LinkItem[];
};

// 링크 카드 목록. 페이지가 열리면 모든 링크의 클릭 수를 한 번에 받아와 카드에 표시합니다.
// 받기 전에는 0회로 보이고, 받으면 실제 값으로 바뀝니다.
export default function LinkList({ links }: Props) {
  // DB에서 받은 클릭 수
  const [serverCounts, setServerCounts] = useState<Counts>({});
  // 이 화면에서 누른 횟수 (서버 기록과 별개로 화면 숫자를 바로 올리기 위함)
  const [localClicks, setLocalClicks] = useState<Counts>({});

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setServerCounts(parseCounts(data)))
      .catch(() => {
        // DB 연결 실패·페이지 이탈 등: 0회 표시를 그대로 둡니다.
      });
    return () => controller.abort();
  }, []);

  const handleClick = (id: string) => {
    setLocalClicks((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  return (
    <ul className="flex flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={(serverCounts[link.id] ?? 0) + (localClicks[link.id] ?? 0)}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
