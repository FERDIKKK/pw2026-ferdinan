/** @format */

export interface ProfilUser {
  nama: string;
  email: string;
  alamat: string;
  foto?: string; // base64 Data URL dari input file
}

export const PROFIL_STORAGE_KEY = "ferdinan_profil_user_v1";

export const PROFIL_DEFAULT: ProfilUser = {
  nama: "Pelanggan FERDINAN",
  email: "pelanggan@ferdinan.local",
  alamat: "",
  foto: "",
};

export function bacaProfil(): ProfilUser {
  if (typeof window === "undefined") return PROFIL_DEFAULT;
  try {
    const raw = window.localStorage.getItem(PROFIL_STORAGE_KEY);
    if (!raw) return PROFIL_DEFAULT;
    const parsed = JSON.parse(raw) as Partial<ProfilUser>;
    return {
      nama: parsed.nama ?? PROFIL_DEFAULT.nama,
      email: parsed.email ?? PROFIL_DEFAULT.email,
      alamat: parsed.alamat ?? PROFIL_DEFAULT.alamat,
      foto: parsed.foto ?? "",
    };
  } catch {
    return PROFIL_DEFAULT;
  }
}

export function simpanProfil(profil: ProfilUser) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROFIL_STORAGE_KEY, JSON.stringify(profil));
    window.dispatchEvent(new Event("ferdinan-profil-updated"));
  } catch {
    // Abaikan jika kuota localStorage penuh
  }
}
