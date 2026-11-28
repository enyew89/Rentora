import { Link } from "react-router-dom";
import {
  Building2,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  CreditCard,
  Users,
  CheckCircle2,
} from "lucide-react";

export default function Home() {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const footerLinks = {
    Product: ["Features", "Pricing"],
    Company: ["About", "Contact"],
    Legal: ["Privacy", "Terms"],
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-indigo-500/20 selection:text-indigo-900 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed top-[-250px] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-indigo-100/70 via-sky-50/50 to-transparent rounded-full blur-[160px]" />
      <div className="pointer-events-none fixed top-[40%] right-[-100px] w-[500px] h-[500px] bg-purple-100/40 rounded-full blur-[140px]" />

      {/* NAVBAR */}
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 lg:px-8 pt-4">
        <nav className="max-w-[1280px] mx-auto rounded-2xl bg-white/80 backdrop-blur-xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between px-5 sm:px-8 py-3.5">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-sky-600 text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
                <Building2 size={18} strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">
                Rentora
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="px-4 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-all duration-150"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="hidden sm:inline-flex px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-all duration-150"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="px-5 py-2 text-sm font-semibold text-white bg-slate-900 rounded-xl shadow-sm hover:bg-slate-800 hover:scale-[1.02] active:scale-100 transition-all duration-150"
              >
                Get Started
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="pt-36 pb-20 sm:pt-44 sm:pb-28 lg:pt-52 lg:pb-36 relative z-10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm mb-8 animate-pulse-subtle">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-semibold text-slate-700 tracking-wide uppercase">
                Modern Real Estate Operations
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-[4.5rem] font-extrabold tracking-tight leading-[1.08] text-slate-900">
              Property management
              <br />
              <span className="bg-gradient-to-r from-indigo-600 via-sky-600 to-slate-900 bg-clip-text text-transparent">
                that just works
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-xl mx-auto leading-relaxed">
              Collect rent, track maintenance, and manage tenants from one dashboard.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="group inline-flex items-center gap-2.5 px-8 py-3.5 text-base font-semibold text-white bg-slate-900 rounded-xl shadow-lg shadow-slate-900/10 hover:bg-slate-800 hover:shadow-slate-900/20 hover:scale-[1.02] active:scale-100 transition-all duration-200 cursor-pointer"
              >
                Start for free
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </div>

          {/* Interactive UI showcase preview card */}
          <div className="mt-16 sm:mt-24 max-w-4xl mx-auto">
            <div className="relative rounded-3xl border border-slate-200/80 bg-white/95 p-4 sm:p-6 shadow-2xl shadow-slate-200/60 backdrop-blur-xl">
              {/* Window controls bar */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-400" />
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="ml-2 text-xs font-medium text-slate-400">rentora.app/dashboard</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Real-time Live Sync</span>
                </div>
              </div>

              {/* Preview content grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span>Occupancy Rate</span>
                    <TrendingUp size={14} className="text-emerald-600" />
                  </div>
                  <p className="text-2xl font-bold text-slate-900">94%</p>
                  <div className="mt-3 h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-indigo-600 to-sky-500 rounded-full w-[94%]" />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-2">16 of 17 units occupied</p>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span>Rent Collected</span>
                    <CreditCard size={14} className="text-sky-600" />
                  </div>
                  <p className="text-2xl font-bold text-slate-900">450,000 <span className="text-xs font-normal text-slate-500">ETB</span></p>
                  <p className="text-[11px] text-emerald-600 font-medium mt-3 flex items-center gap-1">
                    <CheckCircle2 size={12} />
                    100% on-time this month
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span>Active Tenants</span>
                    <Users size={14} className="text-indigo-600" />
                  </div>
                  <p className="text-2xl font-bold text-slate-900">16</p>
                  <p className="text-[11px] text-slate-500 mt-3 flex items-center gap-1">
                    <ShieldCheck size={12} className="text-indigo-600" />
                    All leases verified
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white relative z-10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-600 to-sky-600 text-white">
                <Building2 size={15} strokeWidth={2.5} />
              </div>
              <span className="text-base font-bold text-slate-900 tracking-tight">Rentora</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-slate-500">
              {Object.values(footerLinks).flat().map((link) => (
                <a key={link} href="#" className="hover:text-slate-900 transition-colors duration-150">{link}</a>
              ))}
            </div>
            <p className="text-xs text-slate-400">&copy; {new Date().getFullYear()} Rentora</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
