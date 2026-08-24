"use client";

import { useCart } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { motion, AnimatePresence } from "framer-motion";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity } = useCart();
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const remaining = siteConfig.freeShippingThreshold - subtotal;
  const progress = Math.min(100, (subtotal / siteConfig.freeShippingThreshold) * 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="fixed inset-0 z-[100] flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeCart} />
          <motion.div className="relative bg-white rounded-2xl shadow-hover w-full max-w-lg mx-4 max-h-[85vh] flex flex-col" initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} transition={{ type: "spring", damping: 25, stiffness: 300 }}>
            <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: "var(--line)" }}>
              <h2 className="text-lg font-bold">Your Cart ({items.length})</h2>
              <button onClick={closeCart} className="p-2 hover:bg-surface-alt rounded-full transition-colors"><X size={20} /></button>
            </div>
            {remaining > 0 ? (
              <div className="px-5 py-3 bg-surface-alt">
                <p className="text-xs mb-2">Add <span className="font-bold" style={{ color: "var(--primary)" }}>{formatPrice(remaining)}</span> more for FREE shipping!</p>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--line)" }}><div className="h-full rounded-full transition-all duration-500" style={{ width: `${progress}%`, background: "var(--primary)" }} /></div>
              </div>
            ) : (
              <div className="px-5 py-3" style={{ background: "rgba(45,122,78,0.1)" }}><p className="text-xs font-semibold" style={{ color: "var(--success)" }}>You qualify for FREE shipping!</p></div>
            )}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 gap-4">
                <ShoppingBag size={48} style={{ color: "var(--muted)" }} />
                <p style={{ color: "var(--muted)" }}>Your cart is empty</p>
                <Link href="/shop" onClick={closeCart} className="btn btn-primary">Start Shopping</Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {items.map((item) => (
                    <div key={item.variantId} className="flex gap-4">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-surface-alt flex-shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold truncate">{item.title}</h3>
                        <p className="text-xs" style={{ color: "var(--muted)" }}>{item.variantTitle}</p>
                        <p className="text-sm font-bold mt-1" style={{ color: "var(--primary)" }}>{formatPrice(item.price)}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button onClick={() => updateQuantity(item.variantId, item.quantity - 1)} className="w-7 h-7 rounded-full border flex items-center justify-center hover:bg-surface-alt" style={{ borderColor: "var(--line)" }}><Minus size={14} /></button>
                          <span className="text-sm font-semibold w-8 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.variantId, item.quantity + 1)} className="w-7 h-7 rounded-full border flex items-center justify-center hover:bg-surface-alt" style={{ borderColor: "var(--line)" }}><Plus size={14} /></button>
                          <button onClick={() => removeItem(item.variantId)} className="ml-auto text-xs hover:text-danger" style={{ color: "var(--muted)" }}>Remove</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-5 border-t" style={{ borderColor: "var(--line)" }}>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm" style={{ color: "var(--muted)" }}>Subtotal</span>
                    <span className="text-xl font-bold">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex gap-3">
                    <Link href="/cart" onClick={closeCart} className="btn btn-outline flex-1">View Cart</Link>
                    <Link href="/checkout" onClick={closeCart} className="btn btn-primary flex-1">Checkout</Link>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
