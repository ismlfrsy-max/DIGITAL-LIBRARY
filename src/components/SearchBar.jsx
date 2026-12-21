import { Search, X } from "lucide-react";

export default function SearchBar({
  query,
  onQueryChange,
  onReset,
  placeholder = "Cari judul atau penulis buku...",
}) {
  return (
    <div className="flex w-full items-center gap-2 rounded-xl border border-purple-500/25 bg-[#120f1d] px-3.5 py-2.5 focus-within:border-fuchsia-400/60">
      <Search className="h-4 w-4 shrink-0 text-purple-300/75" />
      <input
        type="text"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-white placeholder-purple-200/45 focus:outline-none"
      />
      {query && (
        <button
          type="button"
          onClick={onReset}
          aria-label="Hapus pencarian"
          className="inline-flex items-center gap-1 rounded-lg bg-white/5 px-2 py-1 text-xs text-purple-200/80 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      )}
    </div>
  );
}