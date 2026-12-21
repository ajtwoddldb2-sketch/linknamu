import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

// wireframe.png 구성: 위에서부터 원형 프로필 사진 → 이름 → 한 줄 소개 → 링크 카드(세로)
// 표시 내용은 src/data/profile.ts에서 바꿉니다.
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-[440px] flex-1 flex-col items-center px-7 pt-16 pb-20 sm:px-8 sm:pt-24">
      <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

      <nav aria-label="링크 목록" className="mt-12 w-full">
        <ul className="flex flex-col gap-4">
          {profile.links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
