"use client";

import { motion } from "framer-motion";
import { CalendarDays, Package, Tags, Truck } from "lucide-react";

const stats = [
  { icon: Package, value: "93", label: "Pool & Spa Products" },
  { icon: Tags, value: "4", label: "Specialized Categories" },
  { icon: Truck, value: "$75+", label: "Free Shipping Threshold" },
  { icon: CalendarDays, value: "7 Days", label: "Return Window" },
];

export default function BrandProof() {
  return (
    <section className="py-20 text-white overflow-hidden relative" style={{ background: "var(--primary)" }}>
      <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(circle at 20% 50%, rgba(201,123,90,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(26,107,123,0.4) 0%, transparent 50%)" }} />
      <div className="container-max relative z-10 px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1, type: "spring" }} className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                <stat.icon size={28} style={{ color: "var(--accent-light)" }} />
              </div>
              <p className="text-3xl md:text-4xl font-bold mb-1">{stat.value}</p>
              <p className="text-sm text-white/60">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
