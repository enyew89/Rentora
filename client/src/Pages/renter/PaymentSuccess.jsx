import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { GlassCard, PageHeader, PrimaryButton } from "../../components/ui";

export default function PaymentSuccess({ navigate }) {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("checking");

  const tx_ref = searchParams.get("trx_ref") || searchParams.get("tx_ref");

  useEffect(() => {
    if (!tx_ref) {
      setStatus("error");
      return;
    }

    async function verify() {
      try {
        const res = await fetch(`/api/payments/verify/${tx_ref}`, {
          credentials: "include",
        });
        const data = await res.json();
        setStatus(data.status === "paid" ? "paid" : "pending");
      } catch {
        setStatus("error");
      }
    }

    verify();
  }, [tx_ref]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-transparent p-4">
      <div className="w-full max-w-md space-y-6">
        <PageHeader title="Payment" subtitle="Verifying your payment…" />

        <GlassCard className="p-8 text-center space-y-5">
          {status === "checking" && (
            <div className="space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mx-auto">
                <Clock size={28} className="animate-pulse" />
              </div>
              <p className="text-slate-500 text-sm">Confirming with Chapa…</p>
            </div>
          )}

          {status === "paid" && (
            <div className="space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto mb-3">
                <CheckCircle2 size={30} />
              </div>
              <p className="text-slate-900 font-bold text-xl">Payment Confirmed</p>
              <p className="text-slate-500 text-xs leading-relaxed max-w-xs mx-auto">
                Your rent payment has been received successfully.
              </p>
            </div>
          )}

          {status === "pending" && (
            <div className="space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mx-auto mb-3">
                <Clock size={30} />
              </div>
              <p className="text-slate-900 font-bold text-xl">Payment Pending</p>
              <p className="text-slate-500 text-xs leading-relaxed max-w-xs mx-auto">
                We haven't received confirmation yet. This can take a few minutes.
                Check your payments page shortly.
              </p>
            </div>
          )}

          {status === "error" && (
            <div className="space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 mx-auto mb-3">
                <AlertCircle size={30} />
              </div>
              <p className="text-slate-900 font-bold text-xl">Something went wrong</p>
              <p className="text-slate-500 text-xs leading-relaxed max-w-xs mx-auto">
                We couldn't verify your payment. Please check your payments page.
              </p>
            </div>
          )}

          <div className="pt-2">
            <PrimaryButton
              onClick={() => navigate ? navigate("payments") : (window.location.href = "/renter/dashboard/payments")}
              className="w-full py-3"
            >
              Go to My Payments
            </PrimaryButton>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
