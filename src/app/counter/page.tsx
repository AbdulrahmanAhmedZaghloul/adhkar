"use client";

import { useEffect, useState } from "react";

export default function CounterPage() {
  const storageKey = "dhikr-count";
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setCount(Number(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, String(count));
    } catch {}
  }, [count]);

  return (
    <main className="min-h-screen p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">عداد الذكر</h1>
      <div className="grid gap-4">
        <div className="text-center text-6xl font-bold select-none" aria-live="polite">
          {count}
        </div>
        <button className="h-24 sm:h-32 rounded-xl bg-black text-white text-2xl" onClick={() => setCount(c => c + 1)}>
          تسبيح (+1)
        </button>
        <div className="grid grid-cols-3 gap-3">
          <button className="h-12 rounded-lg border" onClick={() => setCount(c => (c + 10))}>+10</button>
          <button className="h-12 rounded-lg border" onClick={() => setCount(c => (c + 33))}>+33</button>
          <button className="h-12 rounded-lg border" onClick={() => setCount(c => Math.max(0, c - 1))}>-1</button>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-2">
          <button className="h-12 rounded-lg border" onClick={() => setCount(0)}>
            تصفير
          </button>
          <button className="h-12 rounded-lg border" onClick={() => navigator.vibrate?.(10)}>
            اهتزاز
          </button>
        </div>
        <div className="mt-6 grid gap-2">
          <label className="text-sm text-gray-700">إضافة مقدار مخصص</label>
          <div className="flex gap-2">
            <input
              type="number"
              className="border rounded-lg px-3 py-2 w-32"
              placeholder="مثلاً 33"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  const value = Number((e.target as HTMLInputElement).value || 0);
                  if (!Number.isNaN(value)) setCount(c => c + value);
                  (e.target as HTMLInputElement).value = "";
                }
              }}
            />
            <button
              className="rounded-lg border px-4"
              onClick={() => {
                const el = document.querySelector<HTMLInputElement>("input[type=number]");
                const value = Number(el?.value || 0);
                if (!Number.isNaN(value)) setCount(c => c + value);
                if (el) el.value = "";
              }}
            >
              إضافة
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}


