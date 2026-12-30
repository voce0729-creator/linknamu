"use client";

import type { LinkItem } from "@/data/profile";

type LinkCardProps = {
  link: LinkItem;
  count: number;
  onRecordClick: () => void;
};

export default function LinkCard({
  link,
  count,
  onRecordClick,
}: LinkCardProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onRecordClick}
      onAuxClick={(event) => {
        if (event.button === 1) onRecordClick();
      }}
      className="glass glass-interactive group flex items-center justify-between gap-4 rounded-3xl px-6 py-5 hover:-translate-y-0.5 motion-reduce:transform-none"
    >
      <span className="min-w-0">
        <span className="block font-semibold tracking-tight">{link.title}</span>
        {link.description && (
          <span className="mt-1 block text-sm text-stone-600 dark:text-stone-300">
            {link.description}
          </span>
        )}
      </span>
      <span className="flex shrink-0 items-center gap-2.5">
        <span className="text-xs tabular-nums text-stone-600 dark:text-stone-300">
          <span className="sr-only">클릭 수 </span>
          {count.toLocaleString("ko-KR")}회
        </span>
        <span aria-hidden="true" className="text-stone-400 transition-colors duration-300 group-hover:text-orange-700 dark:group-hover:text-orange-300">
          ↗
        </span>
      </span>
    </a>
  );
}
