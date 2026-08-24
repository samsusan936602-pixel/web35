"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, CheckCircle } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubmitted(true); setEmail(""); setTimeout(() => setSubmitted(false), 5000); }
  };
  return (
    <section className="section-padding" style={{ background: "var(--cream)" }}>
      <div className="container-max">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ background: "rgba(10,77,92,0.1)" }}>
            <Mail size={28} style={{ color: "var(--primary)" }} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Get 10% Off Your First Order</h2>
          <p className="text-lg mb-8" style={{ color: "var(--muted)" }}>Subscribe to our newsletter for exclusive deals, maintenance tips, and new product alerts.</p>
          {submitted ? (
            <div className="flex items-center justify-center gap-2" style={{ color: "var(--success)" }}>
              <CheckCircle size={24} />
              <p className="text-lg font-semibold">Thanks for subscribing! Check your email for the discount code.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" required className="input flex-1" />
              <button type="submit" className="btn btn-primary whitespace-nowrap">Subscribe</button>
            </form>
          )}
          <p className="text-xs mt-4" style={{ color: "var(--muted)" }}>By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.</p>
        </motion.div>
      </div>
    </section>
  );
}
