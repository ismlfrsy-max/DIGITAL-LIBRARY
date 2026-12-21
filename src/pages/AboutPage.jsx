import { Link } from "react-router-dom";
import { ArrowRight, Database, Globe, Layers, Sparkles } from "lucide-react";

const techStack = [
  "React + Vite",
  "Tailwind CSS v4",
  "React Router DOM",
  "Chart.js (react-chartjs-2)",
  "Lucide React",
  "Browser localStorage + Open Library API",
];

export default function AboutPage() {
  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-purple-500/25 bg-[#120f1d] p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.22em] text-fuchsia-300 uppercase">
          Tentang Aplikasi
        </p>
        <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          Segesta Library
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-purple-100/75">
          Aplikasi perpustakaan digital personal untuk mencatat daftar bacaan, memantau progres (belum dibaca, sedang dibaca, selesai), menandai buku favorit, dan mencari referensi judul tambahan tanpa perlu server backend khusus.
        </p>

        <div className="mt-5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            <span>Kembali ke Dashboard</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-purple-500/20 bg-[#120f1d] p-5">
          <Database className="h-5 w-5 text-fuchsia-400" />
          <h2 className="mt-3 text-base font-bold text-white">Penyimpanan Lokal</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-purple-200/70">
            Data buku yang kamu tambah, ubah, hapus, atau favoritkan otomatis disimpan di <code className="text-fuchsia-200">localStorage</code> browser agar tetap ada saat halaman di-refresh.
          </p>
        </div>

        <div className="rounded-2xl border border-purple-500/20 bg-[#120f1d] p-5">
          <Globe className="h-5 w-5 text-amber-400" />
          <h2 className="mt-3 text-base font-bold text-white">Pencarian Katalog</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-purple-200/70">
            Halaman Explore terhubung ke Open Library untuk membantu mencari judul dan penulis, lalu menyimpannya langsung ke koleksi pribadimu.
          </p>
        </div>

        <div className="rounded-2xl border border-purple-500/20 bg-[#120f1d] p-5">
          <Sparkles className="h-5 w-5 text-purple-400" />
          <h2 className="mt-3 text-base font-bold text-white">Visual & Ringkasan</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-purple-200/70">
            Dashboard merangkum total bacaan, status aktif, dan grafik distribusi kategori menggunakan Chart.js dengan tema gelap beraksen ungu-magenta.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-purple-500/20 bg-[#120f1d] p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-fuchsia-400" />
          <h2 className="text-base font-bold text-white">Teknologi yang Digunakan</h2>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {techStack.map((item) => (
            <span
              key={item}
              className="rounded-xl border border-purple-400/25 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-100"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}