import { useState, lazy, Suspense } from "react";
import {
  LayoutDashboard,
  Home,
  CreditCard,
  Mail,
  Wrench,
  User,
  ArrowLeftRight,
  LogOut,
  Menu,
  X,
} from "lucide-react";

// Code-split all renter subpages so only the active view's chunk is loaded
const RenterDashboard = lazy(() => import("./RenterDashboard"));
const MyHome = lazy(() => import("./MyHome"));
const RenterPayments = lazy(() => import("./RenterPayments"));
const RenterMaintenance = lazy(() => import("./RenterMaintenance"));
const NewMaintenanceRequest = lazy(() => import("./NewMaintenanceRequest"));
const MaintenanceDetail = lazy(() => import("./MaintenanceDetail"));
const Profile = lazy(() => import("../../components/Profile"));
const RenterInvitations = lazy(() => import("./RenterInvitations"));
const PaymentSuccess = lazy(() => import("./PaymentSuccess"));

function SubpageSpinner() {
  return (
    <div className="py-20 flex flex-col items-center justify-center gap-3">
      <div className="w-6 h-6 border-2 border-slate-300 border-t-slate-800 rounded-full animate-spin" />
      <p className="text-xs text-slate-400 font-medium">Loading view...</p>
    </div>
  );
}

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "my-home", label: "My Home", icon: Home },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "invitations", label: "Invitations", icon: Mail },
  { id: "maintenance", label: "Maintenance", icon: Wrench },
];

const ACTIVE_TAB = {
  dashboard: "dashboard",
  "my-home": "my-home",
  payments: "payments",
  "payment-success": "payments",
  maintenance: "maintenance",
  "new-maintenance": "maintenance",
  invitations: "invitations",
  "maintenance-detail": "maintenance",
  profile: "profile",
};

function renderPage(route, navigate, user) {
  switch (route.name) {
    case "dashboard":
      return <RenterDashboard navigate={navigate} user={user} />;
    case "my-home":
      return <MyHome navigate={navigate} />;
    case "invitations":
      return <RenterInvitations navigate={navigate} />;
    case "payments":
      return <RenterPayments navigate={navigate} />;
    case "payment-success":
      return <PaymentSuccess navigate={navigate} />;
    case "maintenance":
      return <RenterMaintenance navigate={navigate} user={user} />;
    case "new-maintenance":
      return <NewMaintenanceRequest navigate={navigate} />;
    case "maintenance-detail":
      return <MaintenanceDetail navigate={navigate} params={route.params} />;
    case "profile":
      return <Profile user={user} />;
    default:
      return <RenterDashboard navigate={navigate} user={user} />;
  }
}

export default function RenterLayout({ user }) {
  const [route, setRoute] = useState({ name: "dashboard", params: {} });
  const [mobileOpen, setMobileOpen] = useState(false);

  function navigate(name, params = {}) {
    setRoute({ name, params });
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      window.location.href = "/login";
    } catch (err) {
      console.error("Logout error:", err);
    }
  }

  const activeTab = ACTIVE_TAB[route.name] ?? "dashboard";

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col md:flex-row antialiased">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-slate-200 bg-white fixed inset-y-0 left-0 z-30 shadow-sm">
        {/* Brand */}
        <div className="flex items-center gap-3 px-6 h-18 border-b border-slate-100">
          <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-sm shadow-sm">
            R
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-slate-900">Rentora</span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Renter</span>
          </div>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-3 py-6 space-y-1">
          {NAV.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-slate-900 text-white shadow-sm font-semibold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <Icon size={18} className={isActive ? "text-white" : "text-slate-400"} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="p-3 border-t border-slate-100 space-y-1">
          <button
            onClick={() => (window.location.href = "/dashboard")}
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all cursor-pointer"
          >
            <ArrowLeftRight size={15} className="text-slate-400" />
            Switch Workspace
          </button>
          <button
            onClick={() => navigate("profile")}
            className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
              activeTab === "profile"
                ? "bg-slate-900 text-white shadow-sm font-semibold"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <User size={15} className={activeTab === "profile" ? "text-white" : "text-slate-400"} />
            Profile & Account
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-rose-600 hover:bg-rose-50 transition-all cursor-pointer"
          >
            <LogOut size={15} />
            Log out
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between px-4 h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md fixed top-0 inset-x-0 z-30">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
            R
          </div>
          <span className="text-sm font-bold text-slate-900">Rentora</span>
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Renter</span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-xl hover:bg-slate-100 text-slate-600"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-20 bg-slate-900/20 backdrop-blur-sm" onClick={() => setMobileOpen(false)}>
          <div
            className="absolute top-16 right-0 w-64 bg-white border-b border-l border-slate-200 p-4 space-y-1 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {NAV.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-slate-900 text-white font-semibold"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </button>
              );
            })}
            <div className="border-t border-slate-100 pt-2 mt-2 space-y-1">
              <button
                onClick={() => (window.location.href = "/dashboard")}
                className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-100"
              >
                <ArrowLeftRight size={15} />
                Switch Workspace
              </button>
              <button
                onClick={() => navigate("profile")}
                className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-100"
              >
                <User size={15} />
                Profile & Account
              </button>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-rose-600 hover:bg-rose-50"
              >
                <LogOut size={15} />
                Log out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 md:ml-64 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-20 md:pt-8">
          <Suspense fallback={<SubpageSpinner />}>
            {renderPage(route, navigate, user)}
          </Suspense>
        </div>
      </main>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-20 flex border-t border-slate-200 bg-white/90 backdrop-blur-md">
        {NAV.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`flex-1 flex flex-col items-center gap-1 py-2.5 text-[11px] transition-all cursor-pointer ${
                isActive ? "text-slate-900 font-semibold" : "text-slate-400"
              }`}
            >
              <Icon size={17} />
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
