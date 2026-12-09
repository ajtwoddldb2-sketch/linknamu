import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="flex flex-1 justify-center bg-gradient-to-b from-emerald-50 to-white px-5 py-12 sm:py-20 dark:from-neutral-950 dark:to-black">
      <main className="flex w-full max-w-md flex-col items-center gap-10">
        <ProfileHeader profile={profile} />
        <LinkList links={links} />
        <footer className="mt-auto pt-6 text-xs text-neutral-400">
          🌳 링크나무
        </footer>
      </main>
    </div>
  );
}
