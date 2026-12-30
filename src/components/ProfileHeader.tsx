import Image from "next/image";
import { profile } from "@/data/profile";

export default function ProfileHeader() {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.image}
        alt={`${profile.name} 프로필 사진`}
        width={96}
        height={96}
        priority
        className="h-24 w-24 rounded-full object-cover"
      />
      <h1 className="mt-4 text-2xl font-bold">{profile.name}</h1>
      <p className="mt-1 text-stone-600 dark:text-stone-400">{profile.bio}</p>
    </header>
  );
}
