/** @format */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUK_LIST, formatRupiah, type SpesifikasiProduk } from "@/lib/data";
import RekomendasiUkuran from "@/components/pelanggan/RekomendasiUkuran";

function getSpesifikasiDefault(kategori: string): SpesifikasiProduk {
  if (kategori === "sepatu") {
    return {
      bahan: "Upper Mesh / Canvas + Outsole Karet",
      fit: "True to Size",
      ukuranTersedia: ["39", "40", "41", "42", "43"],
      panduanUkuran: [
        { ukuran: "39", minBb: 45, maxBb: 58, minTb: 155, maxTb: 168 },
        { ukuran: "40", minBb: 55, maxBb: 66, minTb: 160, maxTb: 173 },
        { ukuran: "41", minBb: 62, maxBb: 74, minTb: 165, maxTb: 178 },
        { ukuran: "42", minBb: 70, maxBb: 85, minTb: 170, maxTb: 185 },
        { ukuran: "43", minBb: 80, maxBb: 100, minTb: 175, maxTb: 192 },
      ],
      perawatan:
        "Bersihkan noda dengan sikat lembut & kain lembap, jemur teduh.",
    };
  }

  return {
    bahan: "Katun / Twill Pilihan UMKM",
    gramasi: "Standar Harian",
    fit: "Regular / Relaxed Fit",
    ukuranTersedia: ["S", "M", "L", "XL"],
    panduanUkuran: [
      { ukuran: "S", minBb: 45, maxBb: 57, minTb: 155, maxTb: 165 },
      { ukuran: "M", minBb: 58, maxBb: 68, minTb: 163, maxTb: 173 },
      { ukuran: "L", minBb: 69, maxBb: 80, minTb: 170, maxTb: 180 },
      { ukuran: "XL", minBb: 81, maxBb: 98, minTb: 175, maxTb: 190 },
    ],
    perawatan: "Cuci dengan suhu normal dan setrika suhu sedang.",
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const produk = PRODUK_LIST.find((item) => item.id === id);

  if (!produk) {
    return {
      title: "Produk Tidak Ditemukan | FERDINAN",
      description: "Produk yang kamu cari tidak tersedia di katalog FERDINAN.",
    };
  }

  return {
    title: `${produk.nama} | FERDINAN`,
    description: `${produk.deskripsi} Detail bahan, ukuran, dan rekomendasi size.`,
  };
}

export default async function ProdukDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const produk = PRODUK_LIST.find((item) => item.id === id);

  if (!produk) {
    notFound();
  }

  const spek = produk.spesifikasi ?? getSpesifikasiDefault(produk.kategori);
  const mediaSrc = produk.gambarPolos || produk.gambar;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-6 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
        <Link href="/" className="hover:text-amber-500">
          Beranda
        </Link>
        <span>/</span>
        <Link href="/kategori" className="hover:text-amber-500">
          Kategori
        </Link>
        <span>/</span>
        <span className="text-zinc-900 dark:text-zinc-200">{produk.nama}</span>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
          <img
            src={mediaSrc}
            alt={produk.nama}
            className="aspect-[4/5] h-full w-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
              {produk.kategori} • Stok {produk.stok}
            </p>
            <h1 className="mt-1.5 text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">
              {produk.nama}
            </h1>
            <p className="mt-2 text-xl font-bold text-amber-600 dark:text-amber-400">
              {formatRupiah(produk.harga)}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {produk.deskripsi}
            </p>
          </div>

          {/* Detail Bahan & Ukuran (khusus halaman [id]) */}
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
              Spesifikasi Bahan &amp; Ukuran
            </h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-500">Bahan</dt>
                <dd className="text-right font-medium text-zinc-900 dark:text-zinc-100">
                  {spek.bahan}
                </dd>
              </div>
              {spek.gramasi && (
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500">Gramasi</dt>
                  <dd className="font-medium text-zinc-900 dark:text-zinc-100">
                    {spek.gramasi}
                  </dd>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-500">Cutting / Fit</dt>
                <dd className="font-medium text-zinc-900 dark:text-zinc-100">
                  {spek.fit}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-500">Ukuran Tersedia</dt>
                <dd className="font-medium text-amber-600 dark:text-amber-400">
                  {spek.ukuranTersedia.join(", ")}
                </dd>
              </div>
            </dl>
            <p className="mt-3 border-t border-zinc-200 pt-3 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              Perawatan: {spek.perawatan}
            </p>
          </div>

          <RekomendasiUkuran spesifikasi={spek} />

          {/* Tabel Panduan Ukuran */}
          <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                <tr>
                  <th className="px-4 py-2.5">Ukuran</th>
                  <th className="px-4 py-2.5">Rentang BB</th>
                  <th className="px-4 py-2.5">Rentang TB</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {spek.panduanUkuran.map((row) => (
                  <tr key={row.ukuran}>
                    <td className="px-4 py-2 font-semibold">{row.ukuran}</td>
                    <td className="px-4 py-2">
                      {row.minBb} – {row.maxBb} kg
                    </td>
                    <td className="px-4 py-2">
                      {row.minTb} – {row.maxTb} cm
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={`/pesanan?produk=${encodeURIComponent(produk.id)}`}
              className="flex-1 rounded-md bg-amber-500 px-5 py-3 text-center text-sm font-semibold text-zinc-950 transition hover:bg-amber-400">
              Pesan Produk Ini
            </Link>
            <Link
              href="/kategori"
              className="rounded-md border border-zinc-300 px-5 py-3 text-sm font-medium text-zinc-800 transition hover:border-amber-500 dark:border-zinc-700 dark:text-zinc-200">
              Kembali ke Katalog
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
