import { useEffect, useState } from "react";
import { GlassCard } from "../../components/ui";

function StatCard({ label, value, sub }) {
  return (
    <GlassCard className="p-5">
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">{label}</p>
      <p className="text-2xl font-bold text-slate-900 tracking-tight">{value}</p>
      {sub && <p className="text-xs text-slate-500 mt-1 font-medium">{sub}</p>}
    </GlassCard>
  );
}

function greeting(firstName) {
  const hour = new Date().getHours();
  const time = hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening";
  return `Good ${time}, ${firstName} 👋`;
}

const STATUS_COLORS = {
  pending: "text-amber-800 bg-amber-50 border-amber-200",
  "in-progress": "text-sky-800 bg-sky-50 border-sky-200",
  completed: "text-emerald-800 bg-emerald-50 border-emerald-200",
  open: "text-amber-800 bg-amber-50 border-amber-200",
};

export default function RenterDashboard({ navigate, user }) {
  const [lease, setLease] = useState(null);
  const [maintenance, setMaintenance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const [leaseRes, maintRes] = await Promise.all([
          fetch("/api/leases/mine", { credentials: "include" }),
          fetch("/api/maintenance/mine?limit=3", { credentials: "include" }),
        ]);

        const leaseData = await leaseRes.json();
        const maintData = await maintRes.json();

        if (leaseRes.ok) setLease(leaseData.lease || leaseData);
        if (maintRes.ok) setMaintenance(maintData.requests || maintData || []);
      } catch (err) {
        setError("Failed to load dashboard.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <div className="text-sm text-slate-500">Loading...</div>;

  const unit = lease?.unit;
  const property = unit?.property;
  const nextPayment = lease
    ? new Date(
        new Date().getFullYear(),
        new Date().getMonth() + 1,
        1
      ).toLocaleDateString("en-US", { month: "long", day: "numeric" })
    : null;

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          {greeting(user?.firstName ?? "there")}
        </h1>
        <p className="text-sm text-slate-500 mt-1">Here's what's going on with your rental.</p>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl border border-rose-200 bg-rose-50 text-sm text-rose-700">
          {error}
        </div>
      )}

      {/* My Home card */}
      {lease ? (
        <GlassCard
          className="p-5 cursor-pointer hover:bg-slate-50/70 transition-all group"
          onClick={() => navigate("my-home")}
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">My Home</p>
            <span className="text-xs font-semibold text-indigo-600 group-hover:translate-x-0.5 transition-transform">
              View details →
            </span>
          </div>
          <p className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
            {property?.name ?? "—"} · Unit {unit?.unitNumber ?? "—"}
          </p>
          <p className="text-xs text-slate-500 mt-1">{property?.address ?? "—"}</p>
        </GlassCard>
      ) : (
        <GlassCard className="p-8 text-center">
          <p className="text-sm text-slate-500">No active lease found.</p>
        </GlassCard>
      )}

      {/* Stats row */}
      {lease && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <StatCard
            label="Monthly Rent"
            value={`${Number(lease.monthlyRent).toLocaleString()} ETB`}
          />
          <StatCard
            label="Next Payment"
            value={nextPayment}
            sub="Due on the 1st"
          />
        </div>
      )}

      {/* Maintenance summary */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">Recent Maintenance</p>
          <button
            onClick={() => navigate("maintenance")}
            className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold transition-colors cursor-pointer"
          >
            View all →
          </button>
        </div>

        {maintenance.length === 0 ? (
          <GlassCard className="p-8 text-center">
            <p className="text-sm text-slate-500">No maintenance requests yet.</p>
            <button
              onClick={() => navigate("new-maintenance")}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 mt-2.5 inline-block cursor-pointer transition-colors"
            >
              + Submit a request
            </button>
          </GlassCard>
        ) : (
          <div className="space-y-3">
            {maintenance.map((req) => (
              <GlassCard
                key={req._id}
                className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50/70 transition-colors"
                onClick={() => navigate("maintenance-detail", { id: req._id })}
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{req.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {new Date(req.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-medium border ${
                    STATUS_COLORS[req.status] ?? "text-slate-600 bg-slate-100 border-slate-200"
                  }`}
                >
                  {req.status}
                </span>
              </GlassCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
