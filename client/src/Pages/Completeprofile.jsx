import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Building2 } from "lucide-react";
import * as z from "zod";
import { Button, Input } from "../components";

const completeProfileSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required")
    .min(2, "First name must be at least 2 characters"),

  lastName: z
    .string()
    .min(1, "Last name is required")
    .min(2, "Last name must be at least 2 characters"),

  phoneNumber: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^\d{10,}$/, "Phone number must be at least 10 digits"),
});

export default function CompleteProfile({ onProfileComplete }) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(completeProfileSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/auth/complete-profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          firstName: data.firstName,
          lastName: data.lastName,
          phoneNumber: data.phoneNumber,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setErrorMessage(
          result.message || "Failed to complete your profile"
        );
        return;
      }

      onProfileComplete(result.user);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error("Error:", error);
      setErrorMessage("Unable to connect to the server");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 overflow-hidden flex flex-col justify-center items-center px-4 relative selection:bg-indigo-500/20 selection:text-indigo-900">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed top-[-150px] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-indigo-100/60 rounded-full blur-[140px]" />
      <div className="pointer-events-none fixed bottom-[-100px] right-10 w-[500px] h-[400px] bg-sky-100/40 rounded-full blur-[120px]" />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-md">
        {/* Logo and brand */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center mb-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-sky-600 rounded-2xl flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
              <Building2 size={22} strokeWidth={2.5} />
            </div>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 mb-1">Rentora</h1>
          <p className="text-sm text-slate-500">Manage your rental business</p>
        </div>

        {/* Premium Card */}
        <div className="relative rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-8 shadow-xl shadow-slate-200/50">
          <div className="space-y-6">
            {/* Header */}
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Complete Your Profile
              </h2>
              <p className="text-sm text-slate-500">
                Let's get your Rentora account ready.
              </p>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="p-3.5 rounded-xl border border-rose-200 bg-rose-50 text-sm text-rose-700">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Name row */}
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="First Name"
                  placeholder="John"
                  error={errors.firstName?.message}
                  {...register("firstName")}
                />
                <Input
                  label="Last Name"
                  placeholder="Doe"
                  error={errors.lastName?.message}
                  {...register("lastName")}
                />
              </div>

              {/* Phone */}
              <Input
                label="Phone Number"
                type="tel"
                placeholder="+1 (555) 000-0000"
                error={errors.phoneNumber?.message}
                {...register("phoneNumber")}
              />

              {/* Submit button */}
              <Button
                type="submit"
                loading={isSubmitting}
                disabled={isSubmitting}
              >
                Complete Profile
                <ArrowRight size={17} />
              </Button>
            </form>
          </div>
        </div>

        {/* Footer text */}
        <p className="text-center text-xs text-slate-400 mt-6">
          By continuing, you agree to our Terms and Privacy Policy
        </p>
      </div>
    </div>
  );
}
