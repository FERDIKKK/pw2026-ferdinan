/** @format */

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Produk, UkuranProduk } from "@/lib/data";

export interface ItemKeranjang {
  key: string;
  produk: Produk;
  ukuran: UkuranProduk;
  qty: number;
}

interface KeranjangContextValue {
  items: ItemKeranjang[];
  totalItem: number;
  totalHarga: number;
  isOpen: boolean;
  bukaKeranjang: () => void;
  tutupKeranjang: () => void;
  tambahKeKeranjang: (
    produk: Produk,
    ukuran?: UkuranProduk,
    qty?: number,
  ) => void;
  ubahQty: (key: string, qty: number) => void;
  hapusItem: (key: string) => void;
  kosongkanKeranjang: () => void;
}

const STORAGE_KEY = "ferdinan_keranjang_v1";

const KeranjangContext = createContext<KeranjangContextValue | null>(null);

export function KeranjangProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ItemKeranjang[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ItemKeranjang[];
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Abaikan error storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Abaikan error storage
    }
  }, [items, hydrated]);

  const bukaKeranjang = useCallback(() => setIsOpen(true), []);
  const tutupKeranjang = useCallback(() => setIsOpen(false), []);

  const tambahKeKeranjang = useCallback(
    (produk: Produk, ukuran: UkuranProduk = "L", qty = 1) => {
      const key = `${produk.id}__${ukuran}`;
      const tambahQty = Math.max(1, qty);

      setItems((prev) => {
        const ada = prev.find((it) => it.key === key);
        if (ada) {
          return prev.map((it) =>
            it.key === key ? { ...it, qty: it.qty + tambahQty } : it,
          );
        }
        return [...prev, { key, produk, ukuran, qty: tambahQty }];
      });
    },
    [],
  );

  const ubahQty = useCallback((key: string, qty: number) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((it) => it.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((it) => (it.key === key ? { ...it, qty } : it)),
    );
  }, []);

  const hapusItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((it) => it.key !== key));
  }, []);

  const kosongkanKeranjang = useCallback(() => {
    setItems([]);
  }, []);

  const totalItem = useMemo(
    () => items.reduce((acc, it) => acc + it.qty, 0),
    [items],
  );

  const totalHarga = useMemo(
    () => items.reduce((acc, it) => acc + it.produk.harga * it.qty, 0),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      totalItem,
      totalHarga,
      isOpen,
      bukaKeranjang,
      tutupKeranjang,
      tambahKeKeranjang,
      ubahQty,
      hapusItem,
      kosongkanKeranjang,
    }),
    [
      items,
      totalItem,
      totalHarga,
      isOpen,
      bukaKeranjang,
      tutupKeranjang,
      tambahKeKeranjang,
      ubahQty,
      hapusItem,
      kosongkanKeranjang,
    ],
  );

  return (
    <KeranjangContext.Provider value={value}>
      {children}
    </KeranjangContext.Provider>
  );
}

export function useKeranjang() {
  const ctx = useContext(KeranjangContext);
  if (!ctx) {
    throw new Error("useKeranjang harus dipakai di dalam KeranjangProvider");
  }
  return ctx;
}
