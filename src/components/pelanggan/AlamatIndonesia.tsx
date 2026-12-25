/** @format */

"use client";

import { useEffect, useState } from "react";

type Wilayah = {
  id: string;
  name: string;
};

export default function AlamatIndonesia({
  onChange,
}: {
  onChange: (value: {
    provinsi: string;
    kota: string;
    kecamatan: string;
  }) => void;
}) {
  const [provinsiList, setProvinsiList] = useState<Wilayah[]>([]);
  const [kotaList, setKotaList] = useState<Wilayah[]>([]);
  const [kecamatanList, setKecamatanList] = useState<Wilayah[]>([]);

  const [provId, setProvId] = useState("");
  const [kotaId, setKotaId] = useState("");
  const [kecId, setKecId] = useState("");

  useEffect(() => {
    fetch("https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json")
      .then((res) => res.json())
      .then((data: Wilayah[]) => setProvinsiList(data))
      .catch(() => setProvinsiList([]));
  }, []);

  useEffect(() => {
    if (!provId) {
      setKotaList([]);
      setKotaId("");
      return;
    }
    fetch(
      `https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${provId}.json`,
    )
      .then((res) => res.json())
      .then((data: Wilayah[]) => setKotaList(data))
      .catch(() => setKotaList([]));
  }, [provId]);

  useEffect(() => {
    if (!kotaId) {
      setKecamatanList([]);
      setKecId("");
      return;
    }
    fetch(
      `https://www.emsifa.com/api-wilayah-indonesia/api/districts/${kotaId}.json`,
    )
      .then((res) => res.json())
      .then((data: Wilayah[]) => setKecamatanList(data))
      .catch(() => setKecamatanList([]));
  }, [kotaId]);

  function kabariParent(pId: string, kId: string, cId: string) {
    const provinsi = provinsiList.find((x) => x.id === pId)?.name ?? "";
    const kota = kotaList.find((x) => x.id === kId)?.name ?? "";
    const kecamatan = kecamatanList.find((x) => x.id === cId)?.name ?? "";
    onChange({ provinsi, kota, kecamatan });
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <select
        value={provId}
        onChange={(e) => {
          const nextProv = e.target.value;
          setProvId(nextProv);
          setKotaId("");
          setKecId("");
          kabariParent(nextProv, "", "");
        }}
        className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white">
        <option value="">Pilih Provinsi</option>
        {provinsiList.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>

      <select
        value={kotaId}
        disabled={!provId}
        onChange={(e) => {
          const nextKota = e.target.value;
          setKotaId(nextKota);
          setKecId("");
          kabariParent(provId, nextKota, "");
        }}
        className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white disabled:opacity-50">
        <option value="">Pilih Kota/Kabupaten</option>
        {kotaList.map((k) => (
          <option key={k.id} value={k.id}>
            {k.name}
          </option>
        ))}
      </select>

      <select
        value={kecId}
        disabled={!kotaId}
        onChange={(e) => {
          const nextKec = e.target.value;
          setKecId(nextKec);
          kabariParent(provId, kotaId, nextKec);
        }}
        className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white disabled:opacity-50">
        <option value="">Pilih Kecamatan</option>
        {kecamatanList.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
    </div>
  );
}
