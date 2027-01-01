/** @format */

"use client";

import { useEffect, useMemo, useState } from "react";

export interface NilaiAlamatIndonesia {
  provinsi: string;
  kabupatenKota: string;
  kecamatan: string;
  detailAlamat: string;
  alamatLengkap: string;
}

const WILAYAH_INDONESIA: Record<string, string[]> = {
  Aceh: [
    "Kab. Aceh Besar",
    "Kab. Aceh Utara",
    "Kota Banda Aceh",
    "Kota Lhokseumawe",
  ],
  "Sumatera Utara": [
    "Kab. Deli Serdang",
    "Kota Medan",
    "Kota Binjai",
    "Kota Pematangsiantar",
  ],
  "Sumatera Barat": [
    "Kab. Agam",
    "Kota Padang",
    "Kota Bukittinggi",
    "Kota Payakumbuh",
  ],
  Riau: ["Kab. Kampar", "Kab. Bengkalis", "Kota Pekanbaru", "Kota Dumai"],
  "Kepulauan Riau": ["Kab. Bintan", "Kota Batam", "Kota Tanjungpinang"],
  Jambi: ["Kab. Muaro Jambi", "Kota Jambi", "Kota Sungai Penuh"],
  "Sumatera Selatan": [
    "Kab. Banyuasin",
    "Kab. Muara Enim",
    "Kota Palembang",
    "Kota Lubuklinggau",
  ],
  "Kepulauan Bangka Belitung": [
    "Kab. Bangka",
    "Kab. Belitung",
    "Kota Pangkalpinang",
  ],
  Bengkulu: ["Kab. Bengkulu Tengah", "Kota Bengkulu"],
  Lampung: [
    "Kab. Lampung Selatan",
    "Kab. Lampung Tengah",
    "Kota Bandar Lampung",
    "Kota Metro",
  ],
  "DKI Jakarta": [
    "Kota Jakarta Pusat",
    "Kota Jakarta Utara",
    "Kota Jakarta Barat",
    "Kota Jakarta Selatan",
    "Kota Jakarta Timur",
    "Kab. Kepulauan Seribu",
  ],
  "Jawa Barat": [
    "Kab. Bandung",
    "Kab. Bandung Barat",
    "Kab. Bekasi",
    "Kab. Bogor",
    "Kab. Brebes (cek prov)",
    "Kota Bandung",
    "Kota Bekasi",
    "Kota Bogor",
    "Kota Cimahi",
    "Kota Depok",
  ].map((x) => x.replace("Kab. Brebes (cek prov)", "Kab. Garut")),
  Banten: [
    "Kab. Serang",
    "Kab. Tangerang",
    "Kota Tangerang",
    "Kota Tangerang Selatan",
    "Kota Cilegon",
  ],
  "Jawa Tengah": [
    "Kab. Brebes",
    "Kab. Banyumas",
    "Kab. Semarang",
    "Kota Semarang",
    "Kota Surakarta",
    "Kota Pekalongan",
  ],
  "DI Yogyakarta": [
    "Kab. Sleman",
    "Kab. Bantul",
    "Kab. Gunungkidul",
    "Kab. Kulon Progo",
    "Kota Yogyakarta",
  ],
  "Jawa Timur": [
    "Kab. Malang",
    "Kab. Sidoarjo",
    "Kab. Gresik",
    "Kota Surabaya",
    "Kota Malang",
  ],
  Bali: ["Kab. Badung", "Kab. Gianyar", "Kota Denpasar"],
  "Nusa Tenggara Barat": [
    "Kab. Lombok Barat",
    "Kab. Lombok Tengah",
    "Kota Mataram",
    "Kota Bima",
  ],
  "Nusa Tenggara Timur": ["Kab. Kupang", "Kab. Manggarai", "Kota Kupang"],
  "Kalimantan Barat": ["Kab. Kubu Raya", "Kota Pontianak", "Kota Singkawang"],
  "Kalimantan Tengah": ["Kab. Kotawaringin Barat", "Kota Palangka Raya"],
  "Kalimantan Selatan": ["Kab. Banjar", "Kota Banjarmasin", "Kota Banjarbaru"],
  "Kalimantan Timur": [
    "Kab. Kutai Kartanegara",
    "Kota Balikpapan",
    "Kota Samarinda",
    "Kota Nusantara (IKN)",
  ],
  "Kalimantan Utara": ["Kab. Bulungan", "Kota Tarakan"],
  "Sulawesi Utara": ["Kab. Minahasa", "Kota Manado", "Kota Bitung"],
  Gorontalo: ["Kab. Gorontalo", "Kota Gorontalo"],
  "Sulawesi Tengah": ["Kab. Donggala", "Kota Palu"],
  "Sulawesi Barat": ["Kab. Majene", "Kab. Mamuju"],
  "Sulawesi Selatan": [
    "Kab. Gowa",
    "Kab. Maros",
    "Kota Makassar",
    "Kota Parepare",
  ],
  "Sulawesi Tenggara": ["Kab. Konawe", "Kota Kendari", "Kota Baubau"],
  Maluku: ["Kab. Maluku Tengah", "Kota Ambon"],
  "Maluku Utara": [
    "Kab. Halmahera Barat",
    "Kota Ternate",
    "Kota Tidore Kepulauan",
  ],
  Papua: ["Kab. Jayapura", "Kota Jayapura"],
  "Papua Barat": ["Kab. Manokwari", "Kab. Fakfak"],
  "Papua Barat Daya": ["Kab. Sorong", "Kota Sorong"],
  "Papua Selatan": ["Kab. Merauke"],
  "Papua Tengah": ["Kab. Nabire", "Kab. Mimika"],
  "Papua Pegunungan": ["Kab. Jayawijaya"],
};

