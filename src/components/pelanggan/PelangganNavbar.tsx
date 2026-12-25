/** @format */

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MarqueeBanner from "./MarqueeBanner";

const NAV_ITEMS = [
  { href: "/", label: "Beranda" },
  { href: "/kategori", label: "Kategori" },
  { href: "/pesanan", label: "Pesanan" },
  { href: "/tentang", label: "Tentang" },
];

export default function PelangganNavbar() {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("ferdinan-theme");
    const dark = saved ? saved === "dark" : true;
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  function toggleTheme() {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    localStorage.setItem("ferdinan-theme", nextDark ? "dark" : "light");
  }

  return (
    <div className="sticky top-0 z-40 w-full border-b border-zinc-200 bg-white/95 backdrop-blur dark:border-zinc-800 dark:bg-[#0b0b0c]/95">
      <header>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link
            href="/"
            className="text-lg font-bold tracking-[0.2em] text-zinc-900 dark:text-white">
            FERDINAN
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {NAV_ITEMS.map((item) => {
              const aktif =
                item.href === "/" ?
                  pathname === "/"
                : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm transition ${
                    aktif ?
                      "font-semibold text-zinc-900 underline decoration-amber-500 underline-offset-8 dark:text-white"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark ? "Aktifkan tema terang" : "Aktifkan tema gelap"
              }
              title={isDark ? "Tema Terang" : "Tema Gelap"}
              className="flex h-9 w-9 items-center justify-center rounded-md border border-zinc-300 bg-zinc-100 text-zinc-800 transition hover:border-amber-500 hover:text-amber-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:text-amber-400">
              {isDark ?
                /* Ikon Matahari */
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              : /* Ikon Bulan */
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              }
            </button>

            <Link
              href="/login"
              className="rounded-md border border-zinc-300 bg-zinc-900 px-3.5 py-1.5 text-sm font-medium text-white transition hover:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:text-white">
              Login
            </Link>
          </div>
        </div>

        <nav className="flex gap-4 overflow-x-auto border-t border-zinc-200 px-4 py-2 dark:border-zinc-900 md:hidden">
          {NAV_ITEMS.map((item) => {
            const aktif =
              item.href === "/" ?
                pathname === "/"
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 text-xs ${
                  aktif ?
                    "font-semibold text-amber-600 dark:text-amber-400"
                  : "text-zinc-600 dark:text-zinc-400"
                }`}>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <MarqueeBanner />
    </div>
  );
}
