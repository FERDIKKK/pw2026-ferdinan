/** @format */

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Kenali profil, visi, keunggulan, kategori produk, dan kontak toko fashion UMKM FERDINAN.",
};

const KEUNGGULAN = [
  {
    judul: "Bebas Lihat Katalog",
    deskripsi:
      "Jelajahi seluruh koleksi baju, celana, jaket, dan sepatu tanpa perlu login terlebih dahulu.",
  },
  {
    judul: "Kualitas Terkurasi",
    deskripsi:
      "Dipilih untuk kenyamanan aktivitas harian, kuliah, kerja santai, hingga acara semi-formal.",
  },
  {
    judul: "Pembayaran Fleksibel",
    deskripsi:
      "Mendukung metode Transfer Bank (TF) maupun Bayar di Tempat (CASH) sesuai kebutuhan.",
  },
  {
    judul: "Proses Pesanan Ringkas",
    deskripsi:
      "Alur pemesanan jelas dan mudah dipantau hingga barang dikirim ke alamat tujuan.",
  },
];

const KATEGORI_UTAMA = [
  { nama: "Baju", catatan: "Kaos, kemeja, dan atasan harian" },
  { nama: "Celana", catatan: "Chino, cargo, dan potongan kasual" },
  { nama: "Jaket", catatan: "Outerwear ringan untuk cuaca sejuk" },
  { nama: "Sepatu", catatan: "Sneakers dan alas kaki serbaguna" },
];

export default function TentangPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* 1. Header & Logo Brand */}
      <div className="grid items-center gap-8 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950 sm:p-10 md:grid-cols-[240px_1fr]">
        <div className="mx-auto flex h-52 w-52 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-[#0b0b0c] p-3 dark:border-zinc-800">
          <img
            src="/logo-ferdinan.jpeg"
            alt="Logo FERDINAN Fashion UMKM"
            className="h-full w-full object-contain"
          />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-500">
            Profil UMKM Fashion
          </p>
          <h1 className="mt-2 text-3xl font-bold text-zinc-900 dark:text-white sm:text-4xl">
            Tentang FERDINAN
          </h1>
          <p className="mt-2 text-sm font-medium text-amber-600 dark:text-amber-400">
            Gaya Harian Simpel &amp; Berkualitas dari UMKM Lokal
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
            FERDINAN adalah marketplace fashion UMKM lokal yang menghadirkan
            pilihan outfit harian dengan sentuhan santai, sporty, casual, dan
            elegan. Kami merancang pengalaman belanja yang ringan agar siapa
            saja bisa menemukan pakaian andalan tanpa ribet.
          </p>
        </div>
      </div>

      {/* 2. Cerita Singkat & Misi */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Cerita Kami
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Berangkat dari kebutuhan pakaian sehari-hari yang nyaman dipakai
            dari pagi sampai malam, FERDINAN membangun katalog yang fokus pada
            fungsi, potongan rapi, dan harga yang tetap masuk akal untuk
            kalangan muda maupun pekerja.
          </p>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Misi Toko
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Menyediakan produk fashion lokal yang konsisten kualitasnya,
            transparan dalam informasi stok dan pembayaran, serta memberikan
            pelayanan yang cepat dan ramah.
          </p>
        </div>
      </div>

      {/* 3. Keunggulan Belanja */}
      <div className="mt-12">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
          Keunggulan Belanja di FERDINAN
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KEUNGGULAN.map((item) => (
            <div
              key={item.judul}
              className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
              <h3 className="text-sm font-semibold text-amber-600 dark:text-amber-400">
                {item.judul}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.deskripsi}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Kategori Produk Utama */}
      <div className="mt-12 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
              Kategori Produk Utama
            </h2>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              Empat lini utama yang paling sering dicari pelanggan.
            </p>
          </div>
          <Link
            href="/kategori"
            className="text-xs font-semibold text-amber-600 hover:underline dark:text-amber-400">
            Buka Katalog Lengkap →
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KATEGORI_UTAMA.map((kat) => (
            <Link
              key={kat.nama}
              href={`/kategori?kategori=${encodeURIComponent(kat.nama)}`}
              className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 transition hover:border-amber-500/60 dark:border-zinc-800 dark:bg-[#0b0b0c]">
              <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                {kat.nama}
              </p>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                {kat.catatan}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* 5. Info Kontak & Jam Operasional */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Kontak &amp; Area Layanan
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <li>
              <span className="font-medium text-zinc-900 dark:text-zinc-200">
                Area Pengiriman:
              </span>{" "}
              Bandung &amp; sekitarnya, serta pengiriman ke seluruh Indonesia.
            </li>
            <li>
              <span className="font-medium text-zinc-900 dark:text-zinc-200">
                Email Resmi:
              </span>{" "}
              cs@ferdinan-store.id
            </li>
            <li>
              <span className="font-medium text-zinc-900 dark:text-zinc-200">
                Media Sosial:
              </span>{" "}
              @ferdinan.id
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Jam Operasional
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <li>
              <span className="font-medium text-zinc-900 dark:text-zinc-200">
                Senin – Sabtu:
              </span>{" "}
              09.00 – 20.00 WIB
            </li>
            <li>
              <span className="font-medium text-zinc-900 dark:text-zinc-200">
                Minggu &amp; Libur Nasional:
              </span>{" "}
              Slow response (pesanan tetap bisa masuk)
            </li>
          </ul>
        </div>
      </div>

      {/* 6. Tombol Ajakan (CTA) */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-amber-500/40 bg-amber-50 p-6 dark:border-amber-500/30 dark:bg-amber-500/10">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Siap melengkapi outfit harianmu?
          </h2>
          <p className="text-xs text-zinc-700 dark:text-zinc-300 sm:text-sm">
            Cek katalog terbaru atau langsung buat pesananmu sekarang.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/kategori"
            className="rounded-md bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400">
            Lihat Koleksi Produk
          </Link>
          <Link
            href="/pesanan"
            className="rounded-md border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition hover:border-amber-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white">
            Mulai Pesan
          </Link>
        </div>
      </div>
    </section>
  );
}
