/** @format */

"use client";

import { useMemo, useState } from "react";
import type { SpesifikasiProduk } from "@/lib/data";

export default function RekomendasiUkuran({
  spesifikasi,
}: {
  spesifikasi: SpesifikasiProduk;
}) {
  const [bb, setBb] = useState<string>("70");
  const [tb, setTb] = useState<string>("175");

  const hasil = useMemo(() => {
    const berat = Number(bb);
    const tinggi = Number(tb);

    if (!berat || !tinggi || berat <= 0 || tinggi <= 0) {
      return {
        ukuran: spesifikasi.ukuranTersedia[1] ?? "M",
        catatan: "Masukkan berat dan tinggi badan yang valid untuk kalkulasi.",
      };
    }

    const cocok = spesifikasi.panduanUkuran.find(
      (row) =>
        berat >= row.minBb &&
        berat <= row.maxBb &&
        tinggi >= row.minTb &&
        tinggi <= row.maxTb,
    );

    if (cocok) {
      return {
        ukuran: cocok.ukuran,
        catatan: `Cocok untuk rentang BB ${cocok.minBb}-${cocok.maxBb} kg & TB ${cocok.minTb}-${cocok.maxTb} cm.`,
      };
    }

    // Fallback berbasis berat badan terdekat
    const terdekat = [...spesifikasi.panduanUkuran].sort(
      (a, b) =>
        Math.abs((a.minBb + a.maxBb) / 2 - berat) -
        Math.abs((b.minBb + b.maxBb) / 2 - berat),
    )[0];

    return {
      ukuran: terdekat?.ukuran ?? "L",
      catatan:
        "Di luar rentang standar pas; perkiraan terdekat berdasarkan berat badan (pertimbangkan naik 1 size jika ingin longgar).",
    };
  }, [bb, tb, spesifikasi]);

  return (
    <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold text-zinc-900 dark:text-white">
          Rekomendasi Ukuran (BB &amp; TB)
        </h2>
        <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-zinc-950">
          Saran: {hasil.ukuran}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
          Berat Badan (kg)
          <input
            type="number"
            min={20}
            max={200}
            value={bb}
            onChange={(e) => setBb(e.target.value)}
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
          />
        </label>

        <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
          Tinggi Badan (cm)
          <input
            type="number"
            min={100}
            max={230}
            value={tb}
            onChange={(e) => setTb(e.target.value)}
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
          />
        </label>
      </div>

      <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">
        {hasil.catatan}
      </p>
    </div>
  );
}
