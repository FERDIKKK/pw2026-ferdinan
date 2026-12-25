/** @format */

"use client";

import { useState } from "react";
import { PRODUK_LIST, formatRupiah } from "@/lib/data";

type PesananItem = {
  kode: string;
  produk: string;
  jumlah: number;
  metode: "Transfer (TF)" | "Bayar di Tempat (CASH)";
  total: number;
  alamat: string;
  status: string;
};

const RIWAYAT_AWAL: PesananItem[] = [
  {
    kode: "ORD-1001",
    produk: "Jaket Bomber Canvas",
    jumlah: 1,
    metode: "Transfer (TF)",
    total: 285000,
    alamat: "Jl. Setiabudi No. 45, Bandung",
    status: "Diproses",
  },
];

export default function PesananPage() {
  const [produkId, setProdukId] = useState(PRODUK_LIST[0]?.id ?? "");
  const [jumlah, setJumlah] = useState(1);
  const [metode, setMetode] = useState<
    "Transfer (TF)" | "Bayar di Tempat (CASH)"
  >("Transfer (TF)");
  const [alamat, setAlamat] = useState("");
  const [riwayat, setRiwayat] = useState<PesananItem[]>(RIWAYAT_AWAL);

  const produkTerpilih =
    PRODUK_LIST.find((p) => p.id === produkId) ?? PRODUK_LIST[0];
  const totalHarga = (produkTerpilih?.harga ?? 0) * jumlah;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!produkTerpilih) return;

    const baru: PesananItem = {
      kode: `ORD-${1002 + riwayat.length}`,
      produk: produkTerpilih.nama,
      jumlah,
      metode,
      total: totalHarga,
      alamat: alamat.trim() || "Alamat belum diisi",
      status: "Menunggu Konfirmasi",
    };

    setRiwayat((prev) => [baru, ...prev]);
    setAlamat("");
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">
          Pesanan Saya
        </h1>
        <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
          Buat pesanan baru atau pantau status pesanan kamu.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Form Buat Pesanan */}
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Form Buat Pesanan
          </h2>

          <div className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Pilih Produk
              </label>
              <select
                value={produkId}
                onChange={(e) => setProdukId(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white">
                {PRODUK_LIST.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.nama} — {formatRupiah(item.harga)}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Jumlah
                </label>
                <input
                  type="number"
                  min={1}
                  value={jumlah}
                  onChange={(e) =>
                    setJumlah(Math.max(1, Number(e.target.value)))
                  }
                  className="mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Metode Pembayaran
                </label>
                <select
                  value={metode}
                  onChange={(e) =>
                    setMetode(
                      e.target.value as
                        "Transfer (TF)" | "Bayar di Tempat (CASH)",
                    )
                  }
                  className="mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white">
                  <option value="Transfer (TF)">Transfer (TF)</option>
                  <option value="Bayar di Tempat (CASH)">
                    Bayar di Tempat (CASH)
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Alamat Pengiriman
              </label>
              <textarea
                rows={3}
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
                placeholder="Jl. ..., Kecamatan, Kota/Kabupaten, Provinsi"
                className="mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-amber-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500"
              />
            </div>

            <div className="flex items-center justify-between border-t border-zinc-200 pt-4 dark:border-zinc-800">
              <span className="text-sm text-zinc-600 dark:text-zinc-400">
                Total Pembayaran
              </span>
              <span className="text-lg font-bold text-amber-600 dark:text-amber-400">
                {formatRupiah(totalHarga)}
              </span>
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400">
              Kirim Pesanan
            </button>
          </div>
        </form>

        {/* Riwayat Pesanan */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Riwayat Pesanan
          </h2>

          {riwayat.map((order) => (
            <div
              key={order.kode}
              className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {order.kode}
                </span>
                <span className="rounded-full border border-amber-500/40 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400">
                  {order.status}
                </span>
              </div>

              <h3 className="mt-2 text-base font-semibold text-zinc-900 dark:text-white">
                {order.produk} ({order.jumlah}x)
              </h3>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                Metode: {order.metode} • {formatRupiah(order.total)}
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-500">
                {order.alamat}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
