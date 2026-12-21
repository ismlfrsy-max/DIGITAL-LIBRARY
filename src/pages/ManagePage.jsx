import { useState } from "react";
import { RotateCcw } from "lucide-react";
import BookForm from "../components/BookForm";
import BookCard from "../components/BookCard";

export default function ManagePage({
  books,
  onAddBook,
  onUpdateBook,
  onDeleteBook,
  onToggleFavorite,
  onResetBooks,
}) {
  const [editingBook, setEditingBook] = useState(null);

  const handleFormSubmit = (formData) => {
    if (editingBook) {
      onUpdateBook({ ...editingBook, ...formData });
      setEditingBook(null);
    } else {
      onAddBook(formData);
    }
  };

  const handleStartEdit = (book) => {
    setEditingBook(book);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (targetId) => {
    if (!window.confirm("Yakin ingin menghapus buku ini?")) return;

    onDeleteBook(targetId);
  };

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-fuchsia-300 uppercase">
            Kelola Koleksi
          </p>
          <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            Tambah, edit, atau hapus buku
          </h1>
          <p className="mt-1 text-sm text-purple-200/70">
            Perubahan langsung tersimpan ke penyimpanan lokal browser kamu.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetBooks}
          className="inline-flex items-center gap-1.5 rounded-xl border border-purple-500/25 bg-white/5 px-3.5 py-2 text-xs font-semibold text-purple-100 transition hover:bg-white/10"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset ke Data Awal</span>
        </button>
      </div>

      <BookForm
        editingBook={editingBook}
        onSubmit={handleFormSubmit}
        onCancel={() => setEditingBook(null)}
      />

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white">
          Daftar Koleksi ({books.length})
        </h2>

        {books.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-purple-500/25 bg-[#120f1d]/60 p-8 text-center text-sm text-purple-200/70">
            Koleksi bukumu masih kosong. Tambahkan buku baru menggunakan form di atas.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onToggleFavorite={onToggleFavorite}
                onEdit={handleStartEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}