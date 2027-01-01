/** @format */

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { bacaProfil, simpanProfil, type ProfilUser } from "@/lib/profil";

export default function ProfilPage() {
  const [profil, setProfil] = useState<ProfilUser>({
    nama: "",
    email: "",
    alamat: "",
    foto: "",
  });
  const [pesan, setPesan] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setProfil(bacaProfil());
  }, []);

  function handlePilihFoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setPesan("File harus berupa gambar (JPG, PNG, atau WebP).");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setPesan("Ukuran foto maksimal 2 MB agar bisa tersimpan dengan baik.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const hasil = typeof reader.result === "string" ? reader.result : "";
      const next = { ...profil, foto: hasil };
      setProfil(next);
      simpanProfil(next);
      setPesan("Foto profil berhasil diperbarui.");
    };
    reader.readAsDataURL(file);
  }

  function handleHapusFoto() {
    const next = { ...profil, foto: "" };
    setProfil(next);
    simpanProfil(next);
    setPesan("Foto profil dihapus.");
  }

  function handleSimpanData(e: React.FormEvent) {
    e.preventDefault();
    simpanProfil({
      ...profil,
      nama: profil.nama.trim() || "Pelanggan FERDINAN",
      email: profil.email.trim(),
      alamat: profil.alamat.trim(),
    });
    setPesan("Data profil berhasil disimpan.");
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Profil Pengguna
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Kelola foto profil dan data akun yang kamu daftarkan.
          </p>
        </div>
        <Link
          href="/kategori"
          className="rounded-md border border-zinc-300 px-3.5 py-2 text-xs font-medium text-zinc-800 transition hover:border-amber-500 dark:border-zinc-700 dark:text-zinc-200">
          Kembali Belanja
        </Link>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        {/* Bagian Foto Profil */}
        <div className="flex flex-col items-center gap-4 border-b border-zinc-200 pb-6 sm:flex-row dark:border-zinc-800">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-amber-500 bg-zinc-100 dark:bg-zinc-900">
            {profil.foto ?
              <img
                src={profil.foto}
                alt={profil.nama || "Foto Profil"}
                className="h-full w-full object-cover"
              />
            : <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-amber-500">
                {(profil.nama || "P").charAt(0).toUpperCase()}
              </div>
            }
          </div>

          <div className="flex flex-col items-center gap-2 sm:items-start">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
              {profil.nama || "Pelanggan FERDINAN"}
            </h2>
            <p className="text-xs text-zinc-500">
              {profil.email || "Belum ada email"}
            </p>

            <div className="mt-1 flex flex-wrap gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePilihFoto}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-md bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-amber-400">
                Ubah Foto Profil
              </button>
              {profil.foto && (
                <button
                  type="button"
                  onClick={handleHapusFoto}
                  className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-medium text-rose-500 transition hover:border-rose-500 dark:border-zinc-700">
                  Hapus Foto
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Form Data Profil */}
        <form onSubmit={handleSimpanData} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Nama Lengkap
            </label>
            <input
              type="text"
              value={profil.nama}
              onChange={(e) => setProfil({ ...profil, nama: e.target.value })}
              placeholder="Nama sesuai registrasi"
              className="mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Email
            </label>
            <input
              type="email"
              value={profil.email}
              onChange={(e) => setProfil({ ...profil, email: e.target.value })}
              placeholder="email@contoh.com"
              className="mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Alamat Lengkap
            </label>
            <textarea
              rows={3}
              value={profil.alamat}
              onChange={(e) => setProfil({ ...profil, alamat: e.target.value })}
              placeholder="Alamat sesuai yang diisi saat registrasi"
              className="mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
            />
          </div>

          {pesan && (
            <p className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {pesan}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400">
            Simpan Perubahan
          </button>
        </form>
      </div>
    </section>
  );
}
