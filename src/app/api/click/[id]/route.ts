import type { NextRequest } from "next/server";
import { findLink } from "@/data/profile";
import { recordClick } from "@/lib/clicks";

// 링크 카드를 누르면 이 주소를 거칩니다: 클릭 수를 1 올린 뒤 실제 링크로 이동시킵니다.
export async function GET(_request: NextRequest, ctx: RouteContext<"/api/click/[id]">) {
  const { id } = await ctx.params;
  const link = findLink(id);
  if (!link) {
    return new Response("링크를 찾을 수 없습니다.", { status: 404 });
  }

  await recordClick(link.id);

  return new Response(null, {
    status: 302,
    headers: { Location: link.url, "Cache-Control": "no-store" },
  });
}
