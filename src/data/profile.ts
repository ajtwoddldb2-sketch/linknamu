export type LinkType = "github" | "linkedin" | "blog" | "instagram" | "phone";

export interface LinkItem {
  /** 클릭 수 집계에 쓰이는 고유 ID (바꾸면 기존 클릭 수와 연결이 끊어짐) */
  id: string;
  title: string;
  description?: string;
  /** 비워 두면 링크 없이 텍스트만 보여 주는 카드가 됨 (클릭 수 집계 안 함) */
  url?: string;
  type: LinkType;
  /** true면 링크로는 동작하지만 클릭 수는 세지 않음 */
  noCount?: boolean;
}

/** 클릭 수를 세는 카드인지 (url이 있고 noCount가 아닌 카드) */
export function isCounted(link: LinkItem): boolean {
  return Boolean(link.url) && !link.noCount;
}

export interface Profile {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로. 비워 두면 이름 첫 글자로 표시 */
  image?: string;
}

// TODO: 아래는 보여주기용 더미 값입니다. 실제 내용으로 바꿔 주세요.
export const profile: Profile = {
  name: "유희수",
  bio: "한국여자프로골프협회 프로 T-0223",
  image: "/profile.jpg",
};

export const links: LinkItem[] = [
  {
    id: "blog",
    title: "블로그",
    description: "blog.naver.com/eunice_golf_academy",
    url: "https://blog.naver.com/eunice_golf_academy",
    type: "blog",
  },
  {
    id: "instagram",
    title: "인스타그램",
    description: "@eunice_golf_professional",
    url: "https://www.instagram.com/eunice_golf_professional",
    type: "instagram",
  },
  {
    id: "phone",
    title: "전화번호",
    description: "010-7990-8557",
    url: "tel:010-7990-8557",
    type: "phone",
    noCount: true,
  },
];

/** 클릭 수를 집계하는 링크의 ID 목록 */
export const linkIds = new Set(links.filter(isCounted).map((link) => link.id));
