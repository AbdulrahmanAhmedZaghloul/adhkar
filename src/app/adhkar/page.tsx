"use client";

import { useEffect, useRef, useState } from "react";
import { SearchableSelect } from "@/components/SearchableSelect";

type Item = { id: string; text: string; repeat: number };

async function fetchAdhkarSections() {
  const res = await fetch("/api/adhkar", { cache: "no-store" });
  if (!res.ok) throw new Error("failed");
  return (await res.json()) as { sections: string[] };
}

async function fetchAdhkarBySection(section: string) {
  const res = await fetch(`/api/adhkar?section=${encodeURIComponent(section)}`, { cache: "no-store" });
  if (!res.ok) throw new Error("failed");
  return (await res.json()) as { items: Item[] };
}

export default function AdhkarPage() {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [sections, setSections] = useState<string[] | null>(null);
  const [selected, setSelected] = useState<string>("");
  const [items, setItems] = useState<Item[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const liveRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("adhkar-counts");
      if (saved) setCounts(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    fetchAdhkarSections()
      .then((data) => {
        setSections(data.sections);
        const preferred = data.sections.find((s) => s.includes("الصباح")) || data.sections[0] || "";
        setSelected(preferred);
        if (preferred) {
          return fetchAdhkarBySection(preferred).then((d) => setItems(d.items));
        }
      })
      .catch(() => setError("تعذر جلب البيانات"));
  }, []);

  useEffect(() => {
    if (!selected) return;
    fetchAdhkarBySection(selected)
      .then((d) => setItems(d.items))
      .catch(() => setError("تعذر جلب البيانات"));
  }, [selected]);

  useEffect(() => {
    try {
      localStorage.setItem("adhkar-counts", JSON.stringify(counts));
    } catch {}
  }, [counts]);

  const increment = (id: string) =>
    setCounts((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const reset = (id: string) =>
    setCounts((c) => ({ ...c, [id]: 0 }));

  const Section = ({ title, items }: { title: string; items: Item[] }) => (
    <section className="mb-8">
      <h2 className="text-xl font-semibold my-4">{title}</h2>
      <div className="grid gap-4">
        {items.map((zk) => {
          const value = counts[zk.id] ?? 0;
          const remaining = Math.max(zk.repeat - value, 0);
          return (
            <div key={zk.id} className="border rounded-lg p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="leading-8 whitespace-pre-wrap">{zk.text}</p>
                  <p className="text-sm text-gray-600 mt-1">التكرار: {zk.repeat}</p>
                </div>
                <div className="text-center min-w-20">
                  <div className="text-2xl font-bold">{value}</div>
                  <div className="text-xs text-gray-600">المتبقي: {remaining}</div>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <button className="px-4 h-12 rounded-lg bg-black text-white" onClick={() => increment(zk.id)}>
                  تسبيح
                </button>
                <button className="px-4 h-10 rounded-lg border" onClick={() => reset(zk.id)}>
                  تصفير
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );

  return (
    <main className="min-h-screen p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">الأذكار</h1>
      {error && <p className="text-red-600 mb-4">{error}</p>}
      <div className="mb-2 max-w-md">
        <SearchableSelect
          options={(sections ?? []).map((s) => ({ value: s, label: s }))}
          value={selected}
          onChange={setSelected}
          placeholder="اختر قسم الأذكار"
          searchablePlaceholder="ابحث في الأقسام"
        />
      </div>
      <p ref={liveRef} className="sr-only" aria-live="polite" />
      {!items ? <p>جارٍ التحميل...</p> : <Section title={selected || ""} items={items} />}
    </main>
  );
}


