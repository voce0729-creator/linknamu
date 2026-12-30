import Image from "next/image";
import { profile } from "@/data/profile";

export default function ProfileHeader() {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.image}
        alt={`${profile.name} 프로필 사진`}
        width={112}
        height={112}
        priority
        className="h-28 w-28 rounded-full object-cover shadow-[0_18px_36px_-14px_rgb(150_85_50/0.5),0_4px_10px_-4px_rgb(150_85_50/0.25)] ring-4 ring-white/80 dark:shadow-[0_18px_36px_-12px_rgb(0_0_0/0.7)] dark:ring-white/10"
      />
      <h1 className="mt-6 text-[1.625rem] font-bold leading-tight tracking-tight">{profile.name}</h1>
      <p className="mt-2.5 text-balance break-keep text-[0.9375rem] leading-relaxed text-stone-600 dark:text-stone-300">{profile.bio}</p>
    </header>
  );
}
