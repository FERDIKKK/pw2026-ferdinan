/** @format */

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PRODUK_LIST, formatRupiah } from "@/lib/data";

const KATEGORI_FILTER = [
  "Semua Produk",
  "Baju / Kaos & Kemeja",
  "Celana",
  "Jaket",
  "Sepatu",
];

export default function KategoriPage() {
  const [kategoriAktif, setKategoriAktif] = useState("Semua Produk");
  const [cari, setCari] = useState("");

  const hasil = useMemo(() => {
    return PRODUK_LIST.filter((item) => {
      const cocokKategori =
        kategoriAktif === "Semua Produk" ||
        item.kategori
          .toLowerCase()
          .includes(kategoriAktif.split(" ")[0].toLowerCase());
      const cocokNama = item.nama.toLowerCase().includes(cari.toLowerCase());
      return cocokKategori && cocokNama;
    });
  }, [kategoriAktif, cari]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">
          Katalog Produk
        </h1>
        <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
          Pilih kategori (baju, celana, jaket, sepatu) atau cari nama barang
          langsung.
        </p>
      </div>

      {/* Filter & Search */}
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {KATEGORI_FILTER.map((kat) => {
            const aktif = kategoriAktif === kat;
            return (
              <button
                key={kat}
                type="button"
                onClick={() => setKategoriAktif(kat)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  aktif ?
                    "bg-amber-500 text-zinc-950"
                  : "border border-zinc-300 bg-white text-zinc-800 hover:border-amber-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600"
                }`}>
                {kat}
              </button>
            );
          })}
        </div>

        <input
          type="text"
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          placeholder="Cari nama produk..."
          className="w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-amber-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500 md:w-64"
        />
      </div>

      {/* Daftar Produk */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {hasil.map((item) => (
          <Link
            key={item.id}
            href={`/produk/${item.id}`}
            className="group overflow-hidden rounded-lg border border-zinc-200 bg-white transition hover:border-amber-500/70 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600">
            <div className="aspect-[4/5] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
              <img
                src={item.gambar}
                alt={item.nama}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <p className="text-[11px] uppercase tracking-wider text-zinc-500">
                {item.kategori}
              </p>
              <h2 className="mt-1 text-sm font-medium text-zinc-900 dark:text-white">
                {item.nama}
              </h2>
              <p className="mt-2 text-sm font-semibold text-amber-600 dark:text-amber-400">
                {formatRupiah(item.harga)}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {hasil.length === 0 && (
        <p className="mt-8 rounded-lg border border-zinc-200 bg-white p-6 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
          Produk tidak ditemukan. Coba kata kunci atau kategori lain.
        </p>
      )}
    </section>
  );
}
