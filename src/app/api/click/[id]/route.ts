import type { NextRequest } from "next/server";
import { findLink } from "@/data/profile";
import { recordClick } from "@/lib/clicks";

// POST: 전화 카드처럼 이동 없이 클릭 수만 기록할 때 쓰는 주소입니다 (navigator.sendBeacon이 POST로 보냅니다).
export async function POST(_request: NextRequest, ctx: RouteContext<"/api/click/[id]">) {
  const { id } = await ctx.params;
  const link = findLink(id);
  if (!link) {
    return new Response("링크를 찾을 수 없습니다.", { status: 404 });
  }
  await recordClick(link.id);
  return new Response(null, { status: 204 });
}

// 스마트폰 브라우저인지 User-Agent로 판단합니다.
const MOBILE_UA = /Android|iPhone|iPod|iPad|Mobile/i;

// GET: 링크 카드를 누르면 이 주소를 거칩니다. 클릭 수를 1 올린 뒤 실제 링크로 이동시킵니다.
export async function GET(request: NextRequest, ctx: RouteContext<"/api/click/[id]">) {
  const { id } = await ctx.params;
  const link = findLink(id);
  if (!link?.url) {
    return new Response("링크를 찾을 수 없습니다.", { status: 404 });
  }

  await recordClick(link.id);

  const isMobile = MOBILE_UA.test(request.headers.get("user-agent") ?? "");
  const destination = isMobile && link.mobileUrl ? link.mobileUrl : link.url;

  return new Response(null, {
    status: 302,
    headers: { Location: destination, "Cache-Control": "no-store", Vary: "User-Agent" },
  });
}
