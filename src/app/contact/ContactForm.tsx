"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Backend API hook: POST /api/contact
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }, 5000);
  };

  if (submitted) {
    return (<div className="card p-8 flex flex-col items-center justify-center min-h-[400px]"><CheckCircle className="mb-4" size={48} style={{ color: "var(--success)" }} /><h3 className="text-xl font-bold mb-2">Message Sent!</h3><p style={{ color: "var(--muted)" }}>We&apos;ll get back to you within 24 hours.</p></div>);
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-8">
      <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Your Name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
          <div><label className="label">Email Address</label><input type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
        </div>
        <div><label className="label">Subject</label><input className="input" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required /></div>
        <div><label className="label">Message</label><textarea className="input min-h-[150px] resize-y" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required /></div>
        <button type="submit" className="btn btn-primary w-full group">Send Message<Send size={18} className="group-hover:translate-x-1 transition-transform" /></button>
      </form>
    </motion.div>
  );
}
