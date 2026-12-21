import { useMemo, useState } from "react";
import { Globe, Library, Loader2 } from "lucide-react";
import SearchBar from "../components/SearchBar";
import BookCard from "../components/BookCard";

const CATEGORIES = [
  "Semua",
  "Pengembangan Diri",
  "Teknologi",
  "Islami",
  "Sastra",
  "Sejarah",
  "Sains",
];

const STATUS_FILTERS = ["Semua", "Belum Dibaca", "Sedang Dibaca", "Selesai"];

export default function ExplorePage({ books, onSaveFromApi, onToggleFavorite }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedStatus, setSelectedStatus] = useState("Semua");
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const [apiResults, setApiResults] = useState([]);
  const [apiLoading, setApiLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [hasSearchedApi, setHasSearchedApi] = useState(false);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((book) => {
      const matchesQuery =
        !q ||
        book.judul.toLowerCase().includes(q) ||
        book.penulis.toLowerCase().includes(q) ||
        (book.catatan || "").toLowerCase().includes(q);

      const matchesCategory =
        selectedCategory === "Semua" || book.kategori === selectedCategory;

      const matchesStatus =
        selectedStatus === "Semua" || book.status === selectedStatus;

      const matchesFav = !onlyFavorites || Boolean(book.favorit);

      return matchesQuery && matchesCategory && matchesStatus && matchesFav;
    });
  }, [books, query, selectedCategory, selectedStatus, onlyFavorites]);

  const handleResetFilters = () => {
    setQuery("");
    setSelectedCategory("Semua");
    setSelectedStatus("Semua");
    setOnlyFavorites(false);
  };

  const handleSearchOpenLibrary = async (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setApiError("Ketik kata kunci judul atau penulis dulu sebelum mencari di katalog luar.");
      return;
    }

    setApiLoading(true);
    setApiError("");
    setHasSearchedApi(true);

    try {
      const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(trimmed)}&limit=6`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error("Gagal menghubungi Open Library.");
      }
      const data = await res.json();
      const mapped = (data.docs || []).map((doc, idx) => ({
        id: doc.key || `ol-${idx}-${Date.now()}`,
        judul: doc.title || "Judul Tanpa Nama",
        penulis: Array.isArray(doc.author_name) && doc.author_name.length > 0
          ? doc.author_name.join(", ")
          : "Penulis Tidak Diketahui",
        kategori: selectedCategory !== "Semua" ? selectedCategory : "Sastra",
        status: "Belum Dibaca",
        favorit: false,
        catatan: doc.first_publish_year
          ? `Terbit perdana tahun ${doc.first_publish_year} (via Open Library).`
          : "Diambil dari katalog Open Library.",
      }));
      setApiResults(mapped);
    } catch (err) {
      setApiError(err.message || "Terjadi kendala saat mengambil data katalog.");
      setApiResults([]);
    } finally {
      setApiLoading(false);
    }
  };

  const savedTitles = useMemo(
    () => new Set(books.map((b) => b.judul.trim().toLowerCase())),
    [books]
  );

  return (
    <section className="space-y-8">
      <div>
        <p className="text-xs font-semibold tracking-[0.2em] text-fuchsia-300 uppercase">
          Explore & Katalog
        </p>
        <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
          Jelajahi koleksi lokal dan katalog buku
        </h1>
        <p className="mt-1 text-sm text-purple-200/70">
          Saring koleksi yang sudah kamu punya atau cari referensi judul baru lewat Open Library.
        </p>
      </div>

      <div className="space-y-4 rounded-2xl border border-purple-500/20 bg-[#120f1d] p-5">
        <SearchBar
          query={query}
          onQueryChange={setQuery}
          onReset={handleResetFilters}
        />

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filter kategori"
            className="rounded-xl border border-purple-500/25 bg-[#09080f] px-3 py-2 text-xs font-medium text-white focus:border-fuchsia-400 focus:outline-none"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="bg-[#120f1d]">
                Kategori: {cat}
              </option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            aria-label="Filter status bacaan"
            className="rounded-xl border border-purple-500/25 bg-[#09080f] px-3 py-2 text-xs font-medium text-white focus:border-fuchsia-400 focus:outline-none"
          >
            {STATUS_FILTERS.map((st) => (
              <option key={st} value={st} className="bg-[#120f1d]">
                Status: {st}
              </option>
            ))}
          </select>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-purple-500/20 bg-white/[0.03] px-3 py-2 text-xs font-medium text-purple-100">
            <input
              type="checkbox"
              checked={onlyFavorites}
              onChange={(e) => setOnlyFavorites(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-purple-400/40 bg-[#09080f] text-pink-500"
            />
            <span>Hanya Favorit</span>
          </label>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Library className="h-4 w-4 text-fuchsia-400" />
            <h2 className="text-lg font-bold text-white">
              Koleksi Lokal ({filteredBooks.length})
            </h2>
          </div>
        </div>

        {filteredBooks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-purple-500/25 bg-[#120f1d]/60 p-8 text-center">
            <p className="text-sm font-medium text-purple-100">
              Tidak ada buku lokal yang cocok dengan filter saat ini.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-3 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/15"
            >
              Reset Semua Filter
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}
      </div>

      <div className="space-y-4 rounded-2xl border border-purple-500/20 bg-[#120f1d] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-amber-400" />
              <h2 className="text-lg font-bold text-white">
                Cari di Katalog Eksternal (Open Library)
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-purple-200/65">
              Ambil referensi buku berdasarkan kata kunci di kolom pencarian lalu simpan ke koleksi lokalmu.
            </p>
          </div>

          <button
            type="button"
            onClick={handleSearchOpenLibrary}
            disabled={apiLoading}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
          >
            {apiLoading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            <span>{apiLoading ? "Mencari..." : "Cari di Open Library"}</span>
          </button>
        </div>

        {apiError && (
          <p className="rounded-xl border border-rose-500/30 bg-rose-500/15 px-3.5 py-2 text-xs text-rose-200">
            {apiError}
          </p>
        )}

        {hasSearchedApi && !apiLoading && !apiError && apiResults.length === 0 && (
          <p className="text-xs text-purple-200/70">
            Hasil tidak ditemukan untuk kata kunci tersebut.
          </p>
        )}

        {apiResults.length > 0 && (
          <div className="grid gap-4 pt-2 sm:grid-cols-2 lg:grid-cols-3">
            {apiResults.map((item) => {
              const alreadySaved = savedTitles.has(item.judul.trim().toLowerCase());
              return (
                <BookCard
                  key={item.id}
                  book={item}
                  onSaveFromApi={onSaveFromApi}
                  isSaved={alreadySaved}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}