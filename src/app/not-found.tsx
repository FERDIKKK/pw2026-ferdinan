/** @format */

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-sm font-semibold tracking-widest text-amber-500">
        404
      </p>
      <h1 className="mt-2 text-2xl font-bold text-white">
        Halaman atau Produk Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm text-zinc-400">
        Maaf, data yang kamu cari tidak tersedia atau sudah dipindahkan.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200">
        Kembali ke Beranda
      </Link>
    </div>
  );
}
