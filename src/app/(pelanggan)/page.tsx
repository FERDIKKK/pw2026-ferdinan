/** @format */

import Link from "next/link";
import { PRODUK_LIST } from "@/lib/data";
import KatalogInteraktif from "@/components/pelanggan/KatalogInteraktif";

export default function HomePage() {
  const unggulan = PRODUK_LIST.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-500">
            Koleksi UMKM Lokal
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-zinc-900 dark:text-white sm:text-5xl">
            Gaya Harian Simpel &amp; Berkualitas dari FERDINAN.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            Bebas lihat katalog baju, celana, jaket, dan sepatu tanpa perlu
            login. Daftar akun hanya saat kamu siap melakukan pemesanan.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/kategori"
              className="rounded-md bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400">
              Lihat Semua Produk
            </Link>
            <Link
              href="/tentang"
              className="rounded-md border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition hover:border-amber-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-500">
              Tentang Toko
            </Link>
          </div>
        </div>
      </section>

      {/* Produk Pilihan */}
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="mb-6 flex items-end justify-between border-b border-zinc-200 pb-3 dark:border-zinc-800">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Produk Pilihan
          </h2>
          <Link
            href="/kategori"
            className="text-xs font-semibold text-amber-600 hover:underline dark:text-amber-400">
            Jelajahi Kategori →
          </Link>
        </div>

        <KatalogInteraktif items={unggulan} />
      </section>
    </div>
  );
}
