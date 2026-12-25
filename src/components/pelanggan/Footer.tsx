/** @format */

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-zinc-800 bg-[#080809]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-bold tracking-[0.2em] text-white">FERDINAN</p>
          <p className="mt-1 text-xs text-zinc-500">
            Toko fashion UMKM: Baju, Celana, Jaket, dan Sepatu.
          </p>
        </div>
        <div className="flex flex-wrap gap-5 text-xs">
          <Link href="/" className="hover:text-white">
            Beranda
          </Link>
          <Link href="/kategori" className="hover:text-white">
            Kategori
          </Link>
          <Link href="/tentang" className="hover:text-white">
            Tentang
          </Link>
          <Link href="/login" className="hover:text-white">
            Login / Daftar
          </Link>
        </div>
        <p className="text-xs text-zinc-600">
          © {new Date().getFullYear()} FERDINAN Store.
        </p>
      </div>
    </footer>
  );
}
