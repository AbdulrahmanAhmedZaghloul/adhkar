"use client";

import { useEffect, useMemo, useState } from "react";

type Option = { value: string; label: string };

export function SearchableSelect({
  options,
  value,
  onChange,
  placeholder = "اختر...",
  searchablePlaceholder = "ابحث...",
}: {
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  searchablePlaceholder?: string;
}) {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");

  useEffect(() => {
    const id = setTimeout(() => setDebounced(query), 200);
    return () => clearTimeout(id);
  }, [query]);

  const filtered = useMemo(() => {
    const q = debounced.trim();
    if (!q) return options;
    return options.filter((o) => o.label.includes(q) || o.value.includes(q));
  }, [options, debounced]);

  return (
    <div className="grid gap-2">
 
      <select
        className=" border rounded-lg px-3 py-2 "
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="اختيار"
      >
        <option value="" className="text-gray-800">{placeholder}</option>
        {filtered.length === 0 ? (
          <option className="text-gray-800" value="" disabled>
            لا توجد نتائج
          </option>
        ) : (
          filtered.map((o) => (
            <option className="text-gray-800" key={o.value} value={o.value}>
              {o.label}
            </option>
          ))
        )}
      </select>
    </div>
  );
}


