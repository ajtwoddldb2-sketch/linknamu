import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="flex flex-1 justify-center px-7 pt-16 pb-8 sm:px-8 sm:pt-24">
      <main className="flex w-full max-w-md flex-col items-center gap-12">
        <ProfileHeader profile={profile} />
        <LinkList links={links} />
        <footer className="mt-auto pt-8 text-xs tracking-wide text-muted">
          🌳 링크나무
        </footer>
      </main>
    </div>
  );
}
