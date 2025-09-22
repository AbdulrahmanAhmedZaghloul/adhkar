import { NextResponse } from "next/server";
import { getAdhkarFromJson } from "@/lib/adkarData";

export async function GET(request: Request) {
  const all = getAdhkarFromJson();
  const sections = Array.from(new Set(all.map((i) => i.section)));

  const url = new URL(request.url);
  const section = url.searchParams.get("section");

  if (section) {
    const items = all.filter((i) => i.section === section);
    return NextResponse.json({ source: "حصن المسلم", sections, items });
  }

  // Backward compatibility fields
  const morning = all.filter((i) => i.section.includes("الصباح"));
  const evening = all.filter((i) => i.section.includes("المساء"));
  return NextResponse.json({ source: "حصن المسلم", sections, morning, evening });
}