const DAFTAR_PROVINSI = Object.keys(WILAYAH_INDONESIA);

export default function AlamatIndonesia({
  value,
  onChange,
}: {
  value?: string;
  onChange: (nilai: NilaiAlamatIndonesia) => void;
}) {
  const [provinsi, setProvinsi] = useState<string>("Jawa Barat");
  const daftarKota = useMemo(
    () => WILAYAH_INDONESIA[provinsi] ?? [],
    [provinsi],
  );
  const [kabupatenKota, setKabupatenKota] = useState<string>(
    WILAYAH_INDONESIA["Jawa Barat"][0],
  );
  const [kecamatan, setKecamatan] = useState<string>("");
  const [detailAlamat, setDetailAlamat] = useState<string>("");

  useEffect(() => {
    const kotaPertama = WILAYAH_INDONESIA[provinsi]?.[0] ?? "";
    setKabupatenKota((prev) =>
      WILAYAH_INDONESIA[provinsi]?.includes(prev) ? prev : kotaPertama,
    );
  }, [provinsi]);

  useEffect(() => {
    const bagian = [
      detailAlamat.trim(),
      kecamatan.trim() ? `Kec. ${kecamatan.trim()}` : "",
      kabupatenKota,
      provinsi,
    ].filter(Boolean);

    onChange({
      provinsi,
      kabupatenKota,
      kecamatan: kecamatan.trim(),
      detailAlamat: detailAlamat.trim(),
      alamatLengkap: bagian.join(", "),
    });
  }, [provinsi, kabupatenKota, kecamatan, detailAlamat, onChange]);

  // Reset visual saat form di-reset dari luar (value === "")
  useEffect(() => {
    if (value === "") {
      setKecamatan("");
      setDetailAlamat("");
    }
  }, [value]);

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
            Provinsi (38 Provinsi)
          </label>
          <select
            value={provinsi}
            onChange={(e) => setProvinsi(e.target.value)}
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white">
            {DAFTAR_PROVINSI.map((prov) => (
              <option key={prov} value={prov}>
                {prov}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
            Kabupaten / Kota
          </label>
          <select
            value={kabupatenKota}
            onChange={(e) => setKabupatenKota(e.target.value)}
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white">
            {daftarKota.map((kota) => (
              <option key={kota} value={kota}>
                {kota}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
          Kecamatan
        </label>
        <input
          type="text"
          required
          value={kecamatan}
          onChange={(e) => setKecamatan(e.target.value)}
          placeholder="Contoh: Coblong / Sukasari / Bulakamba"
          className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-amber-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
          Detail Alamat (Desa / Kelurahan, RT/RW, Patokan)
        </label>
        <textarea
          rows={3}
          required
          value={detailAlamat}
          onChange={(e) => setDetailAlamat(e.target.value)}
          placeholder="Desa/Kelurahan, Jl. / No. rumah, RT/RW, patokan terdekat..."
          className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-amber-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
        />
      </div>
    </div>
  );
}
