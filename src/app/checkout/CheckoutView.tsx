"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart, useToast } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight, CreditCard, Lock } from "lucide-react";
import PaymentIcons from "@/components/payment/PaymentIcons";

const steps = ["Contact", "Shipping", "Review"];

export default function CheckoutView() {
  const router = useRouter();
  const { items, clearCart } = useCart();
  const { showToast } = useToast();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ email: "", firstName: "", lastName: "", address: "", city: "", state: "", zip: "", phone: "" });

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal >= siteConfig.freeShippingThreshold ? 0 : 7.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleNext = () => {
    if (step < 2) { setStep(step + 1); }
    else { showToast("Order placed successfully!"); clearCart(); router.push("/checkout/confirmation"); }
  };
  const handleBack = () => { if (step > 0) setStep(step - 1); };

  if (items.length === 0) {
    return (<div className="min-h-[60vh] flex flex-col items-center justify-center gap-4"><p className="text-lg" style={{ color: "var(--muted)" }}>Your cart is empty</p><a href="/shop" className="btn btn-primary">Start Shopping</a></div>);
  }

  return (
    <div className="min-h-screen py-8" style={{ background: "var(--surface)" }}>
      <div className="container-max px-4 md:px-6">
        <div className="flex items-center justify-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors" style={i <= step ? { background: "var(--primary)", color: "white" } : { background: "var(--line)", color: "var(--muted)" }}>{i < step ? <Check size={16} /> : i + 1}</div>
              <span className={`text-sm font-semibold ${i <= step ? "" : ""}`} style={i <= step ? { color: "var(--primary)" } : { color: "var(--muted)" }}>{s}</span>
              {i < steps.length - 1 && <ChevronRight size={16} style={{ color: "var(--muted)" }} />}
            </div>
          ))}
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="card p-6">
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div key="contact" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h2 className="text-xl font-bold mb-4">Contact Information</h2>
                    <div className="space-y-4">
                      <div><label className="label">Email Address</label><input type="email" className="input" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
                      <div><label className="label">Phone Number</label><input type="tel" className="input" placeholder="(555) 123-4567" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
                    </div>
                  </motion.div>
                )}
                {step === 1 && (
                  <motion.div key="shipping" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
                    <div className="grid grid-cols-2 gap-4">
                      <div><label className="label">First Name</label><input className="input" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} required /></div>
                      <div><label className="label">Last Name</label><input className="input" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} required /></div>
                      <div className="col-span-2"><label className="label">Street Address</label><input className="input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required /></div>
                      <div><label className="label">City</label><input className="input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required /></div>
                      <div><label className="label">State</label><input className="input" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} required /></div>
                      <div><label className="label">ZIP Code</label><input className="input" value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} required /></div>
                    </div>
                  </motion.div>
                )}
                {step === 2 && (
                  <motion.div key="review" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h2 className="text-xl font-bold mb-4">Review Your Order</h2>
                    <div className="space-y-3 mb-6">
                      {items.map((item) => (
                        <div key={item.variantId} className="flex gap-3 py-2 border-b" style={{ borderColor: "var(--line)" }}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={item.image} alt={item.title} className="w-16 h-16 rounded-lg object-cover" />
                          <div className="flex-1"><p className="text-sm font-semibold">{item.title}</p><p className="text-xs" style={{ color: "var(--muted)" }}>{item.variantTitle} x {item.quantity}</p></div>
                          <p className="text-sm font-bold" style={{ color: "var(--primary)" }}>{formatPrice(item.price * item.quantity)}</p>
                        </div>
                      ))}
                    </div>
                    <div className="rounded-lg p-4 mb-6" style={{ background: "var(--surface-alt)" }}>
                      <div className="flex items-center gap-2 text-sm mb-2" style={{ color: "var(--muted)" }}><CreditCard size={16} /> Payment will be processed securely at the next step.</div>
                      <PaymentIcons />
                    </div>
                    <div className="flex items-center gap-2 text-xs" style={{ color: "var(--muted)" }}><Lock size={14} /> Your information is encrypted and secure.</div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="flex gap-3 mt-6">
                {step > 0 && <button onClick={handleBack} className="btn btn-ghost">Back</button>}
                <button onClick={handleNext} className="btn btn-primary flex-1">{step === 2 ? "Place Order" : "Continue"}</button>
              </div>
            </div>
          </div>
          <div>
            <div className="card p-6 sticky top-24">
              <h2 className="text-lg font-bold mb-4">Order Summary</h2>
              <div className="space-y-2 mb-4">
                {items.map((item) => (
                  <div key={item.variantId} className="flex justify-between text-sm"><span className="line-clamp-1 flex-1 mr-2" style={{ color: "var(--muted)" }}>{item.title} x{item.quantity}</span><span className="font-semibold">{formatPrice(item.price * item.quantity)}</span></div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-2" style={{ borderColor: "var(--line)" }}>
                <div className="flex justify-between text-sm"><span style={{ color: "var(--muted)" }}>Subtotal</span><span className="font-semibold">{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between text-sm"><span style={{ color: "var(--muted)" }}>Shipping</span><span className="font-semibold">{shipping === 0 ? "FREE" : formatPrice(shipping)}</span></div>
                <div className="flex justify-between text-sm"><span style={{ color: "var(--muted)" }}>Tax (est.)</span><span className="font-semibold">{formatPrice(tax)}</span></div>
              </div>
              <div className="border-t mt-4 pt-4" style={{ borderColor: "var(--line)" }}>
                <div className="flex justify-between items-baseline"><span className="font-bold">Total</span><span className="text-2xl font-bold" style={{ color: "var(--primary)" }}>{formatPrice(total)}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
