/** @format */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUK_LIST, formatRupiah } from "@/lib/data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const produk = PRODUK_LIST.find((p) => p.id === id);

  if (!produk) {
    return {
      title: "Produk Tidak Ditemukan",
      description: "Produk yang kamu cari tidak tersedia di toko FERDINAN.",
    };
  }

  return {
    title: produk.nama,
    description: produk.deskripsi,
  };
}

export default async function DetailProdukPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const produk = PRODUK_LIST.find((p) => p.id === id);

  if (!produk) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Link
        href="/kategori"
        className="text-xs text-zinc-400 transition hover:text-white">
        ← Kembali ke Kategori
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900">
          <img
            src={produk.gambar}
            alt={produk.nama}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <span className="w-fit rounded bg-zinc-900 px-2.5 py-1 text-xs uppercase tracking-wider text-amber-400">
            {produk.kategori}
          </span>
          <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            {produk.nama}
          </h1>
          <p className="mt-3 text-xl font-semibold text-amber-400">
            {formatRupiah(produk.harga)}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            {produk.deskripsi}
          </p>
          <p className="mt-4 text-xs text-zinc-500">
            Stok tersedia: {produk.stok} pcs
          </p>

          <div className="mt-7 space-y-3 rounded-lg border border-zinc-800 bg-zinc-950 p-4">
            <p className="text-xs text-zinc-400">
              Untuk memesan produk ini, silakan login atau registrasi terlebih
              dahulu.
            </p>
            <Link
              href={`/login?redirect=/pesanan?produk=${produk.id}`}
              className="block w-full rounded-md bg-amber-500 py-2.5 text-center text-sm font-semibold text-zinc-950 transition hover:bg-amber-400">
              Order Sekarang (Wajib Login)
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
