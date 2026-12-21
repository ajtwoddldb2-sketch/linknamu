import { connection } from "next/server";
import { getClickCounts } from "@/lib/clicks";

// 링크별 클릭 수를 JSON으로 확인하는 주소입니다: /api/clicks
export async function GET() {
  await connection();
  try {
    const counts = await getClickCounts();
    if (!counts) {
      return Response.json({ error: "MONGODB_URI가 설정되지 않았습니다." }, { status: 503 });
    }
    return Response.json(counts);
  } catch (error) {
    console.error("[clicks] 클릭 수 조회 실패:", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
