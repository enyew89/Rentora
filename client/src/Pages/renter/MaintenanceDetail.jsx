import { useEffect, useState } from "react";
import { GlassCard, BackButton } from "../../components/ui";

const STEPS = ["open", "in-progress", "completed"];

const STEP_LABELS = {
  open: "Request submitted",
  "in-progress": "In progress",
  completed: "Completed",
};

const STATUS_STYLES = {
  open: "text-amber-700 bg-amber-50 border-amber-200",
  pending: "text-amber-700 bg-amber-50 border-amber-200",
  "in-progress": "text-sky-700 bg-sky-50 border-sky-200",
  completed: "text-emerald-700 bg-emerald-50 border-emerald-200",
};

const PRIORITY_STYLES = {
  low: "text-slate-500",
  medium: "text-amber-600 font-semibold",
  high: "text-orange-600 font-semibold",
  urgent: "text-rose-600 font-bold",
};

function Row({ label, value }) {
  return (
    <div className="flex justify-between items-center py-2.5 border-b border-slate-100 last:border-0 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="text-slate-900 font-medium">{value}</span>
    </div>
  );
}

export default function MaintenanceDetail({ navigate, params }) {
  const id = params?.id;
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setError("Request ID missing.");
      setLoading(false);
      return;
    }

    async function fetchRequest() {
      try {
        const res = await fetch(`/api/maintenance/${id}`, { credentials: "include" });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load request.");
        setRequest(data.request || data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchRequest();
  }, [id]);

  if (loading) return <div className="text-sm text-slate-500">Loading...</div>;

  if (error || !request) {
    return (
      <div className="space-y-4">
        <BackButton onClick={() => navigate("maintenance")} label="Maintenance" />
        <div className="text-sm text-rose-600">{error || "Request not found."}</div>
      </div>
    );
  }

  const currentStepIndex = STEPS.indexOf(request.status);

  return (
    <div className="space-y-6 max-w-xl">
      <BackButton onClick={() => navigate("maintenance")} label="Maintenance" />

      {/* Header */}
      <div className="flex items-start justify-between pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">{request.title}</h1>
          <p className="text-xs text-slate-500 mt-1">
            Submitted{" "}
            {new Date(request.createdAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>
        <span
          className={`text-xs px-2.5 py-1 rounded-full font-medium border ${
            STATUS_STYLES[request.status] ?? "text-slate-600 bg-slate-100 border-slate-200"
          }`}
        >
          {request.status}
        </span>
      </div>

      {/* Details */}
      <GlassCard className="p-5">
        {request.priority && (
          <Row
            label="Priority"
            value={
              <span className={PRIORITY_STYLES[request.priority] ?? ""}>
                {request.priority}
              </span>
            }
          />
        )}
        <Row label="Unit" value={`Unit ${request.unit?.unitNumber ?? "—"}`} />
        <Row label="Property" value={request.unit?.property?.name ?? "—"} />
      </GlassCard>

      {/* Description */}
      {request.description && (
        <div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 px-1">Description</p>
          <GlassCard className="p-5">
            <p className="text-sm text-slate-700 leading-relaxed">{request.description}</p>
          </GlassCard>
        </div>
      )}

      {/* Status timeline */}
      <div>
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 px-1">Progress</p>
        <GlassCard className="p-5">
          <div className="space-y-4">
            {STEPS.map((step, i) => {
              const done = i <= currentStepIndex;
              const active = i === currentStepIndex;
              return (
                <div key={step} className="flex items-center gap-3.5">
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 transition-all ${
                      done
                        ? active
                          ? "bg-slate-900 text-white shadow-sm"
                          : "bg-emerald-600 text-white shadow-sm"
                        : "bg-slate-100 border border-slate-200 text-slate-400"
                    }`}
                  >
                    {done && !active ? "✓" : i + 1}
                  </div>
                  <p className={`text-sm ${done ? "text-slate-900 font-medium" : "text-slate-400"}`}>
                    {STEP_LABELS[step]}
                  </p>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>

      {/* Landlord notes */}
      {request.landlordNotes && (
        <div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 px-1">Landlord Notes</p>
          <GlassCard className="p-5">
            <p className="text-sm text-slate-700 leading-relaxed">{request.landlordNotes}</p>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
