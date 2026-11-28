import { useEffect, useState } from "react";
import { Mail, MessageSquare, Copy, Check, Home } from "lucide-react";
import { GlassCard, PageHeader } from "../../components/ui";

function Row({ label, value }) {
  return (
    <div className="flex justify-between items-center py-2.5 border-b border-slate-100 last:border-0 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="text-slate-900 font-medium">{value}</span>
    </div>
  );
}

export default function MyHome() {
  const [lease, setLease] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function copyPhone(number) {
    navigator.clipboard.writeText(number).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  useEffect(() => {
    async function fetchLease() {
      try {
        const res = await fetch("/api/leases/mine", { credentials: "include" });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load lease.");
        setLease(data.lease || data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchLease();
  }, []);

  if (loading) return <div className="text-sm text-slate-500">Loading...</div>;

  if (error || !lease) {
    return (
      <div className="space-y-6">
        <PageHeader title="My Home" subtitle="Your rental details" />
        {error ? (
          <div className="text-sm text-rose-600">{error}</div>
        ) : (
          <GlassCard className="p-10 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-4 text-slate-700 shadow-inner">
              <Home size={26} />
            </div>
            <p className="text-lg font-bold text-slate-900 mb-2">No rental yet</p>
            <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
              You don’t have an active lease. Once a landlord invites you to a unit and you accept, your rental details will appear here.
            </p>
            <p className="text-xs text-slate-400 mt-4">
              Check your <span className="text-indigo-600 font-medium">Invitations</span> tab to see if you have any pending offers.
            </p>
          </GlassCard>
        )}
      </div>
    );
  }

  const unit = lease.unit;
  const property = unit?.property;
  const landlord = property?.landlord;

  const leaseStart = lease.startDate
    ? new Date(lease.startDate).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "—";

  return (
    <div className="space-y-6 max-w-xl">
      <PageHeader
        title="My Home"
        subtitle={property ? `${property.name} · ${property.address}` : "Your rental"}
      />

      {/* Property & unit details */}
      <GlassCard className="p-5">
        <Row label="Property" value={property?.name ?? "—"} />
        <Row label="Unit" value={unit?.unitNumber ?? "—"} />
        <Row label="Address" value={property?.address ?? "—"} />
        <Row
          label="Bedrooms"
          value={unit?.bedrooms != null ? `${unit.bedrooms} bedroom${unit.bedrooms !== 1 ? "s" : ""}` : "—"}
        />
        <Row
          label="Bathrooms"
          value={unit?.bathrooms != null ? `${unit.bathrooms} bathroom${unit.bathrooms !== 1 ? "s" : ""}` : "—"}
        />
        {unit?.floor != null && <Row label="Floor" value={`Floor ${unit.floor}`} />}
      </GlassCard>

      {/* Lease details */}
      <div>
        <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5 px-1">Lease</p>
        <GlassCard className="p-5">
          <Row label="Monthly Rent" value={`${Number(lease.monthlyRent).toLocaleString()} ETB`} />
          <Row label="Lease Start" value={leaseStart} />
          <Row
            label="Status"
            value={
              <span className="text-emerald-700 font-semibold capitalize">
                {lease.status ?? "Active"}
              </span>
            }
          />
        </GlassCard>
      </div>

      {/* Landlord contact */}
      {landlord && (
        <div>
          <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5 px-1">Your Landlord</p>
          <GlassCard className="p-5">
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-sm font-bold text-slate-800">
                {(landlord.firstName?.[0] ?? "") + (landlord.lastName?.[0] ?? "")}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {[landlord.firstName, landlord.lastName].filter(Boolean).join(" ") || "Landlord"}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {landlord.username || landlord.email || ""}
                </p>
              </div>
            </div>

            <div className="flex gap-2.5 pt-2 border-t border-slate-100">
              {(landlord.username || landlord.email) && (
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(landlord.username || landlord.email)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 text-center text-xs font-medium py-2 px-3 rounded-xl border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-all bg-white shadow-2xs"
                >
                  <Mail size={13} /> Email
                </a>
              )}
              {landlord.phoneNumber && (
                <a
                  href={`https://wa.me/${landlord.phoneNumber.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 text-center text-xs font-medium py-2 px-3 rounded-xl border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-all bg-white shadow-2xs"
                >
                  <MessageSquare size={13} /> WhatsApp
                </a>
              )}
              {landlord.phoneNumber && (
                <button
                  onClick={() => copyPhone(landlord.phoneNumber)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 text-center text-xs font-medium py-2 px-3 rounded-xl border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-all cursor-pointer bg-white shadow-2xs"
                  style={{ color: copied ? "#059669" : undefined }}
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              )}
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
