import Image from "next/image";
import type { Profile } from "@/data/profile";

interface ProfileHeaderProps {
  profile: Profile;
}

export default function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative size-24 overflow-hidden rounded-full bg-gradient-to-br from-emerald-400 to-green-700 shadow-md ring-4 ring-white sm:size-28 dark:ring-neutral-900">
        {profile.image ? (
          <Image
            src={profile.image}
            alt={`${profile.name} 프로필 사진`}
            fill
            sizes="112px"
            className="object-cover"
            priority
            unoptimized={profile.image.endsWith(".svg")}
          />
        ) : (
          <span
            aria-label={`${profile.name} 프로필`}
            className="flex size-full items-center justify-center text-4xl font-bold text-white"
          >
            {profile.name.charAt(0)}
          </span>
        )}
      </div>

      <h1 className="mt-5 text-2xl font-bold tracking-tight">{profile.name}</h1>
      <p className="mt-2 text-base text-neutral-600 dark:text-neutral-400">
        {profile.bio}
      </p>
    </header>
  );
}
