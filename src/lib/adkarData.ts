import fs from "fs";
import path from "path";

type RawEntry = {
  category: string;
  count: string;
  description: string;
  reference: string;
  content: string;
};

type AdkarJson = Record<string, RawEntry[]>;

export type UnifiedItem = {
  id: string;
  category: string;
  text: string;
  repeat: number;
  description?: string;
  reference?: string;
  group: "adhkar" | "duas";
  section: string; // key from JSON
};

export function readAdkarJson(): AdkarJson {
  const jsonPath = path.join(process.cwd(), "public", "adkar.json");
  const content = fs.readFileSync(jsonPath, "utf-8");
  return JSON.parse(content) as AdkarJson;
}

export function getAdhkarFromJson(): UnifiedItem[] {
  const data = readAdkarJson();
  const items: UnifiedItem[] = [];
  Object.entries(data).forEach(([section, entries]) => {
    if (!section.startsWith("أذكار")) return;
    entries.forEach((e, idx) => {
      items.push({
        id: `${section}-${idx}`,
        category: e.category,
        text: e.content,
        repeat: Number(e.count?.replace(/^0+/, "")) || 1,
        description: e.description || undefined,
        reference: e.reference || undefined,
        group: "adhkar",
        section,
      });
    });
  });
  return items;
}

export function getDuasFromJson(): UnifiedItem[] {
  const data = readAdkarJson();
  const items: UnifiedItem[] = [];
  Object.entries(data).forEach(([section, entries]) => {
    if (!section.startsWith("أدعية")) return;
    entries.forEach((e, idx) => {
      items.push({
        id: `${section}-${idx}`,
        category: section, // use section as category for duas
        text: e.content,
        repeat: Number(e.count?.replace(/^0+/, "")) || 1,
        description: e.description || undefined,
        reference: e.reference || undefined,
        group: "duas",
        section,
      });
    });
  });
  return items;
}


