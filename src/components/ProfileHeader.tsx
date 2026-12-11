import Image from "next/image";
import type { Profile } from "@/data/profile";

interface ProfileHeaderProps {
  profile: Profile;
}

export default function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative size-32 rounded-full bg-white p-1.5 shadow-[0_2px_6px_rgba(122,72,40,0.10),0_18px_40px_-10px_rgba(122,72,40,0.35)] sm:size-36">
        <div className="relative size-full overflow-hidden rounded-full bg-gradient-to-br from-orange-200 to-orange-400">
          {profile.image ? (
            <Image
              src={profile.image}
              alt={`${profile.name} 프로필 사진`}
              fill
              sizes="144px"
              className="object-cover"
              priority
              unoptimized={profile.image.endsWith(".svg")}
            />
          ) : (
            <span
              aria-label={`${profile.name} 프로필`}
              className="flex size-full items-center justify-center text-5xl font-bold text-white"
            >
              {profile.name.charAt(0)}
            </span>
          )}
          {/* 안쪽 음영으로 살짝 볼록한 느낌 */}
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full shadow-[inset_0_-6px_14px_rgba(122,72,40,0.14),inset_0_0_0_1px_rgba(122,72,40,0.06)]"
          />
        </div>
      </div>

      <h1 className="mt-7 text-[1.75rem] leading-tight font-bold tracking-tight">
        {profile.name}
      </h1>
      <p className="mt-2.5 text-[0.9375rem] leading-relaxed break-keep text-muted">
        {profile.bio}
      </p>
    </header>
  );
}
