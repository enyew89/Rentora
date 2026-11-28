import { useEffect, useState } from "react";
import { Wrench, Lock, Plus } from "lucide-react";
import { GlassCard, PageHeader, PrimaryButton } from "../../components/ui";

const STATUS_STYLES = {
  open: "text-amber-700 bg-amber-50 border-amber-200",
  pending: "text-amber-700 bg-amber-50 border-amber-200",
  "in-progress": "text-sky-700 bg-sky-50 border-sky-200",
  completed: "text-emerald-700 bg-emerald-50 border-emerald-200",
  closed: "text-slate-600 bg-slate-100 border-slate-200",
};

const PRIORITY_STYLES = {
  low: "text-slate-500",
  medium: "text-amber-600 font-semibold",
  high: "text-orange-600 font-semibold",
  urgent: "text-rose-600 font-bold",
};

export default function RenterMaintenance({ navigate, user }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchRequests() {
      try {
        const res = await fetch("/api/maintenance/mine", { credentials: "include" });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load requests.");
        setRequests(data.requests || data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchRequests();
  }, []);

  const hasLease = user?.hasLeases;

  if (loading) return <div className="text-sm text-slate-500">Loading...</div>;

  return (
    <div className="space-y-6 max-w-xl">
      <div className="flex items-start justify-between">
        <PageHeader
          title="Maintenance"
          subtitle="Track and submit maintenance requests."
        />
        {hasLease && (
          <PrimaryButton onClick={() => navigate("new-maintenance")} className="shrink-0">
            <Plus size={16} /> New
          </PrimaryButton>
        )}
      </div>

      {!hasLease && (
        <GlassCard className="p-8 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-3 text-slate-500 shadow-sm">
            <Lock size={20} />
          </div>
          <p className="text-base font-semibold text-slate-900 mb-1">No active lease</p>
          <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
            You need an active rental to submit maintenance requests. Accept an invitation to get started.
          </p>
        </GlassCard>
      )}

      {error && (
        <div className="p-3.5 rounded-xl border border-rose-200 bg-rose-50 text-sm text-rose-700">
          {error}
        </div>
      )}

      {requests.length === 0 ? (
        <GlassCard className="p-10 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-3 text-slate-500 shadow-sm">
            <Wrench size={22} />
          </div>
          <p className="text-base font-semibold text-slate-900 mb-1">No requests yet</p>
          <p className="text-xs text-slate-500 mb-5 max-w-sm">
            Submit a request and your landlord will be notified.
          </p>
          <PrimaryButton onClick={() => navigate("new-maintenance")}>
            Submit a request
          </PrimaryButton>
        </GlassCard>
      ) : (
        <div className="space-y-3">
          {requests.map((req) => (
            <GlassCard
              key={req._id}
              className="p-5 cursor-pointer hover:border-slate-300 hover:shadow-sm transition-all"
              onClick={() => navigate("maintenance-detail", { id: req._id })}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{req.title}</p>
                  {req.unit && (
                    <p className="text-xs text-slate-500 mt-0.5">
                      {req.unit.property?.name ? `${req.unit.property.name} — ` : ""}Unit {req.unit.unitNumber ?? "?"}
                    </p>
                  )}
                  <p className="text-xs text-slate-400 mt-1">
                    Submitted{" "}
                    {new Date(req.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                    {req.priority && (
                      <span className={`ml-2 font-medium ${PRIORITY_STYLES[req.priority] ?? ""}`}>
                        · {req.priority}
                      </span>
                    )}
                  </p>
                </div>
                <span
                  className={`shrink-0 text-xs px-2.5 py-1 rounded-full font-medium border ${
                    STATUS_STYLES[req.status] ?? "text-slate-600 bg-slate-100 border-slate-200"
                  }`}
                >
                  {req.status}
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}
