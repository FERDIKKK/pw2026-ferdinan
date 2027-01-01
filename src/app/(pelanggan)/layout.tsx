/** @format */

import { Suspense } from "react";
import type { Metadata } from "next";
import "../globals.css";
import PelangganNavbar from "@/components/pelanggan/PelangganNavbar";
import Footer from "@/components/pelanggan/Footer";
import { KeranjangProvider } from "@/context/KeranjangContext";
import KeranjangDrawer from "@/components/pelanggan/KeranjangDrawer";

export const metadata: Metadata = {
  title: {
    default: "FERDINAN | Marketplace Fashion UMKM",
    template: "%s | FERDINAN",
  },
  description:
    "Toko fashion UMKM FERDINAN menyediakan baju, celana, jaket, dan sepatu pilihan dengan gaya santai, sporty, casual, dan elegan.",
};

const themeInitScript = `
  (function () {
    try {
      var saved = localStorage.getItem("ferdinan-theme");
      var isDark = saved ? saved === "dark" : true;
      var root = document.documentElement;
      if (isDark) root.classList.add("dark");
      else root.classList.remove("dark");
    } catch (e) {
      document.documentElement.classList.add("dark");
    }
  })();
`;

export default function PelangganLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900 transition-colors duration-200 dark:bg-[#0b0b0c] dark:text-zinc-100">
        <Suspense fallback={<div className="min-h-screen" />}>
          <KeranjangProvider>
            <PelangganNavbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <KeranjangDrawer />
          </KeranjangProvider>
        </Suspense>
      </body>
    </html>
  );
}
