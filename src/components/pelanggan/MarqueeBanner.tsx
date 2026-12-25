/** @format */

export default function MarqueeBanner() {
  const teks =
    "Kami hadir untuk melengkapi penampilanmu dengan berbagai pilihan 👕 Baju keren 👖 Celana stylish 🧥 Jaket fashionable 👟 Sepatu kekinian. Mau tampil santai, sporty, casual, atau elegan? Semuanya bisa kamu temukan di toko kami!";

  return (
    <div className="overflow-hidden border-t border-zinc-200 bg-amber-50 py-2 dark:border-zinc-800/90 dark:bg-zinc-900/95">
      <div className="animate-marquee text-xs font-medium text-amber-700 dark:text-amber-400 sm:text-sm">
        {teks}
      </div>
    </div>
  );
}
