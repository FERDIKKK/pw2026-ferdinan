/** @format */

"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import AlamatIndonesia, {
  type NilaiAlamatIndonesia,
} from "@/components/pelanggan/AlamatIndonesia";
import { useKeranjang } from "@/context/KeranjangContext";
import {
  PESANAN_AWAL,
  PRODUK_LIST,
  UKURAN_PRODUK,
  formatRupiah,
  type Pesanan,
  type UkuranProduk,
} from "@/lib/data";

function PesananContent() {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode");
  const produkQuery = searchParams.get("produk");
  const ukuranQuery = searchParams.get("ukuran") as UkuranProduk | null;

  const {
    items: keranjangItems,
    totalItem: totalItemKeranjang,
    kosongkanKeranjang,
  } = useKeranjang();

  const [pesananList, setPesananList] = useState<Pesanan[]>(PESANAN_AWAL);
  const [produkId, setProdukId] = useState<string>(PRODUK_LIST[0]?.id ?? "");
  const [ukuran, setUkuran] = useState<UkuranProduk>("L");
  const [jumlah, setJumlah] = useState<number>(1);
  // Default state ke "CASH" agar tidak tersimpan sebagai "TF" saat dikirim
  const [metodePembayaran, setMetodePembayaran] = useState<"TF" | "CASH">(
    "CASH",
  );
  const [alamat, setAlamat] = useState<string>("");
  const [alamatSiap, setAlamatSiap] = useState<boolean>(false);
  const [pesanSukses, setPesanSukses] = useState<string>("");

  const pakaiModeKeranjang =
    mode === "keranjang" || (!produkQuery && keranjangItems.length > 0);

  useEffect(() => {
    if (produkQuery && PRODUK_LIST.some((p) => p.id === produkQuery)) {
      setProdukId(produkQuery);
    }
    if (ukuranQuery && UKURAN_PRODUK.includes(ukuranQuery)) {
      setUkuran(ukuranQuery);
    }
  }, [produkQuery, ukuranQuery]);

  const produkTerpilih = useMemo(
    () => PRODUK_LIST.find((p) => p.id === produkId) ?? PRODUK_LIST[0],
    [produkId],
  );

  const totalPembayaran = useMemo(() => {
    if (pakaiModeKeranjang && keranjangItems.length > 0) {
      return keranjangItems.reduce(
        (sum, it) => sum + it.produk.harga * it.qty,
        0,
      );
    }
    return (produkTerpilih?.harga ?? 0) * Math.max(1, jumlah);
  }, [pakaiModeKeranjang, keranjangItems, produkTerpilih, jumlah]);

  const handleAlamatChange = useCallback((nilai: NilaiAlamatIndonesia) => {
    setAlamat(nilai.alamatLengkap);
    setAlamatSiap(
      Boolean(
        nilai.provinsi &&
        nilai.kabupatenKota &&
        nilai.kecamatan.trim() &&
        nilai.detailAlamat.trim(),
      ),
    );
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!alamatSiap || !alamat.trim()) return;

    const tanggalHariIni = new Date().toISOString().slice(0, 10);

    if (pakaiModeKeranjang && keranjangItems.length > 0) {
      const pesananBaruList: Pesanan[] = keranjangItems.map((it, idx) => ({
        id: `ORD-${1000 + pesananList.length + idx + 1}`,
        namaUser: "Pelanggan",
        emailUser: "pelanggan@ferdinan.local",
        alamat: alamat.trim(),
        namaProduk: it.produk.nama,
        ukuran: it.ukuran,
        jumlah: it.qty,
        totalHarga: it.produk.harga * it.qty,
        metodePembayaran,
        status: "Menunggu",
        tanggal: tanggalHariIni,
      }));

      setPesananList((prev) => [...pesananBaruList.reverse(), ...prev]);
      kosongkanKeranjang();
      setPesanSukses(
        `${keranjangItems.length} item dari keranjang (${totalItemKeranjang} pcs) berhasil dibuatkan pesanan.`,
      );
    } else {
      if (!produkTerpilih) return;

      const pesananBaru: Pesanan = {
        id: `ORD-${1000 + pesananList.length + 1}`,
        namaUser: "Pelanggan",
        emailUser: "pelanggan@ferdinan.local",
        alamat: alamat.trim(),
        namaProduk: produkTerpilih.nama,
        ukuran,
        jumlah: Math.max(1, jumlah),
        totalHarga: (produkTerpilih.harga ?? 0) * Math.max(1, jumlah),
        metodePembayaran,
        status: "Menunggu",
        tanggal: tanggalHariIni,
      };

      setPesananList((prev) => [pesananBaru, ...prev]);
      setPesanSukses(
        `Pesanan ${pesananBaru.id} (${produkTerpilih.nama} - Ukuran ${ukuran}) berhasil dikirim.`,
      );
    }

    setAlamat("");
    setAlamatSiap(false);
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Form Buat Pesanan */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h1 className="text-xl font-bold text-zinc-900 dark:text-white">
              Form Buat Pesanan
            </h1>
            {pakaiModeKeranjang && keranjangItems.length > 0 && (
              <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                {keranjangItems.length} Produk ({totalItemKeranjang} pcs)
              </span>
            )}
          </div>

          {pakaiModeKeranjang && keranjangItems.length > 0 ?
            <div className="space-y-2.5 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Produk dari Keranjang
              </p>
              {keranjangItems.map((it) => (
                <div
                  key={it.key}
                  className="flex items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-zinc-900 dark:text-white">
                      {it.produk.nama}
                    </p>
                    <p className="text-xs text-zinc-500">
                      Ukuran {it.ukuran} • {it.qty}x @{" "}
                      {formatRupiah(it.produk.harga)}
                    </p>
                  </div>
                  <span className="shrink-0 font-semibold text-amber-600 dark:text-amber-400">
                    {formatRupiah(it.produk.harga * it.qty)}
                  </span>
                </div>
              ))}
            </div>
          : <>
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

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Ukuran
                </label>
                <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {UKURAN_PRODUK.map((sz) => {
                    const aktif = ukuran === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setUkuran(sz)}
                        className={`rounded-md border px-3 py-2 text-xs font-semibold transition ${
                          aktif ?
                            "border-amber-500 bg-amber-500 text-zinc-950"
                          : "border-zinc-300 bg-white text-zinc-800 hover:border-amber-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                        }`}>
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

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
                  className="mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                />
              </div>
            </>
          }

          {/* Dropdown Metode Pembayaran */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Metode Pembayaran
            </label>
            <select
              value={metodePembayaran}
              onChange={(e) =>
                setMetodePembayaran(e.target.value as "TF" | "CASH")
              }
              className="mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white">
              <option value="CASH">Bayar di Tempat (CASH)</option>
              <option value="TF" disabled>
                Transfer (TF) — Segera Hadir
              </option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Alamat Pengiriman
            </label>
            <div className="mt-1.5">
              <AlamatIndonesia value={alamat} onChange={handleAlamatChange} />
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <span className="text-sm text-zinc-600 dark:text-zinc-400">
              Total Pembayaran
            </span>
            <span className="text-xl font-bold text-amber-600 dark:text-amber-400">
              {formatRupiah(totalPembayaran)}
            </span>
          </div>

          {pesanSukses && (
            <p className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {pesanSukses}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-md bg-amber-500 px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400">
            Kirim Pesanan
          </button>
        </form>

        {/* Riwayat Pesanan */}
        <div className="space-y-4 lg:col-span-5">
          {pesananList.map((ord) => (
            <div
              key={ord.id}
              className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-zinc-500">{ord.id}</p>
                <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                  {ord.status}
                </span>
              </div>
              <h2 className="mt-1 text-base font-bold text-zinc-900 dark:text-white">
                {ord.namaProduk} ({ord.jumlah}x)
                {ord.ukuran ? ` • Size ${ord.ukuran}` : ""}
              </h2>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                Metode:{" "}
                {ord.metodePembayaran === "TF" ?
                  "Transfer (TF)"
                : "Bayar di Tempat (CASH)"}{" "}
                • {formatRupiah(ord.totalHarga)}
              </p>
              <p className="mt-1 text-xs text-zinc-500">{ord.alamat}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PesananPage() {
  return (
    <Suspense
      fallback={
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950">
            Memuat halaman pesanan...
          </div>
        </section>
      }>
      <PesananContent />
    </Suspense>
  );
}
