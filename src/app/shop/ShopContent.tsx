"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/product/ProductCard";
import { products } from "@/lib/data/products";
import { categories } from "@/config/site";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState("featured");

  const filtered = useMemo(() => {
    let result = activeCategory === "all" ? products : products.filter((p) => p.category === activeCategory);
    if (sortBy === "price-low") result = [...result].sort((a, b) => a.price - b.price);
    else if (sortBy === "price-high") result = [...result].sort((a, b) => b.price - a.price);
    else if (sortBy === "name") result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    return result;
  }, [activeCategory, sortBy]);

  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      <div className="text-white py-16" style={{ background: "var(--primary-dark)" }}>
        <div className="container-max px-4 md:px-6">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-bold mb-4">Shop All Products</motion.h1>
          <p className="text-white/70 text-lg max-w-2xl">Professional-grade pool and spa maintenance tools, curated for quality and value.</p>
        </div>
      </div>
      <div className="container-max px-4 md:px-6 py-8">
        <div className="flex flex-wrap gap-2 mb-6">
          <button onClick={() => setActiveCategory("all")} className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${activeCategory === "all" ? "btn-primary" : "bg-white hover:bg-surface-alt"}`} style={activeCategory === "all" ? { background: "var(--primary)", color: "white" } : { color: "var(--ink)" }}>All ({products.length})</button>
          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat.slug).length;
            const active = activeCategory === cat.slug;
            return (
              <button key={cat.slug} onClick={() => setActiveCategory(cat.slug)} className="px-4 py-2 rounded-full text-sm font-semibold transition-colors" style={active ? { background: "var(--primary)", color: "white" } : { background: "white", color: "var(--ink)" }}>{cat.shortName} ({count})</button>
            );
          })}
        </div>
        <div className="flex items-center justify-between mb-8">
          <p className="text-sm" style={{ color: "var(--muted)" }}>{filtered.length} products</p>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="input max-w-[200px]">
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filtered.map((product, i) => (
            <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-lg" style={{ color: "var(--muted)" }}>No products found in this category.</p>
            <Link href="/shop" className="btn btn-primary mt-4">View All Products</Link>
          </div>
        )}
      </div>
    </div>
  );
}
