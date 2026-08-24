"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Lock, User, ArrowRight, Check } from "lucide-react";

export default function RegisterForm() {
  const [form, setForm] = useState({ firstName: "", email: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.firstName.trim()) errs.firstName = "First name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Email is invalid";
    if (form.password.length < 8) errs.password = "Password must be at least 8 characters";
    if (form.password !== form.confirmPassword) errs.confirmPassword = "Passwords do not match";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setLoading(true);
    // Backend API hook: POST /api/auth/register
    setTimeout(() => { setLoading(false); window.location.href = "/"; }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ background: "var(--surface)" }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="card p-8">
          <div className="text-center mb-8">
            <Link href="/" className="text-3xl font-bold" style={{ color: "var(--primary)" }}>PoolHaus</Link>
            <h1 className="text-2xl font-bold mt-4">Create Account</h1>
            <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>Join PoolHaus for faster checkout</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><label className="label">Full Name</label><div className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2" size={18} style={{ color: "var(--muted)" }} /><input className="input input-with-icon" placeholder="John Doe" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} /></div>{errors.firstName && <p className="text-xs mt-1" style={{ color: "var(--danger)" }}>{errors.firstName}</p>}</div>
            <div><label className="label">Email Address</label><div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2" size={18} style={{ color: "var(--muted)" }} /><input type="email" className="input input-with-icon" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>{errors.email && <p className="text-xs mt-1" style={{ color: "var(--danger)" }}>{errors.email}</p>}</div>
            <div><label className="label">Password</label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2" size={18} style={{ color: "var(--muted)" }} /><input type="password" className="input input-with-icon" placeholder="At least 8 characters" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>{errors.password && <p className="text-xs mt-1" style={{ color: "var(--danger)" }}>{errors.password}</p>}</div>
            <div><label className="label">Confirm Password</label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2" size={18} style={{ color: "var(--muted)" }} /><input type="password" className="input input-with-icon" placeholder="Re-enter password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} /></div>{errors.confirmPassword && <p className="text-xs mt-1" style={{ color: "var(--danger)" }}>{errors.confirmPassword}</p>}</div>
            <div className="flex items-start gap-2"><Check className="flex-shrink-0 mt-0.5" size={16} style={{ color: "var(--success)" }} /><p className="text-xs" style={{ color: "var(--muted)" }}>By creating an account, you agree to our <Link href="/policies/terms" className="underline" style={{ color: "var(--primary)" }}>Terms of Service</Link> and <Link href="/policies/privacy" className="underline" style={{ color: "var(--primary)" }}>Privacy Policy</Link>.</p></div>
            <button type="submit" disabled={loading} className="btn btn-primary w-full group">{loading ? "Creating account..." : "Create Account"}{!loading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}</button>
          </form>
          <p className="text-center text-sm mt-6" style={{ color: "var(--muted)" }}>Already have an account? <Link href="/auth/login" className="font-semibold hover:underline" style={{ color: "var(--primary)" }}>Sign in</Link></p>
        </div>
      </motion.div>
    </div>
  );
}
