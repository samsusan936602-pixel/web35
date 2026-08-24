"use client";

import { motion } from "framer-motion";
import { Truck, RotateCcw, ShieldCheck, Headphones } from "lucide-react";

const items = [
  { icon: Truck, title: "Free Shipping", desc: "On orders over $75" },
  { icon: RotateCcw, title: "7-Day Returns", desc: "Hassle-free policy" },
  { icon: ShieldCheck, title: "Secure Payment", desc: "Encrypted checkout" },
  { icon: Headphones, title: "Expert Support", desc: "Pool & spa specialists" },
];

export default function TrustBar() {
  return (
    <section className="py-12 border-b" style={{ background: "var(--surface)", borderColor: "var(--line)" }}>
      <div className="container-max px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(10,77,92,0.1)" }}>
                <item.icon size={22} style={{ color: "var(--primary)" }} />
              </div>
              <div>
                <p className="text-sm font-bold">{item.title}</p>
                <p className="text-xs" style={{ color: "var(--muted)" }}>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
