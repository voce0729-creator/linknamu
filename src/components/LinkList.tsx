import LinkCard from "@/components/LinkCard";
import { links } from "@/data/profile";

export default function LinkList() {
  return (
    <nav aria-label="링크 목록">
      <ul className="space-y-4 sm:space-y-5">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
