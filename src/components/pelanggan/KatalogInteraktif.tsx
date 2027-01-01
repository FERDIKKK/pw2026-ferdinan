/** @format */

"use client";

import { useState } from "react";
import { type Produk, formatRupiah } from "@/lib/data";
import ProdukModal3D from "./ProdukModal3D";

export default function KatalogInteraktif({
  items,
  columnsClass = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
}: {
  items: Produk[];
  columnsClass?: string;
}) {
  const [terpilih, setTerpilih] = useState<Produk | null>(null);

  return (
    <>
      <div className={`grid gap-5 ${columnsClass}`}>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTerpilih(item)}
            className="group overflow-hidden rounded-lg border border-zinc-200 bg-white text-left transition hover:border-amber-500/70 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600">
            <div className="aspect-[4/5] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
              <img
                src={item.gambarPolos || item.gambar}
                alt={item.nama}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <p className="text-[11px] uppercase tracking-wider text-zinc-500">
                {item.kategori}
              </p>
              <h3 className="mt-1 text-sm font-medium text-zinc-900 dark:text-white">
                {item.nama}
              </h3>
              <p className="mt-2 text-sm font-semibold text-amber-600 dark:text-amber-400">
                {formatRupiah(item.harga)}
              </p>
            </div>
          </button>
        ))}
      </div>

      <ProdukModal3D produk={terpilih} onClose={() => setTerpilih(null)} />
    </>
  );
}
