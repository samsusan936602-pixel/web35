"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { getFeaturedProducts } from "@/lib/data/products";

export default function FeaturedProducts() {
  const featured = getFeaturedProducts().slice(0, 8);
  return (
    <section className="section-padding" style={{ background: "var(--cream)" }}>
      <div className="container-max">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-end justify-between mb-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide mb-2" style={{ color: "var(--accent)" }}>Featured</p>
            <h2 className="text-4xl md:text-5xl font-bold">Best Sellers</h2>
          </div>
          <Link href="/shop" className="hidden md:flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all" style={{ color: "var(--primary)" }}>View All<ArrowRight size={16} /></Link>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {featured.map((product, i) => (
            <motion.div key={product.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10 md:hidden">
          <Link href="/shop" className="btn btn-outline">View All Products<ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}
