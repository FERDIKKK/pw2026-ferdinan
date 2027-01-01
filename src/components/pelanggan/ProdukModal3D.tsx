/** @format */

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useKeranjang } from "@/context/KeranjangContext";
import {
  UKURAN_PRODUK,
  type Produk,
  type UkuranProduk,
  formatRupiah,
} from "@/lib/data";

export default function ProdukModal3D({
  produk,
  onClose,
}: {
  produk: Produk | null;
  onClose: () => void;
}) {
  const { tambahKeKeranjang } = useKeranjang();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [mode3D, setMode3D] = useState(true);
  const [ukuranDipilih, setUkuranDipilih] = useState<UkuranProduk>("L");

  useEffect(() => {
    setUkuranDipilih("L");
  }, [produk?.id]);

  useEffect(() => {
    if (!produk) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [produk, onClose]);

  if (!produk) return null;

  const mediaSrc = produk.gambarPolos || produk.gambar;
  const jumlahUkuran =
    produk.spesifikasi?.ukuranTersedia.length ??
    (produk.kategori === "sepatu" ? 5 : 4);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!mode3D) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 24, ry: px * 24 });
  }

  function resetTilt() {
    setTilt({ rx: 0, ry: 0 });
  }

  function handleTambahKeranjang() {
    if (!produk) return;
    tambahKeKeranjang(produk, ukuranDipilih, 1);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={produk.nama}>
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
        onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pop-up"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 bg-white/90 text-sm font-bold text-zinc-800 transition hover:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-100">
          ✕
        </button>

        <div className="grid gap-6 p-6 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <div
              onMouseMove={handleMove}
              onMouseLeave={resetTilt}
              className="flex aspect-square items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 p-6 dark:border-zinc-800 dark:bg-zinc-900"
              style={{ perspective: "900px" }}>
              <div
                className="relative flex h-full w-full items-center justify-center transition-transform duration-150 ease-out"
                style={{
                  transform:
                    mode3D ?
                      `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.04)`
                    : "none",
                  transformStyle: "preserve-3d",
                }}>
                <img
                  src={mediaSrc}
                  alt={produk.nama}
                  className="max-h-full max-w-full object-contain drop-shadow-[0_20px_25px_rgba(0,0,0,0.35)]"
                  style={{ transform: mode3D ? "translateZ(28px)" : "none" }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-500 dark:text-zinc-400">
                Gerakkan kursor untuk efek 3D
              </span>
              <button
                type="button"
                onClick={() => {
                  setMode3D((prev) => !prev);
                  resetTilt();
                }}
                className="rounded-md border border-zinc-300 px-2.5 py-1 font-medium text-zinc-800 hover:border-amber-500 dark:border-zinc-700 dark:text-zinc-200">
                {mode3D ? "Matikan 3D" : "Aktifkan 3D"}
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                {produk.kategori}
              </p>
              <h2 className="mt-1.5 text-2xl font-bold text-zinc-900 dark:text-white">
                {produk.nama}
              </h2>
              <p className="mt-2 text-xl font-bold text-amber-600 dark:text-amber-400">
                {formatRupiah(produk.harga)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {produk.deskripsi ||
                  "Produk fashion UMKM FERDINAN dengan bahan nyaman untuk pemakaian harian."}
              </p>

              <div className="mt-3 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400">
                Stok{" "}
                <span className="font-semibold text-zinc-900 dark:text-white">
                  {produk.stok}
                </span>{" "}
                •{" "}
                <span className="font-semibold text-zinc-900 dark:text-white">
                  {jumlahUkuran}
                </span>{" "}
                pilihan ukuran.
              </div>

              <div className="mt-3">
                <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  Ukuran (jika ingin simpan ke keranjang):
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {UKURAN_PRODUK.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setUkuranDipilih(sz)}
                      className={`rounded border px-2.5 py-1 text-xs font-semibold transition ${
                        ukuranDipilih === sz ?
                          "border-amber-500 bg-amber-500 text-zinc-950"
                        : "border-zinc-300 text-zinc-700 hover:border-amber-500 dark:border-zinc-700 dark:text-zinc-300"
                      }`}>
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={handleTambahKeranjang}
                className="w-full rounded-md border border-amber-500/70 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-700 transition hover:bg-amber-500/20 dark:text-amber-300">
                Masukkan Keranjang
              </button>

              <div className="flex flex-wrap gap-2.5">
                <Link
                  href={`/pesanan?produk=${encodeURIComponent(produk.id)}&ukuran=${ukuranDipilih}`}
                  onClick={onClose}
                  className="flex-1 rounded-md bg-amber-500 px-4 py-2.5 text-center text-sm font-semibold text-zinc-950 transition hover:bg-amber-400">
                  Pesan Sekarang
                </Link>
                <Link
                  href={`/produk/${produk.id}`}
                  onClick={onClose}
                  className="rounded-md border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-800 transition hover:border-amber-500 dark:border-zinc-700 dark:text-zinc-200">
                  Detail Produk
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
