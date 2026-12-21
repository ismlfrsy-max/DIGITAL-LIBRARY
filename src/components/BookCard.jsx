import { Heart, Pencil, Trash2, BookmarkPlus, BookOpen } from "lucide-react";

const statusBadgeStyles = {
  "Selesai": "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
  "Sedang Dibaca": "bg-fuchsia-500/15 text-fuchsia-200 border-fuchsia-400/30",
  "Belum Dibaca": "bg-amber-500/15 text-amber-200 border-amber-400/30",
};

export default function BookCard({
  book,
  onToggleFavorite,
  onEdit,
  onDelete,
  onSaveFromApi,
  isSaved = false,
}) {
  const badgeStyle =
    statusBadgeStyles[book.status] ||
    "bg-purple-500/15 text-purple-200 border-purple-400/30";

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-purple-500/20 bg-[#120f1d]/95 p-5 shadow-md shadow-black/25 transition hover:border-fuchsia-400/40">
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-400/25 bg-purple-500/10 px-2.5 py-1 text-xs font-medium text-purple-200">
            <BookOpen className="h-3.5 w-3.5 text-fuchsia-300" />
            {book.kategori || "Umum"}
          </span>

          {book.status && (
            <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeStyle}`}>
              {book.status}
            </span>
          )}
        </div>

        <h3 className="mt-3.5 text-lg font-bold leading-snug text-white">
          {book.judul}
        </h3>
        <p className="mt-1 text-sm text-purple-200/75">
          {book.penulis || "Penulis tidak diketahui"}
        </p>

        {book.catatan && (
          <p className="mt-3 line-clamp-3 rounded-xl bg-white/[0.03] p-3 text-xs leading-relaxed text-purple-100/75">
            {book.catatan}
          </p>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-purple-500/15 pt-3.5">
        {onSaveFromApi ? (
          <button
            type="button"
            disabled={isSaved}
            onClick={() => onSaveFromApi(book)}
            className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              isSaved
                ? "cursor-default bg-emerald-500/15 text-emerald-300 border border-emerald-400/30"
                : "bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white hover:brightness-110"
            }`}
          >
            <BookmarkPlus className="h-4 w-4" />
            <span>{isSaved ? "Sudah di Koleksi" : "Simpan ke Koleksi"}</span>
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => onToggleFavorite?.(book.id)}
              aria-label={book.favorit ? "Hapus dari favorit" : "Tandai favorit"}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                book.favorit
                  ? "border-pink-400/40 bg-pink-500/15 text-pink-300"
                  : "border-purple-500/20 bg-white/[0.03] text-purple-200/75 hover:bg-white/[0.07] hover:text-white"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${book.favorit ? "fill-pink-400 text-pink-400" : ""}`} />
              <span>{book.favorit ? "Favorit" : "Favoritkan"}</span>
            </button>

            <div className="flex items-center gap-1.5">
              {onEdit && (
                <button
                  type="button"
                  onClick={() => onEdit(book)}
                  className="inline-flex items-center gap-1 rounded-xl border border-purple-500/20 bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-purple-100 transition hover:bg-white/[0.08]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>
              )}

              {onDelete && (
                <button
                  type="button"
                  onClick={() => onDelete(book.id)}
                  className="inline-flex items-center gap-1 rounded-xl border border-rose-500/25 bg-rose-500/10 px-2.5 py-1.5 text-xs font-medium text-rose-200 transition hover:bg-rose-500/20"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Hapus</span>
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </article>
  );
}