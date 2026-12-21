// 페이지에 보여줄 프로필과 링크 목록입니다. 내용을 바꾸려면 이 파일만 수정하면 됩니다.

export type LinkItem = {
  /** 클릭 수 집계에 쓰는 고유 ID입니다. 한 번 정하면 바꾸지 마세요 (바꾸면 클릭 수가 새로 시작됩니다). */
  id: string;
  title: string;
  /** 카드 제목 아래에 작게 보여줄 내용 (예: 전화번호, 주소). */
  detail?: string;
  /** 누르면 이동할 주소. 없으면 누를 수 없는 정보 카드로 보여줍니다. */
  url?: string;
  /** 스마트폰에서 누르면 url 대신 이동할 주소. 없으면 스마트폰에서도 url로 이동합니다. */
  mobileUrl?: string;
};

// 네이버 지도는 매장 이름으로 검색하면 매장이 바로 나옵니다.
const naverMapQuery = encodeURIComponent("나인틴스크린골프");
// 카카오맵에는 매장이 이 이름으로 등록되어 있습니다.
const kakaoMapQuery = encodeURIComponent("나인틴 스크린골프 일산 백석점");

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 (예: "/profile.jpg"). 없으면 이름 첫 글자를 보여줍니다. */
  image?: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "유희수",
  bio: "KLPGA PRO : 골프입문레슨전문",
  image: "/profile.jpg",
  links: [
    { id: "blog", title: "블로그", url: "https://blog.naver.com/eunice_golf_academy" },
    {
      id: "instagram",
      title: "인스타그램",
      url: "https://www.instagram.com/eunice_golf_professional?dmpr=djI3aG1vY3Y2d2E%3D&utm_source=qr",
    },
    // 누르면 스마트폰에서 바로 전화 연결됩니다.
    { id: "phone", title: "전화번호", detail: "010-7990-8557", url: "tel:01079908557" },
    {
      id: "address",
      title: "주소",
      detail: "경기도 일산동구 중앙로 1080 (남정골드프라자) 6층 나인틴트랙맨&GDR 아카데미",
      url: `https://map.naver.com/p/search/${naverMapQuery}`, // 컴퓨터: 네이버 지도
      mobileUrl: `https://map.kakao.com/link/search/${kakaoMapQuery}`, // 스마트폰: 카카오맵
    },
  ],
};

export function findLink(id: string): LinkItem | undefined {
  return profile.links.find((link) => link.id === id);
}
