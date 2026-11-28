import { useEffect, useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Building2, Home } from "lucide-react";

export default function Workspace() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const fetched = useRef(false);

  useEffect(() => {
    if (fetched.current) return;
    fetched.current = true;

    fetch("/api/auth/me", { credentials: "include" })
      .then((res) => {
        if (!res.ok) throw new Error("Not authenticated");
        return res.json();
      })
      .then((data) => {
        const u = data.user;
        setUser(u);
        setLoading(false);

        // Redirect if only one role — do it here, not during render
        if (u.hasProperties && !u.hasLeases) {
          navigate("/landlord/dashboard", { replace: true });
        } else if (!u.hasProperties && u.hasLeases) {
          navigate("/renter/dashboard", { replace: true });
        }
      })
      .catch(() => {
        navigate("/login", { replace: true });
      });
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center">
        <p className="text-sm text-slate-400">Loading...</p>
      </div>
    );
  }

  const hasProperties = user?.hasProperties;
  const hasLeases = user?.hasLeases;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col justify-center items-center px-4 py-12 relative selection:bg-indigo-500/20 selection:text-indigo-900">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed top-[-180px] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-100/60 rounded-full blur-[150px]" />
      <div className="pointer-events-none fixed bottom-[-100px] right-20 w-[500px] h-[400px] bg-sky-100/40 rounded-full blur-[130px]" />

      <div className="relative z-10 w-full max-w-xl">
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center justify-center mb-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-sky-600 rounded-2xl flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
              <Building2 size={22} strokeWidth={2.5} />
            </div>
          </Link>
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-xs uppercase tracking-widest text-indigo-600 font-semibold">
              Rentora
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Your workspace
          </h1>
          <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto leading-relaxed">
            {hasProperties && hasLeases
              ? "You have both landlord and renter access. Choose where to go."
              : "Welcome to Rentora. Add a property or accept an invitation to get started."}
          </p>
        </div>

        <div className="space-y-4">
          {hasProperties && (
            <button
              onClick={() => navigate("/landlord/dashboard")}
              className="w-full text-left p-6 rounded-2xl border border-slate-200/80 bg-white hover:bg-slate-50/80 hover:border-slate-300 shadow-sm hover:shadow-md transition-all duration-200 group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 group-hover:scale-105 transition-transform">
                  <Building2 size={22} />
                </div>
                <div className="flex-1">
                  <p className="text-base font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    Landlord Dashboard
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Manage your properties, units, and renters
                  </p>
                </div>
                <span className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-slate-900 group-hover:bg-slate-200/80 transition-all">
                  →
                </span>
              </div>
            </button>
          )}

          {hasLeases && (
            <button
              onClick={() => navigate("/renter/dashboard")}
              className="w-full text-left p-6 rounded-2xl border border-slate-200/80 bg-white hover:bg-slate-50/80 hover:border-slate-300 shadow-sm hover:shadow-md transition-all duration-200 group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 group-hover:scale-105 transition-transform">
                  <Home size={22} />
                </div>
                <div className="flex-1">
                  <p className="text-base font-semibold text-slate-900 group-hover:text-emerald-600 transition-colors">
                    Renter Dashboard
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    View your rental, payments, and maintenance
                  </p>
                </div>
                <span className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-slate-900 group-hover:bg-slate-200/80 transition-all">
                  →
                </span>
              </div>
            </button>
          )}

          {!hasProperties && !hasLeases && (
            <div className="space-y-4">
              <button
                onClick={() => navigate("/landlord/dashboard")}
                className="w-full text-left p-6 rounded-2xl border border-slate-200/80 bg-white hover:bg-slate-50/80 hover:border-slate-300 shadow-sm hover:shadow-md transition-all duration-200 group cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 group-hover:scale-105 transition-transform">
                    <Building2 size={22} />
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      Add a property
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Start as a landlord — list your first property
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-slate-900 group-hover:bg-slate-200/80 transition-all">
                    →
                  </span>
                </div>
              </button>

              <button
                onClick={() => navigate("/renter/dashboard")}
                className="w-full text-left p-6 rounded-2xl border border-slate-200/80 bg-white hover:bg-slate-50/80 hover:border-slate-300 shadow-sm hover:shadow-md transition-all duration-200 group cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 group-hover:scale-105 transition-transform">
                    <Home size={22} />
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-semibold text-slate-900 group-hover:text-emerald-600 transition-colors">
                      View your rentals
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Check for invitations from landlords
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-slate-900 group-hover:bg-slate-200/80 transition-all">
                    →
                  </span>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
