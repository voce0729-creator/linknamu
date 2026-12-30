"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import { links } from "@/data/profile";
import type { ClickCounts } from "@/lib/clicks";

export default function LinkList() {
  const [counts, setCounts] = useState<ClickCounts>({});

  useEffect(() => {
    const controller = new AbortController();

    async function loadCounts() {
      try {
        const response = await fetch("/api/clicks", {
          signal: controller.signal,
        });
        if (!response.ok) return;
        const loaded: ClickCounts = await response.json();
        // 응답 전에 누른 클릭이 화면에서 사라지지 않도록 큰 값을 씁니다.
        setCounts((current) =>
          Object.fromEntries(
            Object.entries(loaded).map(([id, count]) => [
              id,
              Math.max(count, current[id] ?? 0),
            ]),
          ),
        );
      } catch {
        // 불러오지 못해도 링크는 그대로 쓸 수 있으므로 0회로 둡니다.
      }
    }

    loadCounts();
    return () => controller.abort();
  }, []);

  // sendBeacon은 페이지를 떠나도 전송되므로 링크 이동을 지연시키지 않습니다.
  const recordClick = (id: string) => {
    const queued = navigator.sendBeacon(
      `/api/clicks/${encodeURIComponent(id)}`,
    );
    if (queued) {
      setCounts((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));
    }
  };

  return (
    <nav aria-label="링크 목록">
      <ul className="space-y-4 sm:space-y-5">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard
              link={link}
              count={counts[link.id] ?? 0}
              onRecordClick={() => recordClick(link.id)}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}
