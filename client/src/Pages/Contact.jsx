import { useState } from "react";
import { Link } from "react-router-dom";
import { Building2, Send, CheckCircle2, Loader2 } from "lucide-react";

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const footerLinks = {
  Product: ["Features", "Pricing"],
  Company: ["About", "Contact"],
  Legal: ["Privacy", "Terms"],
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const message = form.message.value;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to send message.");
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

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
                    item.path === "/contact"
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

      {/* HEADER */}
      <section className="pt-36 pb-16 sm:pt-44 sm:pb-20 relative z-10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Contact us
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Drop us a message and we'll get back to you within 24 hours. You can also reach us directly at <a href="mailto:support@rentora.com" className="text-indigo-600 hover:text-indigo-700 transition-colors font-medium">support@rentora.com</a>.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="py-12 sm:py-20 px-6 lg:px-8 border-t border-slate-200 relative z-10">
        <div className="max-w-[640px] mx-auto">
          {submitted ? (
            <div className="flex flex-col items-center justify-center text-center py-16 px-8 rounded-3xl border border-emerald-200 bg-emerald-50/50 backdrop-blur-xl shadow-sm">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-5">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-2xl text-slate-900 font-bold mb-2">Message Sent!</h3>
              <p className="text-slate-600 mb-8 max-w-sm leading-relaxed text-sm">
                Thanks for reaching out. We've received your message and will be in touch shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-all shadow-sm cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10 shadow-xl shadow-slate-200/40">
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="p-3.5 rounded-xl border border-rose-200 bg-rose-50 text-sm text-rose-700">
                    {error}
                  </div>
                )}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full px-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-xl placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="john@example.com"
                      className="w-full px-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-xl placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="How can we help you?"
                    className="w-full px-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-xl placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 transition-all resize-none"
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-slate-900 rounded-xl shadow-sm hover:bg-slate-800 hover:scale-[1.01] active:scale-100 transition-all duration-150 disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          )}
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
