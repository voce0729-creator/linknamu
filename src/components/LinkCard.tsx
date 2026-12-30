"use client";

import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  // sendBeacon은 페이지를 떠나도 전송되므로 링크 이동을 지연시키지 않습니다.
  const recordClick = () => {
    navigator.sendBeacon(`/api/clicks/${encodeURIComponent(link.id)}`);
  };

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      onAuxClick={(event) => {
        if (event.button === 1) recordClick();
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
      <span aria-hidden="true" className="text-stone-400 transition-colors duration-300 group-hover:text-orange-700 dark:group-hover:text-orange-300">
        ↗
      </span>
    </a>
  );
}
