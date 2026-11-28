import { useState, useEffect } from "react";
import { Wrench, Mail, MessageSquare, Droplets, Zap } from "lucide-react";
import { GlassCard } from "../../components/ui";

const STATUS_OPTIONS = [
  { value: "pending", label: "Pending", color: "text-amber-800 bg-amber-50 border-amber-200" },
  { value: "in-progress", label: "In progress", color: "text-sky-800 bg-sky-50 border-sky-200" },
  { value: "completed", label: "Completed", color: "text-emerald-800 bg-emerald-50 border-emerald-200" },
  { value: "rejected", label: "Rejected", color: "text-rose-800 bg-rose-50 border-rose-200" },
];

const PRIORITY_STYLES = {
  low: "text-slate-500",
  medium: "text-amber-700 font-semibold",
  high: "text-orange-700 font-semibold",
  urgent: "text-rose-700 font-bold",
};

function getStatusStyle(status) {
  return STATUS_OPTIONS.find((s) => s.value === status)?.color ?? "text-slate-600 bg-slate-100 border-slate-200";
}

function getStatusLabel(status) {
  return STATUS_OPTIONS.find((s) => s.value === status)?.label ?? status;
}

export default function Maintenance() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => { fetchMaintenance(); }, []);

  async function fetchMaintenance() {
    try {
      setLoading(true);
      const res = await fetch("/api/maintenance", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch maintenance requests");
      const data = await res.json();
      setRequests(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id, newStatus) {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/maintenance/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      const updated = await res.json();
      setRequests((prev) => prev.map((r) => (r._id === id ? { ...r, status: updated.status } : r)));
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  }

  const counts = {
    pending: requests.filter((r) => r.status === "pending").length,
    "in-progress": requests.filter((r) => r.status === "in-progress").length,
    completed: requests.filter((r) => r.status === "completed").length,
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Maintenance</h1>
          <p className="text-sm text-slate-500 mt-1">Track and manage repair requests.</p>
        </div>
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <GlassCard key={i} className="p-5 animate-pulse">
              <div className="h-4 bg-slate-200 rounded w-1/3 mb-2" />
              <div className="h-3 bg-slate-100 rounded w-1/2" />
            </GlassCard>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Maintenance</h1>
          <p className="text-sm text-slate-500 mt-1">Track and manage repair requests.</p>
        </div>
        <GlassCard className="p-8 text-center border-rose-200">
          <p className="text-rose-600 text-sm">{error}</p>
          <button onClick={fetchMaintenance} className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 mt-2 transition-colors cursor-pointer">
            Try again
          </button>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Maintenance</h1>
        <p className="text-sm text-slate-500 mt-1">Track and manage repair requests.</p>
      </div>

      <div className="grid grid-cols-3 gap-3.5">
        <GlassCard className="p-4 text-center" accent="amber">
          <p className="text-2xl font-bold text-amber-700 tracking-tight">{counts.pending}</p>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Pending</p>
        </GlassCard>
        <GlassCard className="p-4 text-center" accent="blue">
          <p className="text-2xl font-bold text-sky-700 tracking-tight">{counts["in-progress"]}</p>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">In progress</p>
        </GlassCard>
        <GlassCard className="p-4 text-center" accent="green">
          <p className="text-2xl font-bold text-emerald-700 tracking-tight">{counts.completed}</p>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Completed</p>
        </GlassCard>
      </div>

      <div>
        <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 px-1">All requests</p>
        {requests.length === 0 ? (
          <GlassCard className="p-12 text-center">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-xl mx-auto mb-3 text-slate-600">
              <Wrench size={22} />
            </div>
            <p className="text-base font-semibold text-slate-900 mb-1">No requests yet</p>
            <p className="text-xs text-slate-500">
              Maintenance requests from your renters will appear here.
            </p>
          </GlassCard>
        ) : (
          <div className="space-y-3">
            {requests.map((m) => {
              const isExpanded = expandedId === m._id;
              const renterName = m.renter
                ? [m.renter.firstName, m.renter.lastName].filter(Boolean).join(" ") || "Renter"
                : "Renter";

              const isLeak = m.title?.toLowerCase().includes("leak");
              const isElectr = m.title?.toLowerCase().includes("electr");

              return (
                <GlassCard key={m._id} className="overflow-hidden">
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : m._id)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-slate-50/70 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                      <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-sm shrink-0 text-slate-700">
                        {isLeak ? <Droplets size={16} className="text-sky-600" /> : isElectr ? <Zap size={16} className="text-amber-600" /> : <Wrench size={16} className="text-indigo-600" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-slate-900 truncate">{m.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {renterName}
                          {m.unit?.unitNumber && " · Unit " + m.unit.unitNumber}
                          {m.unit?.property?.name && " · " + m.unit.property.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 ml-3">
                      <span className="text-xs text-slate-400 hidden sm:block">
                        {new Date(m.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </span>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium border ${getStatusStyle(m.status)}`}>
                        {getStatusLabel(m.status)}
                      </span>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-5 pb-5 border-t border-slate-100 pt-4 space-y-4 bg-slate-50/50">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Description</p>
                        <p className="text-sm text-slate-700 leading-relaxed">{m.description}</p>
                      </div>
                      <div className="flex flex-wrap gap-5 text-xs">
                        <div>
                          <span className="text-slate-500">Priority: </span>
                          <span className={`font-semibold capitalize ${PRIORITY_STYLES[m.priority] ?? ""}`}>
                            {m.priority}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500">Submitted: </span>
                          <span className="text-slate-700">
                            {new Date(m.createdAt).toLocaleDateString("en-US", {
                              month: "long", day: "numeric", year: "numeric",
                            })}
                          </span>
                        </div>
                        {m.renter?.phoneNumber && (
                          <div>
                            <span className="text-slate-500">Phone: </span>
                            <span className="text-slate-700">{m.renter.phoneNumber}</span>
                          </div>
                        )}
                      </div>
                      {m.renter?.username && (
                        <div className="flex gap-2 pt-1">
                          <a
                            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(m.renter.username)}`}
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 transition-all shadow-2xs"
                          >
                            <Mail size={13} /> Email renter
                          </a>
                          {m.renter.phoneNumber && (
                            <a
                              href={`https://wa.me/${m.renter.phoneNumber.replace(/[^0-9]/g, "")}`}
                              target="_blank" rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 transition-all shadow-2xs"
                            >
                              <MessageSquare size={13} /> WhatsApp
                            </a>
                          )}
                        </div>
                      )}
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Update status</p>
                        <div className="flex flex-wrap gap-2">
                          {STATUS_OPTIONS.map((opt) => (
                            <button
                              key={opt.value}
                              disabled={m.status === opt.value || updatingId === m._id}
                              onClick={() => updateStatus(m._id, opt.value)}
                              className={`text-xs px-3 py-1.5 rounded-xl font-medium border transition-all cursor-pointer ${
                                m.status === opt.value
                                  ? `${opt.color} ring-1 ring-slate-400`
                                  : "text-slate-600 bg-white border-slate-200 hover:bg-slate-50 hover:text-slate-900"
                              } disabled:opacity-50`}
                            >
                              {updatingId === m._id ? "..." : opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </GlassCard>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
