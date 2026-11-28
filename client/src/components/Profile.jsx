import { useState, useEffect } from "react";
import {
  GlassCard,
  PageHeader,
  Input,
  PrimaryButton,
  GhostButton,
} from "./ui";

export default function Profile({ user: userProp }) {
  const [hasPassword, setHasPassword] = useState(false);
  const [user, setUser] = useState(userProp ?? null);

  const [form, setForm] = useState({ firstName: "", lastName: "", phoneNumber: "" });
  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });

  const [editing, setEditing] = useState(false);
  const [changingPw, setChangingPw] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savingPw, setSavingPw] = useState(false);
  const [msg, setMsg] = useState("");
  const [pwMsg, setPwMsg] = useState("");
  const [error, setError] = useState("");
  const [pwError, setPwError] = useState("");

  // Fetch user data if not provided as prop
  useEffect(() => {
    if (userProp) {
      setUser(userProp);
      setForm({
        firstName: userProp.firstName ?? "",
        lastName: userProp.lastName ?? "",
        phoneNumber: userProp.phoneNumber ?? "",
      });
      return;
    }

    fetch("/api/auth/me", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        setUser(data.user);
        setHasPassword(data.hash);
        setForm({
          firstName: data.user?.firstName ?? "",
          lastName: data.user?.lastName ?? "",
          phoneNumber: data.user?.phoneNumber ?? "",
        });
      })
      .catch(console.error);
  }, [userProp]);

  // Re-sync form when user prop changes (e.g. after save)
  useEffect(() => {
    if (user) {
      setForm({
        firstName: user.firstName ?? "",
        lastName: user.lastName ?? "",
        phoneNumber: user.phoneNumber ?? "",
      });
    }
  }, [user]);

  function setField(field) {
    return (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  function setPwField(field) {
    return (e) => setPwForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSaveProfile(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMsg("");
    try {
      const res = await fetch("/api/auth/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          phoneNumber: form.phoneNumber.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update profile.");
      setUser((prev) => ({ ...prev, ...data.user }));
      setMsg("Profile updated.");
      setEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleChangePassword(e) {
    e.preventDefault();
    setPwError("");
    setPwMsg("");
    if (pwForm.newPassword.length < 8) return setPwError("Password must be at least 8 characters.");
    if (pwForm.newPassword !== pwForm.confirmPassword) return setPwError("Passwords don't match.");
    setSavingPw(true);
    try {
      const body = hasPassword
        ? { currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword }
        : { newPassword: pwForm.newPassword };
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to change password.");
      setPwMsg("Password changed successfully.");
      setChangingPw(false);
      setPwForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setHasPassword(true);
    } catch (err) {
      setPwError(err.message);
    } finally {
      setSavingPw(false);
    }
  }

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
      window.location.href = "/login";
    } catch (err) {
      console.error("Logout error:", err);
    }
  }

  const email = user?.username || user?.email || "—";

  return (
    <div className="space-y-6 max-w-xl">
      <PageHeader title="Profile" subtitle="Manage your account details." />

      {/* ── Profile info ─────────────────────────────────────────── */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">My Profile</p>
          {!editing && (
            <button
              onClick={() => { setEditing(true); setMsg(""); setError(""); }}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
            >
              Edit
            </button>
          )}
        </div>

        {msg && (
          <div className="mb-3.5 p-3.5 rounded-xl border border-emerald-200 bg-emerald-50 text-xs font-medium text-emerald-800">{msg}</div>
        )}
        {error && (
          <div className="mb-3.5 p-3.5 rounded-xl border border-rose-200 bg-rose-50 text-xs font-medium text-rose-700">{error}</div>
        )}

        <GlassCard className="p-6">
          {editing ? (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-2 gap-3.5">
                <Input label="First name" id="firstName" value={form.firstName} onChange={setField("firstName")} />
                <Input label="Last name" id="lastName" value={form.lastName} onChange={setField("lastName")} />
              </div>
              <Input label="Phone number" id="phoneNumber" type="tel" value={form.phoneNumber} onChange={setField("phoneNumber")} />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Email</p>
                <p className="text-sm text-slate-700 font-medium">{email}</p>
              </div>
              <div className="flex gap-3 pt-2">
                <GhostButton type="button" onClick={() => setEditing(false)}>Cancel</GhostButton>
                <PrimaryButton type="submit" className="flex-1" disabled={saving}>
                  {saving ? "Saving..." : "Save changes"}
                </PrimaryButton>
              </div>
            </form>
          ) : (
            <div className="divide-y divide-slate-100">
              {[
                ["First name", form.firstName || "—"],
                ["Last name", form.lastName || "—"],
                ["Email", email],
                ["Phone", form.phoneNumber || "—"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between items-center py-3 first:pt-0 last:pb-0 text-sm">
                  <span className="text-slate-500">{label}</span>
                  <span className="text-slate-900 font-medium">{value}</span>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>

      {/* ── Security ─────────────────────────────────────────────── */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Security</p>
          {!changingPw && (
            <button
              onClick={() => { setChangingPw(true); setPwMsg(""); setPwError(""); }}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
            >
              {hasPassword ? "Change password" : "Set password"}
            </button>
          )}
        </div>

        {pwMsg && (
          <div className="mb-3.5 p-3.5 rounded-xl border border-emerald-200 bg-emerald-50 text-xs font-medium text-emerald-800">{pwMsg}</div>
        )}
        {pwError && (
          <div className="mb-3.5 p-3.5 rounded-xl border border-rose-200 bg-rose-50 text-xs font-medium text-rose-700">{pwError}</div>
        )}

        <GlassCard className="p-6">
          {changingPw ? (
            <form onSubmit={handleChangePassword} className="space-y-4">
              {hasPassword && (
                <Input label="Current password" id="currentPassword" type="password" value={pwForm.currentPassword} onChange={setPwField("currentPassword")} />
              )}
              <Input label="New password" id="newPassword" type="password" placeholder="At least 8 characters" value={pwForm.newPassword} onChange={setPwField("newPassword")} />
              <Input label="Confirm new password" id="confirmPassword" type="password" value={pwForm.confirmPassword} onChange={setPwField("confirmPassword")} />
              <div className="flex gap-3 pt-2">
                <GhostButton type="button" onClick={() => setChangingPw(false)}>Cancel</GhostButton>
                <PrimaryButton type="submit" className="flex-1" disabled={savingPw}>
                  {savingPw ? "Saving..." : hasPassword ? "Update password" : "Set password"}
                </PrimaryButton>
              </div>
            </form>
          ) : (
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500">Password</span>
              <span className="text-slate-400 tracking-widest">••••••••</span>
            </div>
          )}
        </GlassCard>
      </div>

      {/* ── Logout ───────────────────────────────────────────────── */}
      <div>
        <GlassCard className="p-6" accent="red">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-base font-bold text-slate-900">Log out</p>
              <p className="text-xs text-slate-500 mt-0.5">Sign out of your Rentora account.</p>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 text-xs font-semibold transition-all shadow-sm cursor-pointer"
            >
              Log out
            </button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
