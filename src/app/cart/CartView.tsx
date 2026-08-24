"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { Minus, Plus, X, ShoppingBag, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CartView() {
  const { items, removeItem, updateQuantity } = useCart();
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const remaining = siteConfig.freeShippingThreshold - subtotal;
  const progress = Math.min(100, (subtotal / siteConfig.freeShippingThreshold) * 100);

  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      <div className="container-max px-4 md:px-6 py-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Shopping Cart</h1>
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <ShoppingBag size={64} style={{ color: "var(--muted)" }} />
            <p className="text-lg" style={{ color: "var(--muted)" }}>Your cart is empty</p>
            <Link href="/shop" className="btn btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <div className="card p-4">
                {remaining > 0 ? <p className="text-sm mb-2">Add <span className="font-bold" style={{ color: "var(--primary)" }}>{formatPrice(remaining)}</span> more for FREE shipping!</p> : <p className="text-sm font-semibold mb-2" style={{ color: "var(--success)" }}>You qualify for FREE shipping!</p>}
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--line)" }}><div className="h-full rounded-full transition-all duration-500" style={{ width: `${progress}%`, background: "var(--primary)" }} /></div>
              </div>
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div key={item.variantId} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }} className="card p-4 flex gap-4">
                    <div className="w-24 h-24 rounded-lg overflow-hidden bg-surface-alt flex-shrink-0 relative">
                      <Image src={item.image} alt={item.title} fill sizes="96px" className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <Link href={`/product/${item.slug}`} className="text-sm font-semibold hover:text-primary line-clamp-2">{item.title}</Link>
                        <button onClick={() => removeItem(item.variantId)} className="hover:text-danger flex-shrink-0" style={{ color: "var(--muted)" }}><X size={18} /></button>
                      </div>
                      <p className="text-xs mb-2" style={{ color: "var(--muted)" }}>{item.variantTitle}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border-2 rounded-lg" style={{ borderColor: "var(--line)" }}>
                          <button onClick={() => updateQuantity(item.variantId, item.quantity - 1)} className="p-1.5 hover:bg-surface-alt"><Minus size={14} /></button>
                          <span className="w-10 text-center text-sm font-semibold">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.variantId, item.quantity + 1)} className="p-1.5 hover:bg-surface-alt"><Plus size={14} /></button>
                        </div>
                        <p className="text-lg font-bold" style={{ color: "var(--primary)" }}>{formatPrice(item.price * item.quantity)}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <div className="lg:col-span-1">
              <div className="card p-6 sticky top-24">
                <h2 className="text-lg font-bold mb-4">Order Summary</h2>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm"><span style={{ color: "var(--muted)" }}>Subtotal</span><span className="font-semibold">{formatPrice(subtotal)}</span></div>
                  <div className="flex justify-between text-sm"><span style={{ color: "var(--muted)" }}>Shipping</span><span className="font-semibold">{remaining > 0 ? "Calculated at checkout" : "FREE"}</span></div>
                  <div className="flex justify-between text-sm"><span style={{ color: "var(--muted)" }}>Tax</span><span className="font-semibold">Calculated at checkout</span></div>
                </div>
                <div className="border-t pt-4 mb-6" style={{ borderColor: "var(--line)" }}>
                  <div className="flex justify-between items-baseline"><span className="text-sm font-semibold">Total</span><span className="text-2xl font-bold" style={{ color: "var(--primary)" }}>{formatPrice(subtotal)}</span></div>
                </div>
                <Link href="/checkout" className="btn btn-primary w-full group">Proceed to Checkout<ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></Link>
                <Link href="/shop" className="btn btn-ghost w-full mt-3">Continue Shopping</Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
