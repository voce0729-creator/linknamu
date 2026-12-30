import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

export const runtime = "nodejs";

type ClickDoc = { _id: string; count: number; updatedAt: Date };

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  // 등록된 링크만 집계해 임의의 키가 DB에 쌓이지 않게 합니다.
  if (!links.some((link) => link.id === id)) {
    return NextResponse.json({ error: "Unknown link" }, { status: 404 });
  }

  try {
    const db = await getDb();
    if (!db) {
      return NextResponse.json(
        { error: "MONGODB_URI is not configured" },
        { status: 503 },
      );
    }

    await db
      .collection<ClickDoc>("clicks")
      .updateOne(
        { _id: id },
        { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
        { upsert: true },
      );
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("Failed to record click", error);
    return NextResponse.json(
      { error: "Failed to record click" },
      { status: 500 },
    );
  }
}
