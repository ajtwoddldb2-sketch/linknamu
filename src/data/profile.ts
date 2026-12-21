// 페이지에 보여줄 프로필과 링크 목록입니다. 내용을 바꾸려면 이 파일만 수정하면 됩니다.

export type LinkItem = {
  /** 클릭 수 집계에 쓰는 고유 ID입니다. 한 번 정하면 바꾸지 마세요 (바꾸면 클릭 수가 새로 시작됩니다). */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 (예: "/profile.jpg"). 없으면 이름 첫 글자를 보여줍니다. */
  image?: string;
  links: LinkItem[];
};

// 아래는 모두 보여주기용 더미 값입니다. 실제 이름·소개·사진·링크로 바꾸세요.
export const profile: Profile = {
  name: "홍길동",
  bio: "웹 개발자 · 링크나무 만드는 중",
  image: "/profile-placeholder.svg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
    { id: "blog", title: "Blog", url: "https://example.com/" },
  ],
};

export function findLink(id: string): LinkItem | undefined {
  return profile.links.find((link) => link.id === id);
}
