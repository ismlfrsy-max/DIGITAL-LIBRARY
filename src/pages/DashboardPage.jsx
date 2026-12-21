import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { ArrowRight, BookMarked, Heart } from "lucide-react";
import StatCard from "../components/StatCard";

ChartJS.register(ArcElement, Tooltip, Legend);

const CHART_COLORS = [
  "#a855f7",
  "#ec4899",
  "#f59e0b",
  "#6366f1",
  "#14b8a6",
  "#f97316",
];

export default function DashboardPage({ books }) {
  const stats = useMemo(() => {
    const total = books.length;
    const sedangDibaca = books.filter((b) => b.status === "Sedang Dibaca").length;
    const selesai = books.filter((b) => b.status === "Selesai").length;
    const favorit = books.filter((b) => b.favorit).length;

    const categoryMap = {};
    for (const book of books) {
      const cat = book.kategori || "Umum";
      categoryMap[cat] = (categoryMap[cat] || 0) + 1;
    }

    const labels = Object.keys(categoryMap);
    const values = Object.values(categoryMap);

    return { total, sedangDibaca, selesai, favorit, labels, values };
  }, [books]);

  const readingBooks = useMemo(
    () => books.filter((b) => b.status === "Sedang Dibaca").slice(0, 4),
    [books]
  );

  const favoriteBooks = useMemo(
    () => books.filter((b) => b.favorit).slice(0, 4),
    [books]
  );

  const chartData = {
    labels: stats.labels.length ? stats.labels : ["Belum Ada Data"],
    datasets: [
      {
        label: "Jumlah Buku",
        data: stats.values.length ? stats.values : [1],
        backgroundColor: stats.labels.map(
          (_, idx) => CHART_COLORS[idx % CHART_COLORS.length]
        ),
        borderColor: "#120f1d",
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#e9d5ff",
          boxWidth: 12,
          padding: 16,
          font: { size: 12 },
        },
      },
    },
  };

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-purple-500/25 bg-gradient-to-br from-purple-900/45 via-[#151024] to-amber-900/20 p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.22em] text-fuchsia-300 uppercase">
          Segesta Library • Ringkasan Koleksi
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Pantau progres bacaan dan koleksi bukumu
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-purple-100/75">
          Semua data tersimpan otomatis di browser lewat localStorage. Tambah judul baru, jelajahi katalog, atau tandai buku favorit kapan saja.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to="/manage"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-amber-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            <span>Kelola Koleksi</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-xl border border-purple-400/30 bg-white/5 px-4 py-2.5 text-sm font-semibold text-purple-100 transition hover:bg-white/10"
          >
            <span>Jelajahi Katalog</span>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Buku"
          value={stats.total}
          note="Seluruh judul di perpustakaan"
          accent="purple"
        />
        <StatCard
          label="Sedang Dibaca"
          value={stats.sedangDibaca}
          note="Bacaan aktif saat ini"
          accent="pink"
        />
        <StatCard
          label="Selesai Dibaca"
          value={stats.selesai}
          note="Target bacaan tuntas"
          accent="amber"
        />
        <StatCard
          label="Buku Favorit"
          value={stats.favorit}
          note="Ditandai sebagai pilihan"
          accent="purple"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="rounded-2xl border border-purple-500/20 bg-[#120f1d] p-5 lg:col-span-2">
          <h2 className="text-base font-bold text-white">Komposisi Kategori</h2>
          <p className="mt-0.5 text-xs text-purple-200/65">
            Distribusi jumlah buku berdasarkan kategori
          </p>
          <div className="relative mx-auto mt-4 h-64 w-full max-w-xs">
            <Doughnut data={chartData} options={chartOptions} />
          </div>
        </div>

        <div className="space-y-6 lg:col-span-3">
          <div className="rounded-2xl border border-purple-500/20 bg-[#120f1d] p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookMarked className="h-4 w-4 text-fuchsia-400" />
                <h2 className="text-base font-bold text-white">Sedang Dibaca</h2>
              </div>
              <Link to="/manage" className="text-xs font-medium text-fuchsia-300 hover:underline">
                Lihat semua
              </Link>
            </div>

            {readingBooks.length === 0 ? (
              <p className="mt-3 text-xs text-purple-200/60">
                Belum ada buku berstatus Sedang Dibaca.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-purple-500/15">
                {readingBooks.map((book) => (
                  <li key={book.id} className="flex items-center justify-between py-2.5 text-sm">
                    <div>
                      <p className="font-semibold text-white">{book.judul}</p>
                      <p className="text-xs text-purple-200/65">{book.penulis}</p>
                    </div>
                    <span className="rounded-lg bg-purple-500/15 px-2.5 py-1 text-xs text-purple-200">
                      {book.kategori}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-purple-500/20 bg-[#120f1d] p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-pink-400" />
                <h2 className="text-base font-bold text-white">Koleksi Favorit</h2>
              </div>
              <Link to="/manage" className="text-xs font-medium text-pink-300 hover:underline">
                Kelola favorit
              </Link>
            </div>

            {favoriteBooks.length === 0 ? (
              <p className="mt-3 text-xs text-purple-200/60">
                Belum ada buku yang ditandai favorit.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-purple-500/15">
                {favoriteBooks.map((book) => (
                  <li key={book.id} className="flex items-center justify-between py-2.5 text-sm">
                    <div>
                      <p className="font-semibold text-white">{book.judul}</p>
                      <p className="text-xs text-purple-200/65">{book.penulis}</p>
                    </div>
                    <span className="rounded-lg bg-pink-500/15 px-2.5 py-1 text-xs text-pink-200">
                      {book.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}