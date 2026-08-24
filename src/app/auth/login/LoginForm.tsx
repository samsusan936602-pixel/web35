"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight } from "lucide-react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Backend API hook: POST /api/auth/login
    setTimeout(() => { setLoading(false); window.location.href = "/"; }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "var(--surface)" }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="card p-8">
          <div className="text-center mb-8">
            <Link href="/" className="text-3xl font-bold" style={{ color: "var(--primary)" }}>PoolHaus</Link>
            <h1 className="text-2xl font-bold mt-4">Welcome Back</h1>
            <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>Sign in to your account</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><label className="label">Email Address</label><div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2" size={18} style={{ color: "var(--muted)" }} /><input type="email" className="input input-with-icon" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required /></div></div>
            <div><label className="label">Password</label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2" size={18} style={{ color: "var(--muted)" }} /><input type="password" className="input input-with-icon" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div></div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="rounded" /><span style={{ color: "var(--muted)" }}>Remember me</span></label>
              <a href="#" className="font-semibold hover:underline" style={{ color: "var(--primary)" }}>Forgot password?</a>
            </div>
            <button type="submit" disabled={loading} className="btn btn-primary w-full group">{loading ? "Signing in..." : "Sign In"}{!loading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}</button>
          </form>
          <p className="text-center text-sm mt-6" style={{ color: "var(--muted)" }}>Don&apos;t have an account? <Link href="/auth/register" className="font-semibold hover:underline" style={{ color: "var(--primary)" }}>Create one</Link></p>
        </div>
      </motion.div>
    </div>
  );
}
