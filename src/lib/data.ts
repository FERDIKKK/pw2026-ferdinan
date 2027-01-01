/** @format */

export type KategoriSlug = "semua" | "baju" | "celana" | "jaket" | "sepatu";

export const UKURAN_PRODUK = ["S", "M", "L", "XL", "XXL", "XXXL"] as const;
export type UkuranProduk = (typeof UKURAN_PRODUK)[number];

export interface SpesifikasiProduk {
  bahan: string;
  gramasi?: string;
  fit: string;
  ukuranTersedia: string[];
  panduanUkuran: {
    ukuran: string;
    minBb: number;
    maxBb: number;
    minTb: number;
    maxTb: number;
  }[];
  perawatan: string;
}

export interface Produk {
  id: string;
  nama: string;
  kategori: Exclude<KategoriSlug, "semua">;
  harga: number;
  stok: number;
  deskripsi: string;
  gambar: string;
  gambarPolos?: string;
  model3dUrl?: string;
  spesifikasi?: SpesifikasiProduk;
}

export interface Pesanan {
  id: string;
  namaUser: string;
  emailUser: string;
  alamat: string;
  namaProduk: string;
  ukuran?: UkuranProduk;
  jumlah: number;
  totalHarga: number;
  metodePembayaran: "CASH" | "TF";
  status: "Menunggu" | "Diproses" | "Selesai";
  tanggal: string;
}

export const KATEGORI_LIST: { slug: KategoriSlug; label: string }[] = [
  { slug: "semua", label: "Semua Produk" },
  { slug: "baju", label: "Baju / Kaos & Kemeja" },
  { slug: "celana", label: "Celana" },
  { slug: "jaket", label: "Jaket" },
  { slug: "sepatu", label: "Sepatu" },
];

export const PRODUK_LIST: Produk[] = [
  {
    id: "prd-1",
    nama: "Kaos Heavyweight Hitam",
    kategori: "baju",
    harga: 115000,
    stok: 24,
    deskripsi:
      "Katun combed 24s tebal dan adem, potongan relaxed fit untuk dipakai harian.",
    gambar:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "prd-2",
    nama: "Kemeja Flanel Kotak",
    kategori: "baju",
    harga: 175000,
    stok: 14,
    deskripsi:
      "Flanel lembut dengan jahitan rapi, cocok dijadikan outer atau kemeja santai.",
    gambar:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "prd-3",
    nama: "Celana Chino Slim Dark",
    kategori: "celana",
    harga: 189000,
    stok: 18,
    deskripsi:
      "Bahan twill stretch nyaman, pas untuk gaya casual maupun semi-formal.",
    gambar:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "prd-4",
    nama: "Celana Cargo Abu Tua",
    kategori: "celana",
    harga: 210000,
    stok: 10,
    deskripsi: "Dilengkapi saku samping fungsional dengan bahan ripstop kuat.",
    gambar:
      "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "prd-5",
    nama: "Jaket Bomber Canvas",
    kategori: "jaket",
    harga: 285000,
    stok: 12,
    deskripsi:
      "Lapisan dalam lembut, resleting besi kokoh, tahan angin untuk berkendara.",
    gambar:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "prd-6",
    nama: "Jaket Coach Hitam Minimalis",
    kategori: "jaket",
    harga: 249000,
    stok: 9,
    deskripsi:
      "Potongan bersih dan ringan dengan bahan parasut taslan anti cipratan air.",
    gambar:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "prd-7",
    nama: "Sneakers Canvas Low",
    kategori: "sepatu",
    harga: 265000,
    stok: 16,
    deskripsi:
      "Sol karet vulkanisasi anti selip dengan insole empuk untuk aktivitas seharian.",
    gambar:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "prd-8",
    nama: "Sepatu Running Street",
    kategori: "sepatu",
    harga: 320000,
    stok: 8,
    deskripsi:
      "Upper mesh breathable dan midsole ringan, cocok untuk olahraga maupun casual.",
    gambar:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  },
];

export const PESANAN_AWAL: Pesanan[] = [
  {
    id: "ORD-1001",
    namaUser: "Budi Santoso",
    emailUser: "budi@mail.com",
    alamat: "Jl. Setiabudi No. 45, Bandung",
    namaProduk: "Jaket Bomber Canvas",
    ukuran: "L",
    jumlah: 1,
    totalHarga: 285000,
    metodePembayaran: "TF",
    status: "Diproses",
    tanggal: "2026-12-22",
  },
  {
    id: "ORD-1002",
    namaUser: "Siti Aminah",
    emailUser: "siti@mail.com",
    alamat: "Jl. Sukajadi No. 12, Bandung",
    namaProduk: "Kaos Heavyweight Hitam",
    ukuran: "M",
    jumlah: 2,
    totalHarga: 230000,
    metodePembayaran: "CASH",
    status: "Menunggu",
    tanggal: "2026-12-23",
  },
];

export function formatRupiah(angka: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(angka);
}
