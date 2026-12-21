export default function StatCard({ label, value, note, accent = "purple" }) {
  const accentStyles = {
    purple: "from-purple-500/20 via-fuchsia-500/10 to-transparent border-purple-400/25",
    pink: "from-fuchsia-500/20 via-pink-500/10 to-transparent border-pink-400/25",
    amber: "from-amber-500/20 via-orange-500/10 to-transparent border-amber-400/25",
  };

  const cardStyle = accentStyles[accent] || accentStyles.purple;

  return (
    <div
      className={`rounded-2xl border bg-gradient-to-br ${cardStyle} bg-[#120f1d]/90 p-5 shadow-lg shadow-black/30`}
    >
      <p className="text-xs font-semibold tracking-wider text-purple-200/75 uppercase">
        {label}
      </p>
      <p className="mt-2 text-3xl font-bold tracking-tight text-white">
        {value}
      </p>
      {note && (
        <p className="mt-2 text-xs text-purple-200/65">
          {note}
        </p>
      )}
    </div>
  );
}