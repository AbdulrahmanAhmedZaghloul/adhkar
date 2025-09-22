import { NextResponse } from "next/server";
import { getDuasFromJson } from "@/lib/adkarData";

export async function GET() {
  const items = getDuasFromJson();
  const categories = Array.from(new Set(items.map((i) => i.category)));
  return NextResponse.json({ source: "حصن المسلم", categories, items });
}


