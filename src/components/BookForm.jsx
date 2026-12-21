import { useEffect, useState } from "react";
import { PlusCircle, Save, X } from "lucide-react";

const CATEGORIES = [
  "Pengembangan Diri",
  "Teknologi",
  "Islami",
  "Sastra",
  "Sejarah",
  "Sains",
];

const STATUSES = ["Belum Dibaca", "Sedang Dibaca", "Selesai"];

const EMPTY_FORM = {
  judul: "",
  penulis: "",
  kategori: "Teknologi",
  status: "Belum Dibaca",
  favorit: false,
  catatan: "",
};

export default function BookForm({ editingBook, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingBook) {
      setForm({
        judul: editingBook.judul || "",
        penulis: editingBook.penulis || "",
        kategori: editingBook.kategori || "Teknologi",
        status: editingBook.status || "Belum Dibaca",
        favorit: Boolean(editingBook.favorit),
        catatan: editingBook.catatan || "",
      });
      setError("");
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editingBook]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.judul.trim() || !form.penulis.trim()) {
      setError("Judul dan nama penulis wajib diisi.");
      return;
    }

    onSubmit({
      ...form,
      judul: form.judul.trim(),
      penulis: form.penulis.trim(),
      catatan: form.catatan.trim(),
    });

    if (!editingBook) {
      setForm(EMPTY_FORM);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-purple-500/25 bg-[#09080f] px-3.5 py-2.5 text-sm text-white placeholder-purple-200/40 focus:border-fuchsia-400 focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-purple-500/25 bg-[#120f1d] p-5 shadow-lg shadow-black/30 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3 border-b border-purple-500/15 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white">
            {editingBook ? "Edit Data Buku" : "Tambah Buku Baru"}
          </h2>
          <p className="text-xs text-purple-200/70">
            {editingBook
              ? "Perbarui informasi atau status bacaan lalu simpan."
              : "Masukkan detail buku untuk menyimpannya ke koleksi lokal."}
          </p>
        </div>

        {editingBook && (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1 rounded-xl border border-purple-500/25 bg-white/5 px-3 py-1.5 text-xs font-medium text-purple-100 transition hover:bg-white/10"
          >
            <X className="h-3.5 w-3.5" />
            <span>Batal</span>
          </button>
        )}
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/15 px-3.5 py-2.5 text-xs font-medium text-rose-200">
          {error}
        </div>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-purple-200">
            Judul Buku *
          </label>
          <input
            type="text"
            name="judul"
            value={form.judul}
            onChange={handleChange}
            placeholder="Contoh: Refactoring"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-purple-200">
            Penulis *
          </label>
          <input
            type="text"
            name="penulis"
            value={form.penulis}
            onChange={handleChange}
            placeholder="Contoh: Martin Fowler"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-purple-200">
            Kategori
          </label>
          <select
            name="kategori"
            value={form.kategori}
            onChange={handleChange}
            className={inputClass}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="bg-[#120f1d] text-white">
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-purple-200">
            Status Bacaan
          </label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className={inputClass}
          >
            {STATUSES.map((st) => (
              <option key={st} value={st} className="bg-[#120f1d] text-white">
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-xs font-semibold text-purple-200">
          Catatan Singkat
        </label>
        <textarea
          name="catatan"
          rows={3}
          value={form.catatan}
          onChange={handleChange}
          placeholder="Ringkasan poin penting atau alasan membaca buku ini..."
          className={inputClass}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 pt-1">
        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-purple-100">
          <input
            type="checkbox"
            name="favorit"
            checked={form.favorit}
            onChange={handleChange}
            className="h-4 w-4 rounded border-purple-500/40 bg-[#09080f] text-fuchsia-500 focus:ring-fuchsia-400"
          />
          <span>Tandai sebagai buku favorit</span>
        </label>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-purple-900/40 transition hover:brightness-110"
        >
          {editingBook ? (
            <>
              <Save className="h-4 w-4" />
              <span>Simpan Perubahan</span>
            </>
          ) : (
            <>
              <PlusCircle className="h-4 w-4" />
              <span>Tambah Buku</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}