const SummaryCard = ({ label, value, sub, accent = "sky", icon, trend }) => {
  const accentMap = {
    sky: {
      bg: "bg-sky-500/10",
      text: "text-sky-400",
      border: "border-sky-500/20",
      glow: "shadow-sky-500/10",
      bar: "bg-sky-500",
    },
    emerald: {
      bg: "bg-emerald-500/10",
      text: "text-emerald-400",
      border: "border-emerald-500/20",
      glow: "shadow-emerald-500/10",
      bar: "bg-emerald-500",
    },
    violet: {
      bg: "bg-violet-500/10",
      text: "text-violet-400",
      border: "border-violet-500/20",
      glow: "shadow-violet-500/10",
      bar: "bg-violet-500",
    },
    amber: {
      bg: "bg-amber-500/10",
      text: "text-amber-400",
      border: "border-amber-500/20",
      glow: "shadow-amber-500/10",
      bar: "bg-amber-500",
    },
  };

  const colors = accentMap[accent] || accentMap.sky;

  return (
    <div
      className={`glass-card p-5 relative overflow-hidden group hover:shadow-xl ${colors.glow} transition-all duration-300 hover:-translate-y-0.5`}
    >
      {/* Decorative corner glow */}
      <div
        className={`absolute -top-6 -right-6 w-24 h-24 rounded-full ${colors.bg} blur-2xl opacity-60 group-hover:opacity-90 transition-opacity`}
      />

      {/* Top accent bar */}
      <div
        className={`absolute top-0 left-0 right-0 h-0.5 ${colors.bar} opacity-60`}
      />

      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">
            {label}
          </p>
          <div className="flex items-baseline gap-2">
            <span
              className={`text-3xl font-bold tracking-tight ${colors.text}`}
            >
              {value}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1.5">{sub}</p>
          {trend && (
            <span
              className={`inline-flex items-center gap-1 text-xs mt-2 px-2 py-0.5 rounded-full ${colors.bg} ${colors.text} border ${colors.border}`}
            >
              {trend}
            </span>
          )}
        </div>
        <div
          className={`p-3 rounded-2xl ${colors.bg} border ${colors.border} ${colors.text} ml-4 shrink-0`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
