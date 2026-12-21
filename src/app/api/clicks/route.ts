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
    // 항상 최신 값을 주도록 브라우저·CDN 캐시를 막습니다.
    return Response.json(counts, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[clicks] 클릭 수 조회 실패:", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
