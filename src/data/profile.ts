export type LinkType = "github" | "linkedin" | "blog";

export interface LinkItem {
  /** 클릭 수 집계에 쓰이는 고유 ID (바꾸면 기존 클릭 수와 연결이 끊어짐) */
  id: string;
  title: string;
  description?: string;
  url: string;
  type: LinkType;
}

export interface Profile {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로. 비워 두면 이름 첫 글자로 표시 */
  image?: string;
}

// TODO: 아래는 보여주기용 더미 값입니다. 실제 내용으로 바꿔 주세요.
export const profile: Profile = {
  name: "홍길동",
  bio: "한 줄 소개가 들어갈 자리입니다",
  image: "/profile-placeholder.svg",
};

export const links: LinkItem[] = [
  {
    id: "github",
    title: "GitHub",
    description: "github.com/username",
    url: "https://github.com/",
    type: "github",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    description: "linkedin.com/in/username",
    url: "https://www.linkedin.com/",
    type: "linkedin",
  },
  {
    id: "blog",
    title: "Blog",
    description: "blog.example.com",
    url: "https://example.com/",
    type: "blog",
  },
];

export const linkIds = new Set(links.map((link) => link.id));
