import { Link } from "react-router-dom";
import { Building2, Sparkles, Compass, Users } from "lucide-react";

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

export default function About() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-indigo-500/20 selection:text-indigo-900 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed top-[-250px] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-indigo-100/70 via-sky-50/50 to-transparent rounded-full blur-[160px]" />

      {/* NAVBAR */}
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 lg:px-8 pt-4">
        <nav className="max-w-[1280px] mx-auto rounded-2xl bg-white/80 backdrop-blur-xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between px-5 sm:px-8 py-3.5">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-sky-600 text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
                <Building2 size={18} strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">Rentora</span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-all duration-150 ${
                    item.path === "/about"
                      ? "text-slate-900 bg-slate-100 shadow-sm font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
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

      {/* HERO SECTION */}
      <section className="pt-36 pb-16 sm:pt-44 sm:pb-20 relative z-10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              About Rentora
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl">
              We built Rentora because property management was overdue for something simpler.
            </p>
          </div>
        </div>
      </section>

      {/* BELIEF CARDS SECTION */}
      <section className="py-16 sm:py-24 px-6 lg:px-8 border-t border-slate-200 relative z-10">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 mb-6">
                <Sparkles size={22} />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">Why we started</h2>
              <p className="text-slate-600 leading-relaxed text-sm">
                Landlords shouldn't live in spreadsheets. Tenants shouldn't wait days for a reply. We thought there had to be a better way, so we built one.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 mb-6">
                <Compass size={22} />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">What we believe</h2>
              <p className="text-slate-600 leading-relaxed text-sm">
                If property management software needs a manual, it's not done yet. We keep things simple on purpose.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-6">
                <Users size={22} />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">Where we are</h2>
              <p className="text-slate-600 leading-relaxed text-sm">
                Thousands of landlords use Rentora today. We're still early, and we're still listening to every piece of feedback.
              </p>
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
