/** @format */

"use client";

import Link from "next/link";
import { useKeranjang } from "@/context/KeranjangContext";
import { formatRupiah } from "@/lib/data";

export default function KeranjangDrawer() {
  const {
    items,
    totalItem,
    totalHarga,
    isOpen,
    tutupKeranjang,
    ubahQty,
    hapusItem,
    kosongkanKeranjang,
  } = useKeranjang();

  if (!isOpen) return null;

  const keranjangKosong = items.length === 0;
  const checkoutHref =
    keranjangKosong ? "/kategori" : "/pesanan?mode=keranjang";

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      onClick={tutupKeranjang}
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Belanja">
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-white text-zinc-900 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
        onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
          <div>
            <h2 className="text-base font-bold">Keranjang Belanja</h2>
            <p className="text-xs text-zinc-500">{totalItem} item tersimpan</p>
          </div>
          <button
            type="button"
            onClick={tutupKeranjang}
            aria-label="Tutup keranjang"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-300 text-xs font-bold dark:border-zinc-700">
            ✕
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {keranjangKosong ?
            <div className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500 dark:border-zinc-800">
              Keranjang masih kosong. Klik produk di Beranda atau Kategori lalu
              pilih <strong>Masukkan Keranjang</strong>.
            </div>
          : items.map((it) => (
              <div
                key={it.key}
                className="flex gap-3 rounded-xl border border-zinc-200 p-3 dark:border-zinc-800">
                <img
                  src={it.produk.gambarPolos || it.produk.gambar}
                  alt={it.produk.nama}
                  className="h-16 w-16 rounded-lg bg-zinc-100 object-cover dark:bg-zinc-900"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">
                    {it.produk.nama}
                  </p>
                  <p className="text-xs text-zinc-500">
                    Ukuran {it.ukuran} • {formatRupiah(it.produk.harga)}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => ubahQty(it.key, it.qty - 1)}
                      className="h-6 w-6 rounded border border-zinc-300 text-xs font-bold dark:border-zinc-700">
                      -
                    </button>
                    <span className="text-xs font-semibold">{it.qty}</span>
                    <button
                      type="button"
                      onClick={() => ubahQty(it.key, it.qty + 1)}
                      className="h-6 w-6 rounded border border-zinc-300 text-xs font-bold dark:border-zinc-700">
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => hapusItem(it.key)}
                      className="ml-auto text-xs text-rose-500 hover:underline">
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))
          }
        </div>

        <div className="space-y-3 border-t border-zinc-200 p-5 dark:border-zinc-800">
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-500">Subtotal</span>
            <span className="text-base font-bold text-amber-600 dark:text-amber-400">
              {formatRupiah(totalHarga)}
            </span>
          </div>

          <div className="flex gap-2">
            {!keranjangKosong && (
              <button
                type="button"
                onClick={kosongkanKeranjang}
                className="rounded-md border border-zinc-300 px-3 py-2.5 text-xs font-medium dark:border-zinc-700">
                Kosongkan
              </button>
            )}
            <Link
              href={checkoutHref}
              onClick={tutupKeranjang}
              className="flex-1 rounded-md bg-amber-500 px-4 py-2.5 text-center text-sm font-semibold text-zinc-950 transition hover:bg-amber-400">
              Lanjut Pesan
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
