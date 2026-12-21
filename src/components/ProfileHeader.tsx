import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

// 사진 테두리: 왼쪽 위는 밝고 오른쪽 아래는 살구색인 그라데이션 링 + 아래로 떨어지는 부드러운 그림자로 입체감을 줍니다.
const frameClass =
  "rounded-full bg-linear-to-br from-white via-white/90 to-[#f3c9ad] p-[5px] shadow-[0_18px_40px_-12px_rgb(140_80_45/0.35),0_4px_12px_-4px_rgb(140_80_45/0.18)]";

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className={frameClass}>
        {image ? (
          <Image
            src={image}
            alt={`${name} 프로필 사진`}
            width={150}
            height={150}
            priority
            className="h-[150px] w-[150px] rounded-full bg-white object-cover shadow-[inset_0_0_0_1px_rgb(0_0_0/0.04)]"
          />
        ) : (
          <div
            aria-hidden
            className="flex h-[150px] w-[150px] items-center justify-center rounded-full bg-[#e9b896] text-5xl font-semibold text-white"
          >
            {name.charAt(0)}
          </div>
        )}
      </div>
      <h1 className="mt-6 text-[26px] leading-tight font-bold tracking-[-0.02em]">{name}</h1>
      <p className="mt-2 text-[15px] tracking-[-0.01em] text-muted">{bio}</p>
    </header>
  );
}
