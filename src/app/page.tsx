import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-md px-4 pb-12 pt-4 sm:pt-10">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>
      <ProfileHeader />
      <div className="mt-8">
        <LinkList />
      </div>
    </main>
  );
}
