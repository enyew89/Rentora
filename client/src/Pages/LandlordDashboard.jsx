import { useState } from "react";

const stats = [
  { label: "Properties", value: "3", sub: "All active" },
  { label: "Total units", value: "24", sub: null },
  { label: "Occupied", value: "19", sub: "of 24 units", color: "text-slate-900" },
  { label: "Vacant", value: "5", sub: "available now", color: "text-slate-500" },
];

const payments = [
  { initials: "AB", name: "Abebe Bekele", unit: "Unit 4B · Bole Heights", amount: "4,500", date: "Today" },
  { initials: "HG", name: "Hiwot Girma", unit: "Unit 2A · Kazanchis Plaza", amount: "5,200", date: "Yesterday" },
  { initials: "YT", name: "Yonas Tadesse", unit: "Unit 7C · Megenagna Apt.", amount: "6,000", date: "Jul 20" },
];

const maintenance = [
  { icon: "💧", title: "Pipe leak", unit: "Unit 3A · Bole Heights", status: "Open" },
  { icon: "⚡", title: "Electrical issue", unit: "Unit 6B · Kazanchis Plaza", status: "In progress" },
  { icon: "🚪", title: "Door lock repair", unit: "Unit 1D · Megenagna Apt.", status: "Done" },
];

const statusStyle = {
  Open: "bg-amber-50 text-amber-700 border border-amber-200",
  "In progress": "bg-sky-50 text-sky-700 border border-sky-200",
  Done: "bg-emerald-50 text-emerald-700 border border-emerald-200",
};

function GlassCard({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200/80 bg-white shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

export default function LandlordDashboard() {
  const [showAllPayments, setShowAllPayments] = useState(false);
  const [showAllMaintenance, setShowAllMaintenance] = useState(false);

  const occupancyPct = Math.round((19 / 24) * 100);

  return (
    <div className="min-h-screen bg-transparent text-slate-900 p-6">
      <div className="relative max-w-3xl mx-auto space-y-6">

        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Good morning 👋</h1>
          <p className="text-sm text-slate-500 mt-1">Here's what's happening across your properties.</p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {stats.map((s) => (
            <GlassCard key={s.label} className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">{s.label}</p>
              <p className={`text-2xl font-bold ${s.color ?? "text-slate-900"}`}>{s.value}</p>
              {s.sub && <p className="text-xs text-slate-400 mt-1">{s.sub}</p>}
            </GlassCard>
          ))}
        </div>

        {/* Occupancy bar */}
        <GlassCard className="p-5">
          <div className="flex justify-between items-center mb-3">
            <span className="text-base font-semibold text-slate-900">Occupancy rate</span>
            <span className="text-sm font-bold text-slate-700">{occupancyPct}%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-slate-900 rounded-full transition-all duration-700"
              style={{ width: `${occupancyPct}%` }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-xs text-slate-500">19 occupied</span>
            <span className="text-xs text-slate-500">5 vacant</span>
          </div>
        </GlassCard>

        {/* Finance cards */}
        <div className="grid grid-cols-2 gap-3">
          <GlassCard className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Rent collected</p>
            <p className="text-2xl font-bold text-slate-900">
              85,000 <span className="text-sm font-normal text-slate-400">ETB</span>
            </p>
          </GlassCard>
          <GlassCard className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Pending rent</p>
            <p className="text-2xl font-bold text-slate-900">
              15,000 <span className="text-sm font-normal text-slate-400">ETB</span>
            </p>
          </GlassCard>
        </div>

        {/* Recent Payments */}
        <div>
          <p className="text-base font-semibold text-slate-900 mb-2">Recent payments</p>
          <GlassCard className="overflow-hidden divide-y divide-slate-100">
            {payments.map((p) => (
              <div key={p.name} className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 text-xs font-medium flex items-center justify-center flex-shrink-0">
                    {p.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{p.name}</p>
                    <p className="text-xs text-slate-500">{p.unit}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-emerald-600">+{p.amount} ETB</p>
                  <p className="text-xs text-slate-400">{p.date}</p>
                </div>
              </div>
            ))}
            <button
              onClick={() => setShowAllPayments(!showAllPayments)}
              className="w-full py-3 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors"
            >
              {showAllPayments ? "Show less" : "View all payments →"}
            </button>
          </GlassCard>
        </div>

        {/* Maintenance Requests */}
        <div>
          <p className="text-base font-semibold text-slate-900 mb-2">Recent maintenance</p>
          <GlassCard className="overflow-hidden divide-y divide-slate-100">
            {maintenance.map((m) => (
              <div key={m.title} className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-base flex-shrink-0">
                    {m.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{m.title}</p>
                    <p className="text-xs text-slate-500">{m.unit}</p>
                  </div>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusStyle[m.status]}`}>
                  {m.status}
                </span>
              </div>
            ))}
            <button
              onClick={() => setShowAllMaintenance(!showAllMaintenance)}
              className="w-full py-3 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors"
            >
              {showAllMaintenance ? "Show less" : "View all requests →"}
            </button>
          </GlassCard>
        </div>

      </div>
    </div>
  );
}
