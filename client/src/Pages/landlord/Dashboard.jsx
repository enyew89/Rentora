import { useState, useEffect } from "react";
import { StatCard, GlassCard, Avatar } from "../../components/ui";

const BASE_URL = import.meta.env.VITE_API_URL || "/api";

async function apiFetch(endpoint) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Something went wrong.");
  return data;
}

function initials(p) {
  const first = p.renter?.firstName?.[0] ?? "";
  const last = p.renter?.lastName?.[0] ?? "";
  return (first + last).toUpperCase() || "?";
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-8 w-48 bg-slate-200 rounded-lg" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => <div key={i} className="h-24 bg-slate-100 rounded-2xl border border-slate-200" />)}
      </div>
      <div className="h-28 bg-slate-100 rounded-2xl border border-slate-200" />
      <div className="grid grid-cols-2 gap-3">
        <div className="h-24 bg-slate-100 rounded-2xl border border-slate-200" />
        <div className="h-24 bg-slate-100 rounded-2xl border border-slate-200" />
      </div>
      <div className="h-48 bg-slate-100 rounded-2xl border border-slate-200" />
    </div>
  );
}

export default function Dashboard({ navigate }) {
  const [properties,  setProperties]  = useState([]);
  const [units,       setUnits]       = useState([]);
  const [payments,    setPayments]    = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState(null);

  useEffect(() => {
    async function fetchAll() {
      try {
        const [props, allUnits, pays] = await Promise.all([
          apiFetch("/properties"),
          apiFetch("/units/all"),
          apiFetch("/payments"),
        ]);
        setProperties(props);
        setUnits(allUnits);
        setPayments(pays);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchAll();
  }, []);

  if (loading) return <DashboardSkeleton />;
  if (error) return (
    <div className="text-center py-20 text-slate-500 text-sm">
      Failed to load dashboard: {error}
    </div>
  );

  const now = new Date();

  // ── derived numbers ──────────────────────────────────────────────
  const totalUnits   = units.length;
  const occupied     = units.filter((u) => u.status === "occupied").length;
  const vacant       = units.filter((u) => u.status === "available").length;
  const occupancyPct = totalUnits > 0 ? Math.round((occupied / totalUnits) * 100) : 0;

  // Only count payments due this month or earlier — no future records
  const visiblePayments = payments.filter((p) => new Date(p.dueDate) <= now);

  const collected = visiblePayments
    .filter((p) => p.status === "paid")
    .reduce((sum, p) => sum + p.amount, 0);

  const pending = visiblePayments
    .filter((p) => p.status === "pending" || p.status === "overdue")
    .reduce((sum, p) => sum + p.amount, 0);

  // Recent = last 3 paid payments sorted by paymentDate descending
  const recentPayments = visiblePayments
    .filter((p) => p.status === "paid")
    .sort((a, b) => new Date(b.paymentDate) - new Date(a.paymentDate))
    .slice(0, 3);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const stats = [
    { label: "Properties",  value: String(properties.length), color: "text-slate-900" },
    { label: "Total units", value: String(totalUnits), color: "text-slate-900" },
    { label: "Occupied",    value: String(occupied), sub: `of ${totalUnits} units`, color: "text-emerald-600" },
    { label: "Vacant",      value: String(vacant),   sub: "available now",          color: "text-sky-600"  },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">{greeting} 👋</h1>
        <p className="text-sm text-slate-500 mt-1">Here's an overview of your properties.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {stats.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      {/* Occupancy bar */}
      <GlassCard className="p-5">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-semibold text-slate-900">Occupancy rate</span>
          <span className="text-sm font-bold text-slate-900">{occupancyPct}%</span>
        </div>
        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
          <div
            className="h-full bg-slate-900 rounded-full transition-all duration-700"
            style={{ width: `${occupancyPct}%` }}
          />
        </div>
        <div className="flex justify-between mt-2.5">
          <span className="text-xs text-slate-500 font-medium">{occupied} occupied</span>
          <span className="text-xs text-slate-500 font-medium">{vacant} vacant</span>
        </div>
      </GlassCard>

      {/* Finance cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <GlassCard className="p-5">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Rent collected</p>
          <p className="text-2xl font-bold text-slate-900 tracking-tight">
            {collected.toLocaleString()} <span className="text-xs font-normal text-slate-500">ETB</span>
          </p>
        </GlassCard>
        <GlassCard className="p-5">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Pending rent</p>
          <p className="text-2xl font-bold text-amber-600 tracking-tight">
            {pending.toLocaleString()} <span className="text-xs font-normal text-slate-500">ETB</span>
          </p>
        </GlassCard>
      </div>

      {/* Recent Payments */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">Recent payments</p>
          <button
            onClick={() => navigate("payments")}
            className="text-xs text-indigo-600 hover:text-indigo-800 transition-colors font-semibold cursor-pointer"
          >
            View all →
          </button>
        </div>

        {recentPayments.length === 0 ? (
          <GlassCard className="p-8 text-center text-sm text-slate-500">
            No payments recorded yet.
          </GlassCard>
        ) : (
          <GlassCard className="divide-y divide-slate-100 overflow-hidden">
            {recentPayments.map((p) => {
              const renterName = `${p.renter?.firstName ?? ""} ${p.renter?.lastName ?? ""}`.trim() || "—";
              const unitLabel  = p.lease?.unit?.unitNumber ? `Unit ${p.lease.unit.unitNumber}` : "—";
              const monthLabel = new Date(p.dueDate).toLocaleDateString("en-US", {
                month: "short",
                year: "numeric",
              });
              return (
                <div key={p._id} className="flex items-center justify-between px-5 py-4 hover:bg-slate-50/70 transition-colors">
                  <div className="flex items-center gap-3.5">
                    <Avatar initials={initials(p)} size="sm" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{renterName}</p>
                      <p className="text-xs text-slate-500">{unitLabel} · {monthLabel}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-emerald-600">
                      +{p.amount.toLocaleString()} ETB
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {p.paymentDate
                        ? new Date(p.paymentDate).toLocaleDateString("en-US", {
                            month: "short", day: "numeric",
                          })
                        : "—"}
                    </p>
                  </div>
                </div>
              );
            })}
          </GlassCard>
        )}
      </div>
    </div>
  );
}
