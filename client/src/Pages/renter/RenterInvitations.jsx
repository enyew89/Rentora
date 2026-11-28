import { useEffect, useState } from "react";
import { Mail } from "lucide-react";

export default function RenterInvitations({ navigate }) {
  const [invitations, setInvitations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionId, setActionId] = useState(null);

  useEffect(() => {
    fetchInvitations();
  }, []);

  async function fetchInvitations() {
    try {
      setLoading(true);
      const res = await fetch("/api/invitations/mine", { credentials: "include" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to load invitations.");
      setInvitations(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAccept(id) {
    try {
      setActionId(id);
      const res = await fetch(`/api/invitations/${id}/accept`, {
        method: "PATCH",
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to accept.");
      setInvitations((prev) => prev.filter((inv) => inv._id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setActionId(null);
    }
  }

  async function handleDecline(id) {
    try {
      setActionId(id);
      const res = await fetch(`/api/invitations/${id}/decline`, {
        method: "PATCH",
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to decline.");
      setInvitations((prev) => prev.filter((inv) => inv._id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setActionId(null);
    }
  }

  if (loading) {
    return <p className="text-sm text-slate-500">Loading invitations...</p>;
  }

  return (
    <div className="space-y-6 max-w-xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Rental Invitations</h1>
        <p className="text-sm text-slate-500 mt-1">Review pending offers from landlords.</p>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl border border-rose-200 bg-rose-50 text-sm text-rose-700">
          {error}
        </div>
      )}

      {invitations.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-xl mx-auto mb-3 text-slate-600">
            <Mail size={22} />
          </div>
          <p className="text-base font-semibold text-slate-900 mb-1">No pending invitations</p>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            When a landlord invites you to a unit, it will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {invitations.map((inv) => {
            const unit = inv.unit;
            const property = unit?.property;
            const landlord = inv.landlord;

            return (
              <div
                key={inv._id}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm"
              >
                <div className="space-y-1">
                  <p className="text-base font-bold text-slate-900">
                    {property?.name || "Property"}
                  </p>
                  <p className="text-xs text-slate-500">
                    Unit {unit?.unitNumber || "?"}
                    {property?.address ? ` · ${property.address}` : ""}
                  </p>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 border border-slate-100 rounded-xl p-3">
                  <p className="flex justify-between">
                    <span>Monthly rent:</span>
                    <span className="text-slate-900 font-semibold">
                      {Number(unit?.rentAmount || 0).toLocaleString()} ETB
                    </span>
                  </p>
                  {landlord && (
                    <p className="flex justify-between">
                      <span>Landlord:</span>
                      <span className="text-slate-800 font-medium">
                        {landlord.firstName} {landlord.lastName}
                      </span>
                    </p>
                  )}
                  <p className="flex justify-between">
                    <span>Invited:</span>
                    <span className="text-slate-500">
                      {new Date(inv.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </p>
                </div>

                <div className="flex gap-2.5 pt-1">
                  <button
                    onClick={() => handleDecline(inv._id)}
                    disabled={actionId === inv._id}
                    className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all disabled:opacity-50 cursor-pointer bg-white"
                  >
                    {actionId === inv._id ? "..." : "Decline"}
                  </button>
                  <button
                    onClick={() => handleAccept(inv._id)}
                    disabled={actionId === inv._id}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-all disabled:opacity-50 shadow-xs cursor-pointer"
                  >
                    {actionId === inv._id ? "..." : "Accept"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
