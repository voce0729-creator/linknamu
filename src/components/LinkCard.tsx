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
      className="flex items-center justify-between gap-4 rounded-xl border border-stone-200 bg-white px-5 py-4 transition-colors hover:border-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-stone-700 dark:bg-stone-800 dark:hover:border-emerald-400 dark:focus-visible:outline-emerald-400"
    >
      <span className="min-w-0">
        <span className="block font-semibold">{link.title}</span>
        {link.description && (
          <span className="mt-0.5 block text-sm text-stone-600 dark:text-stone-400">
            {link.description}
          </span>
        )}
      </span>
      <span aria-hidden="true" className="text-stone-400">
        ↗
      </span>
    </a>
  );
}
