import { useState, useEffect } from "react";
import { GlassCard, Badge, Avatar } from "../../components/ui";

const now = new Date();

function initials(p) {
  const first = p.renter?.firstName?.[0] ?? "";
  const last = p.renter?.lastName?.[0] ?? "";
  return (first + last).toUpperCase() || "?";
}

function renterName(p) {
  if (p.renter?.firstName) {
    return `${p.renter.firstName} ${p.renter.lastName ?? ""}`.trim();
  }
  return "Unknown";
}

function renterUnit(p) {
  const unit = p.lease?.unit;
  if (unit?.unitNumber) {
    return `Unit ${unit.unitNumber} · ${unit.property?.name ?? ""}`;
  }
  return "";
}

function paymentLabel(p) {
  const raw = p.dueDate ?? p.paymentDate ?? p.createdAt;
  if (!raw) return "—";
  return new Date(raw).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

function SkeletonRow() {
  return (
    <div className="flex items-center justify-between px-5 py-4 animate-pulse">
      <div className="flex items-center gap-3.5">
        <div className="w-9 h-9 rounded-xl bg-slate-100" />
        <div>
          <div className="h-3.5 bg-slate-200 rounded w-28 mb-2" />
          <div className="h-3 bg-slate-100 rounded w-40" />
        </div>
      </div>
      <div className="h-4 bg-slate-100 rounded w-20" />
    </div>
  );
}

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPayments() {
      try {
        const res = await fetch("/api/payments", { credentials: "include" });
        if (!res.ok) throw new Error("Failed to fetch payments");
        const data = await res.json();
        setPayments(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchPayments();
  }, []);

  // Only show payments due this month or earlier — no future records
  const visiblePayments = payments
    .filter((p) => new Date(p.dueDate) <= now)
    .sort((a, b) => new Date(b.dueDate) - new Date(a.dueDate));

  // Collected this month only
  const totalCollected = visiblePayments
    .filter((p) => {
      if (p.status !== "paid") return false;
      const d = new Date(p.paymentDate ?? p.dueDate);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((s, p) => s + p.amount, 0);

  // Pending = due this month or earlier and still unpaid
  const totalPending = visiblePayments
    .filter((p) => p.status === "pending" || p.status === "overdue")
    .reduce((s, p) => s + p.amount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Payments</h1>
        <p className="text-sm text-slate-500 mt-1">All rent transactions across your properties.</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <GlassCard className="p-5">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Collected this month</p>
          {loading ? (
            <div className="h-8 bg-slate-100 rounded w-32 animate-pulse" />
          ) : (
            <p className="text-2xl font-bold text-slate-900 tracking-tight">
              {totalCollected.toLocaleString()}{" "}
              <span className="text-xs font-normal text-slate-500">ETB</span>
            </p>
          )}
        </GlassCard>
        <GlassCard className="p-5">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Pending</p>
          {loading ? (
            <div className="h-8 bg-slate-100 rounded w-32 animate-pulse" />
          ) : (
            <p className="text-2xl font-bold text-amber-700 tracking-tight">
              {totalPending.toLocaleString()}{" "}
              <span className="text-xs font-normal text-slate-500">ETB</span>
            </p>
          )}
        </GlassCard>
      </div>

      {/* Transactions list */}
      <div>
        <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 px-1">Transactions</p>

        {error ? (
          <GlassCard className="p-8 text-center border-rose-200">
            <p className="text-rose-600 text-sm">Failed to load payments.</p>
            <button
              onClick={() => window.location.reload()}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 mt-2 transition-colors cursor-pointer"
            >
              Try again
            </button>
          </GlassCard>
        ) : loading ? (
          <GlassCard className="divide-y divide-slate-100 overflow-hidden">
            {[...Array(4)].map((_, i) => <SkeletonRow key={i} />)}
          </GlassCard>
        ) : visiblePayments.length === 0 ? (
          <GlassCard className="p-12 text-center">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-xl mx-auto mb-3 text-slate-600">
              💳
            </div>
            <p className="text-base font-semibold text-slate-900 mb-1">No transactions yet</p>
            <p className="text-xs text-slate-500">Rent payments will appear here.</p>
          </GlassCard>
        ) : (
          <GlassCard className="divide-y divide-slate-100 overflow-hidden">
            {visiblePayments.map((p) => (
              <div key={p._id} className="flex items-center justify-between px-5 py-4 hover:bg-slate-50/70 transition-colors">
                <div className="flex items-center gap-3.5">
                  <Avatar initials={initials(p)} size="sm" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{renterName(p)}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{renterUnit(p)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className={`text-sm font-bold ${p.status === "paid" ? "text-emerald-700" : "text-amber-700"}`}>
                      {p.status === "paid" ? "+" : ""}{p.amount.toLocaleString()} ETB
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">{paymentLabel(p)}</p>
                  </div>
                  <Badge status={p.status} />
                </div>
              </div>
            ))}
          </GlassCard>
        )}
      </div>
    </div>
  );
}
