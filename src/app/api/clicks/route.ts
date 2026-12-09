import { connection } from "next/server";
import { linkIds } from "@/data/profile";
import { getClickCounts, incrementClick } from "@/lib/clicks";

// 링크별 클릭 수 조회
export async function GET() {
  // 빌드 시 정적으로 굳지 않고 매 요청마다 최신 값을 읽도록 한다.
  await connection();
  try {
    const counts = await getClickCounts([...linkIds]);
    return Response.json({ counts });
  } catch (error) {
    console.error("클릭 수 조회 실패", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

// 링크 클릭 1회 기록 — body: { id: string }
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return Response.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  if (typeof id !== "string" || !linkIds.has(id)) {
    return Response.json({ error: "존재하지 않는 링크입니다." }, { status: 400 });
  }

  try {
    const count = await incrementClick(id);
    return Response.json({ id, count });
  } catch (error) {
    console.error("클릭 수 기록 실패", error);
    return Response.json({ error: "클릭 수를 기록하지 못했습니다." }, { status: 500 });
  }
}
