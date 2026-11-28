import { useEffect, useState } from "react";
import { GlassCard, PageHeader, PrimaryButton } from "../../components/ui";

const STATUS_STYLES = {
  paid: "text-emerald-700 bg-emerald-50 border-emerald-200",
  pending: "text-amber-700 bg-amber-50 border-amber-200",
  overdue: "text-rose-700 bg-rose-50 border-rose-200",
};

export default function RenterPayments() {
  const [lease, setLease] = useState(null);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const [leaseRes, paymentsRes] = await Promise.all([
          fetch("/api/leases/mine", { credentials: "include" }),
          fetch("/api/payments/mine", { credentials: "include" }),
        ]);

        const leaseData = await leaseRes.json();
        const paymentsData = await paymentsRes.json();

        if (leaseRes.ok) setLease(leaseData.lease || leaseData);
        if (paymentsRes.ok) setPayments(paymentsData.payments || paymentsData || []);
      } catch (err) {
        setError("Failed to load payment data.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const now = new Date();

  // Next payment = earliest pending/overdue payment due this month or earlier
  const nextPayment = payments
    .filter((p) => (p.status === "pending" || p.status === "overdue") && new Date(p.dueDate) <= now)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))[0];

  const nextDueDateLabel = nextPayment?.dueDate
    ? new Date(nextPayment.dueDate).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : null;

  // History = only payments whose dueDate is this month or earlier (not future months)
  const visiblePayments = payments
    .filter((p) => new Date(p.dueDate) <= now)
    .sort((a, b) => new Date(b.dueDate) - new Date(a.dueDate)); // newest first

  async function handlePayRent() {
    if (!nextPayment) return;
    setPaying(true);
    setError("");

    try {
      const res = await fetch("/api/payments/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ paymentId: nextPayment._id }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Could not start payment.");

      window.location.href = data.checkoutUrl;
    } catch (err) {
      setError(err.message);
      setPaying(false);
    }
  }

  if (loading) return <div className="text-sm text-slate-500">Loading...</div>;

  return (
    <div className="space-y-6 max-w-xl">
      <PageHeader title="Payments" subtitle="Manage your rent payments" />

      {error && (
        <div className="p-3.5 rounded-xl border border-rose-200 bg-rose-50 text-sm text-rose-700">
          {error}
        </div>
      )}

      {/* Current rent due */}
      {lease ? (
        <GlassCard className="p-6">
          <div className="flex items-start justify-between mb-5">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Monthly Rent</p>
              <p className="text-3xl font-bold text-slate-900 tracking-tight">
                {Number(nextPayment?.amount ?? lease.monthlyRent).toLocaleString()} <span className="text-xs font-normal text-slate-500">ETB</span>
              </p>
              {nextDueDateLabel ? (
                <p className="text-xs text-slate-500 mt-1.5">Due {nextDueDateLabel}</p>
              ) : (
                <p className="text-xs text-emerald-700 font-semibold mt-1.5">No payment due</p>
              )}
            </div>
            <span
              className={`text-xs px-2.5 py-1 rounded-full font-medium border ${
                nextPayment
                  ? STATUS_STYLES[nextPayment.status] ?? "text-slate-600 bg-slate-100 border-slate-200"
                  : "text-emerald-700 bg-emerald-50 border-emerald-200"
              }`}
            >
              {nextPayment?.status ?? "Up to date"}
            </span>
          </div>

          <PrimaryButton
            onClick={handlePayRent}
            className="w-full py-3"
            disabled={paying || !nextPayment}
          >
            {paying
              ? "Redirecting to Chapa…"
              : nextPayment
              ? `Pay ${Number(nextPayment.amount).toLocaleString()} ETB`
              : "No Payment Due"}
          </PrimaryButton>
        </GlassCard>
      ) : (
        <GlassCard className="p-8 text-center">
          <p className="text-sm text-slate-500">No active lease found.</p>
        </GlassCard>
      )}

      {/* Payment history */}
      <div>
        <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 px-1">Payment History</p>

        {visiblePayments.length === 0 ? (
          <GlassCard className="p-8 text-center">
            <p className="text-sm text-slate-500">No payments recorded yet.</p>
          </GlassCard>
        ) : (
          <div className="space-y-3">
            {visiblePayments.map((p) => {
              const label = new Date(p.dueDate).toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              });

              return (
                <GlassCard key={p._id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {Number(p.amount ?? lease?.monthlyRent).toLocaleString()} ETB
                    </p>
                  </div>
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full font-medium border ${
                      STATUS_STYLES[p.status] ?? "text-slate-600 bg-slate-100 border-slate-200"
                    }`}
                  >
                    {p.status}
                  </span>
                </GlassCard>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
