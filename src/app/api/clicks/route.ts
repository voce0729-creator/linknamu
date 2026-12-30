import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import type { ClickCounts, ClickDoc } from "@/lib/clicks";
import { getDb } from "@/lib/mongodb";

export const runtime = "nodejs";

/** 모든 링크의 클릭 수를 한 번에 반환합니다. 기록이 없는 링크는 0입니다. */
export async function GET() {
  try {
    const db = await getDb();
    if (!db) {
      return NextResponse.json(
        { error: "MONGODB_URI is not configured" },
        { status: 503 },
      );
    }

    const docs = await db
      .collection<ClickDoc>("clicks")
      .find({ _id: { $in: links.map((link) => link.id) } })
      .toArray();

    const counts: ClickCounts = Object.fromEntries(
      links.map((link) => [link.id, 0]),
    );
    for (const doc of docs) counts[doc._id] = doc.count;

    return NextResponse.json(counts, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Failed to load clicks", error);
    return NextResponse.json(
      { error: "Failed to load clicks" },
      { status: 500 },
    );
  }
}
