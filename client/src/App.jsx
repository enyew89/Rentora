import { useEffect, useState, lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

// Code-split all pages to keep the initial bundle minimal and load routes on demand
const Home = lazy(() => import("./Pages/Home"));
const About = lazy(() => import("./Pages/About"));
const Contact = lazy(() => import("./Pages/Contact"));
const Login = lazy(() => import("./Pages/Login"));
const Register = lazy(() => import("./Pages/Register"));
const Unauthorized = lazy(() => import("./Pages/Unauthorized"));
const Workspace = lazy(() => import("./Pages/Workspace"));
const LandlordLayout = lazy(() => import("./Pages/landlord/LandlordLayout"));
const CompleteProfile = lazy(() => import("./Pages/Completeprofile"));
const RenterLayout = lazy(() => import("./Pages/renter/Renterlayout"));
const PaymentSuccess = lazy(() => import("./Pages/renter/PaymentSuccess"));

function DashboardSpinner() {
  return (
    <div className="min-h-screen bg-transparent flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-6 h-6 border-2 border-slate-300 border-t-slate-800 rounded-full animate-spin" />
        <p className="text-xs text-slate-400 font-medium">Loading...</p>
      </div>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [authStatus, setAuthStatus] = useState("loading");

  function handleAuthenticated(nextUser) {
    setUser(nextUser);
    setAuthStatus("authenticated");
  }

  useEffect(() => {
    fetch("/api/auth/me", { credentials: "include" })
      .then((res) => {
        if (!res.ok) throw new Error("Not authenticated");
        return res.json();
      })
      .then((data) => {
        setUser(data.user);
        setAuthStatus("authenticated");
      })
      .catch(() => {
        setUser(null);
        setAuthStatus("unauthenticated");
      });
  }, []);

  return (
    <BrowserRouter>
      <Suspense fallback={<DashboardSpinner />}>
        <Routes>
          {/* Public pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login onAuthenticated={handleAuthenticated} />} />
          <Route path="/register" element={<Register onAuthenticated={handleAuthenticated} />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Profile completion */}
          <Route
            path="/complete-profile"
            element={
              <ProtectedRoute user={user} authStatus={authStatus} redirectIfComplete>
                <CompleteProfile onProfileComplete={handleAuthenticated} />
              </ProtectedRoute>
            }
          />

          {/* Workspace — dashboard switcher */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute user={user} authStatus={authStatus} requireCompleteProfile>
                <Workspace />
              </ProtectedRoute>
            }
          />

          {/* Landlord dashboard — accessible to any authenticated user */}
          <Route
            path="/landlord/dashboard/*"
            element={
              <ProtectedRoute user={user} authStatus={authStatus} requireCompleteProfile>
                <LandlordLayout />
              </ProtectedRoute>
            }
          />

          {/* Renter dashboard — accessible to any authenticated user */}
          <Route
            path="/renter/dashboard/*"
            element={
              <ProtectedRoute user={user} authStatus={authStatus} requireCompleteProfile>
                <RenterLayout user={user} />
              </ProtectedRoute>
            }
          />

          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
