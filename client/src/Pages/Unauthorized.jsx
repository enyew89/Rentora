import { Link } from "react-router-dom";
import { ShieldAlert, ArrowLeft } from "lucide-react";

export default function Unauthorized() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex items-center justify-center px-6 relative selection:bg-indigo-500/20 selection:text-indigo-900">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed top-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-rose-100/40 rounded-full blur-[140px]" />

      <div className="text-center max-w-md relative z-10 rounded-3xl border border-slate-200/80 bg-white p-10 shadow-xl shadow-slate-200/50">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 mx-auto mb-6 shadow-sm">
          <ShieldAlert size={32} />
        </div>

        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">
          403
        </h1>

        <h2 className="text-xl font-bold text-slate-800 mb-3">
          Access Denied
        </h2>

        <p className="text-slate-500 text-sm mb-8 leading-relaxed">
          You don't have permission to access this page.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 active:scale-[0.98] transition-all shadow-sm"
        >
          <ArrowLeft size={16} />
          Go Home
        </Link>
      </div>
    </div>
  );
}
