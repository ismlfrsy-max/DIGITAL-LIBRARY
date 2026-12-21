import { Routes, Route, Link } from "react-router-dom";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { initialBooks } from "./data/initialBooks";
import Navbar from "./components/Navbar";
import DashboardPage from "./pages/DashboardPage";
import ExplorePage from "./pages/ExplorePage";
import ManagePage from "./pages/ManagePage";
import AboutPage from "./pages/AboutPage";

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-purple-500/25 bg-[#120f1d] p-8 text-center">
      <p className="text-xs font-semibold tracking-[0.2em] text-fuchsia-300 uppercase">
        404 • Halaman Tidak Ditemukan
      </p>
      <h1 className="mt-2 text-2xl font-bold text-white">
        Alamat halaman ini tidak tersedia
      </h1>
      <p className="mt-2 text-sm text-purple-200/70">
        Periksa kembali alamat URL yang kamu buka atau kembali ke halaman utama perpustakaan.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="rounded-xl bg-fuchsia-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-fuchsia-500"
        >
          Kembali ke Dasbor
        </Link>
        <Link
          to="/explore"
          className="rounded-xl border border-purple-500/30 bg-white/5 px-4 py-2 text-sm font-semibold text-purple-100 transition hover:bg-white/10"
        >
          Buka Jelajahi
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  const [books, setBooks] = useLocalStorage("segesta_library_books_v1", initialBooks);

  const handleAddBook = (newBookData) => {
    const newBook = {
      ...newBookData,
      id: `bk-${Date.now()}`,
    };
    setBooks((prev) => [newBook, ...prev]);
  };

  const handleUpdateBook = (updatedBook) => {
    setBooks((prev) =>
      prev.map((item) => (item.id === updatedBook.id ? updatedBook : item))
    );
  };

  const handleDeleteBook = (id) => {
    setBooks((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleFavorite = (id) => {
    setBooks((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, favorit: !item.favorit } : item
      )
    );
  };

  const handleSaveFromApi = (apiBook) => {
    const alreadyExists = books.some(
      (b) => b.judul.trim().toLowerCase() === apiBook.judul.trim().toLowerCase()
    );
    if (alreadyExists) return;

    const savedBook = {
      id: `bk-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      judul: apiBook.judul,
      penulis: apiBook.penulis,
      kategori: apiBook.kategori || "Sastra",
      status: "Belum Dibaca",
      favorit: false,
      catatan: apiBook.catatan || "Disimpan dari pencarian Open Library.",
    };
    setBooks((prev) => [savedBook, ...prev]);
  };

  const handleResetBooks = () => {
    setBooks(initialBooks);
  };

  return (
    <div className="min-h-screen bg-[#09080f] text-[#f5f3ff]">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Routes>
          <Route path="/" element={<DashboardPage books={books} />} />
          <Route
            path="/explore"
            element={
              <ExplorePage
                books={books}
                onSaveFromApi={handleSaveFromApi}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/manage"
            element={
              <ManagePage
                books={books}
                onAddBook={handleAddBook}
                onUpdateBook={handleUpdateBook}
                onDeleteBook={handleDeleteBook}
                onToggleFavorite={handleToggleFavorite}
                onResetBooks={handleResetBooks}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}