/** @format */

"use client";

import { useState } from "react";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [pesan, setPesan] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mode === "register") {
      setPesan(
        "UI Registrasi siap! Tahap berikutnya akan disambungkan ke Better Auth + Supabase.",
      );
    } else {
      setPesan(
        "UI Login siap! Tahap berikutnya akan memverifikasi email & password ke server.",
      );
    }
  }

  return (
    <section className="mx-auto flex max-w-md flex-col justify-center px-4 py-14">
      <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8">
        <div className="mb-6 flex rounded-md border border-zinc-800 bg-zinc-900 p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setPesan("");
            }}
            className={`flex-1 rounded py-1.5 text-xs font-semibold ${
              mode === "login" ?
                "bg-amber-500 text-zinc-950"
              : "text-zinc-400 hover:text-white"
            }`}>
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setPesan("");
            }}
            className={`flex-1 rounded py-1.5 text-xs font-semibold ${
              mode === "register" ?
                "bg-amber-500 text-zinc-950"
              : "text-zinc-400 hover:text-white"
            }`}>
            Registrasi
          </button>
        </div>

        <h1 className="text-xl font-bold text-white">
          {mode === "login" ? "Masuk ke Akun FERDINAN" : "Daftar Akun Baru"}
        </h1>
        <p className="mt-1 text-xs text-zinc-400">
          {mode === "login" ?
            "Gunakan email dan password yang sudah didaftarkan."
          : "Wajib daftar sebelum melakukan order pesanan."}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === "register" && (
            <>
              <div>
                <label className="mb-1 block text-xs text-zinc-400">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Ikhsan Ferdiansyah"
                  className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-zinc-400">
                  Alamat Pengiriman
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="Masukkan alamat lengkap"
                  className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
            </>
          )}

          <div>
            <label className="mb-1 block text-xs text-zinc-400">Email</label>
            <input
              type="email"
              required
              placeholder="nama@email.com"
              className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs text-zinc-400">Password</label>
            <input
              type="password"
              required
              minLength={6}
              placeholder="Minimal 6 karakter"
              className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-amber-500 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400">
            {mode === "login" ? "Login" : "Daftar Sekarang"}
          </button>
        </form>

        {pesan && (
          <p className="mt-4 rounded-md border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-300">
            {pesan}
          </p>
        )}
      </div>
    </section>
  );
}
