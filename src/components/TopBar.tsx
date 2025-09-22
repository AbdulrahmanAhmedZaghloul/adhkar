"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

function getInitialTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  const stored = localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") return stored;
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

export function TopBar() {
  const router = useRouter();
  const pathname = usePathname();
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme());

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <header className="sticky top-0 z-40 shadow-2xs  bg-background/80 backdrop-blur">
      <div className="max-w-4xl mx-auto flex items-center justify-between p-3 gap-3">
        <div className="flex items-center gap-2">
        {pathname !== "/" && (
          <button
            className="px-3 h-10 border-none cursor-pointer inline-flex items-center gap-2"
            onClick={() => router.back()}
            aria-label="رجوع"
            title="رجوع"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M15 6L9 12L15 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="sr-only">رجوع</span>
          </button>
        )}
       
        </div>
        <div className="flex items-center gap-2">
          <button
            className="px-3 h-10 border-none cursor-pointer inline-flex items-center gap-2"
            onClick={() => setTheme(t => (t === "light" ? "dark" : "light"))}
            aria-label="تبديل الثيم"
            title="تبديل الثيم"
          >
            {theme === "light" ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M12 3V5M12 19V21M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M1 12H3M21 12H23M4.22 19.78L5.64 18.36M18.36 5.64L19.78 4.22M12 8A4 4 0 1 1 12 16A4 4 0 1 1 12 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
            <span className="sr-only">تبديل الثيم</span>
          </button>
        </div>
      </div>
    </header>
  );
}


