import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-md px-6 pb-16 pt-5 sm:pb-24 sm:pt-12">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>
      <ProfileHeader />
      <div className="mt-10 sm:mt-12">
        <LinkList />
      </div>
    </main>
  );
}
