"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { categories } from "@/config/site";
import { ArrowRight } from "lucide-react";

export default function CategoryGrid() {
  return (
    <section className="section-padding">
      <div className="container-max">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <p className="text-sm font-bold uppercase tracking-wide mb-2" style={{ color: "var(--accent)" }}>Shop by Category</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Find the Right Tool</h2>
          <p className="max-w-2xl mx-auto" style={{ color: "var(--muted)" }}>Browse our curated collection of pool and spa maintenance essentials</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <motion.div key={cat.slug} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
              <Link href={`/shop/${cat.slug}`} className="card card-hover group block p-6 h-full">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" style={{ background: "linear-gradient(135deg, var(--primary), var(--primary-light))" }}>
                  <span className="text-white font-bold text-lg">{cat.shortName.slice(0, 2).toUpperCase()}</span>
                </div>
                <h3 className="text-base font-bold mb-1 group-hover:text-primary transition-colors">{cat.name}</h3>
                <p className="text-xs line-clamp-2 mb-3" style={{ color: "var(--muted)" }}>{cat.description}</p>
                <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: "var(--accent)" }}>Shop Now<ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" /></div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
