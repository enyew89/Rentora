// ─── Rentora shared UI primitives (Clean Light Design) ───────────────────────────

export function GlassCard({ children, className = "", onClick, accent }) {
  const accentBg = {
    blue: "border-sky-200 bg-sky-50/40 hover:border-sky-300",
    green: "border-emerald-200 bg-emerald-50/40 hover:border-emerald-300",
    amber: "border-amber-200 bg-amber-50/40 hover:border-amber-300",
    red: "border-rose-200 bg-rose-50/40 hover:border-rose-300",
    purple: "border-purple-200 bg-purple-50/40 hover:border-purple-300",
  };
  const accentClass = accent ? (accentBg[accent] || "") : "";

  return (
    <div
      onClick={onClick}
      className={`relative rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-200 ${accentClass} ${
        onClick
          ? "cursor-pointer hover:bg-slate-50/80 hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function Badge({ status }) {
  const s = String(status || "").toLowerCase().trim();

  let style = "bg-slate-100 text-slate-700 border-slate-200";
  let dot = "bg-slate-400";

  if (["occupied", "active", "paid", "done", "accepted", "completed"].includes(s)) {
    style = "bg-emerald-50 text-emerald-700 border-emerald-200";
    dot = "bg-emerald-500";
  } else if (["vacant", "available"].includes(s)) {
    style = "bg-sky-50 text-sky-700 border-sky-200";
    dot = "bg-sky-500";
  } else if (["open", "in progress", "in-progress", "pending"].includes(s)) {
    style = "bg-amber-50 text-amber-800 border-amber-200";
    dot = "bg-amber-500";
  } else if (["terminated", "declined", "rejected", "overdue"].includes(s)) {
    style = "bg-rose-50 text-rose-700 border-rose-200";
    dot = "bg-rose-500";
  } else if (["expired", "cancelled"].includes(s)) {
    style = "bg-slate-100 text-slate-700 border-slate-200";
    dot = "bg-slate-400";
  }

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium border ${style} tracking-wide shrink-0 shadow-2xs`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {status}
    </span>
  );
}

export function StatCard({ label, value, sub, color = "text-slate-900" }) {
  return (
    <GlassCard className="p-4 sm:p-5">
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{label}</p>
      <p className={`text-2xl sm:text-3xl font-bold tracking-tight ${color}`}>{value}</p>
      {sub && <p className="text-xs text-slate-500 mt-1.5 font-medium">{sub}</p>}
    </GlassCard>
  );
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-5 border-b border-slate-200">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
        {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
      </div>
      {action && <div className="flex items-center gap-3">{action}</div>}
    </div>
  );
}

export function EmptyState({ icon, title, description, action }) {
  return (
    <GlassCard className="p-10 sm:p-14 flex flex-col items-center text-center">
      <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-2xl mb-4 text-slate-700 shadow-inner">
        {icon}
      </div>
      <p className="text-lg font-semibold text-slate-900 mb-1.5">{title}</p>
      <p className="text-sm text-slate-500 mb-6 max-w-sm leading-relaxed">{description}</p>
      {action}
    </GlassCard>
  );
}

export function Avatar({ initials, size = "md", color = "blue" }) {
  const sz = size === "sm" ? "w-8 h-8 text-xs" : "w-10 h-10 text-sm";
  const colors = {
    blue: "bg-sky-50 text-sky-700 border-sky-200",
    green: "bg-emerald-50 text-emerald-700 border-emerald-200",
    amber: "bg-amber-50 text-amber-700 border-amber-200",
    purple: "bg-purple-50 text-purple-700 border-purple-200",
  };
  const c = colors[color] || colors.blue;
  return (
    <div className={`${sz} rounded-xl ${c} border font-bold flex items-center justify-center shrink-0 shadow-2xs`}>
      {initials}
    </div>
  );
}

export function BackButton({ onClick, label = "Back" }) {
  return (
    <button
      onClick={onClick}
      type="button"
      className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors duration-150 mb-6 font-medium group cursor-pointer"
    >
      <span className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center group-hover:bg-slate-50 group-hover:border-slate-300 transition-all shadow-2xs">
        ←
      </span>
      {label}
    </button>
  );
}

export function PrimaryButton({ children, onClick, type = "button", className = "" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 active:scale-[0.98] transition-all duration-150 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm hover:shadow disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}

export function GhostButton({ children, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      type="button"
      className={`inline-flex items-center justify-center gap-2 border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 active:scale-[0.98] transition-all duration-150 text-slate-700 hover:text-slate-900 text-sm font-medium px-5 py-2.5 rounded-xl shadow-2xs disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}

export function Input({ label, id, ...props }) {
  return (
    <div className="space-y-1.5">
      {label && <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wider text-slate-600">{label}</label>}
      <input
        id={id}
        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20 transition-all shadow-2xs"
        {...props}
      />
    </div>
  );
}

export function Select({ label, id, children, ...props }) {
  return (
    <div className="space-y-1.5">
      {label && <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wider text-slate-600">{label}</label>}
      <select
        id={id}
        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20 transition-all shadow-2xs cursor-pointer"
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

export function Textarea({ label, id, ...props }) {
  return (
    <div className="space-y-1.5">
      {label && <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wider text-slate-600">{label}</label>}
      <textarea
        id={id}
        rows={3}
        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none shadow-2xs"
        {...props}
      />
    </div>
  );
}
