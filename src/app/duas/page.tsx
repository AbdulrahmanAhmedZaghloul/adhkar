"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SearchableSelect } from "@/components/SearchableSelect";
async function fetchDuas() {
  const res = await fetch("/api/duas", { cache: "no-store" });
  if (!res.ok) throw new Error("failed");
  return (await res.json()) as { categories: readonly string[]; items: { id: string; text: string; category: string }[] };
}

export default function DuasPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | "">("");
  const [categories, setCategories] = useState<readonly string[] | null>(null);
  const [items, setItems] = useState<{ id: string; text: string; category: string }[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const liveRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    fetchDuas()
      .then((data) => {
        setCategories(data.categories);
        setItems(data.items);
      })
      .catch(() => setError("تعذر جلب البيانات"));
  }, []);

  const filtered = useMemo(() => {
    const list = items ?? [];
    const q = query.trim();
    const result = list.filter((d) => {
      const byCat = category ? d.category === category : true;
      const byText = q ? d.text.includes(q) : true;
      return byCat && byText;
    });
    if (liveRef.current) {
      liveRef.current.textContent = `عدد النتائج: ${result.length}`;
    }
    return result;
  }, [items, query, category]);

  return (
    <main className="min-h-screen p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold my-6">كل الأدعية</h1>
      {error && <p className="text-red-600 mb-4">{error}</p>}
      <div className="grid sm:grid-cols-3 gap-3 my-2">
        <input
          className="border rounded-lg px-3 py-2 sm:col-span-2"
          placeholder="ابحث عن دعاء..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <SearchableSelect
          options={(categories ?? []).map((c) => ({ value: c, label: c }))}
          value={category}
          onChange={setCategory}
          placeholder="كل التصنيفات"
          searchablePlaceholder="ابحث في التصنيفات"
      
      />
      
      </div>


      <p ref={liveRef} className="sr-only" aria-live="polite" />
      {!items ? (
        <p>جارٍ التحميل...</p>
      ) : (
        <div className="grid gap-4 mt-6">
          {filtered.map((d) => {
            const q = query.trim();
            const text = !q ? (
              d.text
            ) : (
              <span
                dangerouslySetInnerHTML={{
                  __html: d.text.replaceAll(q, `<mark>${q}</mark>`),
                }}
              />
            );
            return (
              <article key={d.id} className="border rounded-lg p-4">
                <div className="text-sm text-gray-600 mb-1">{d.category}</div>
                <p className="leading-8 whitespace-pre-wrap">{text}</p>
              </article>
            );
          })}
          {filtered.length === 0 && (
            <p className="text-gray-600">لا توجد نتائج مطابقة.</p>
          )}
        </div>
      )}
    </main>
  );
}


