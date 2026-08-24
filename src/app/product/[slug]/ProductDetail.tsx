"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Truck, RotateCcw, Shield } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useCart, useToast } from "@/lib/store";
import { getRelatedProducts } from "@/lib/data/products";
import ProductCard from "@/components/product/ProductCard";
import Link from "next/link";

export default function ProductDetail({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(product.variants.find((v) => v.available) || product.variants[0]);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { showToast } = useToast();
  const related = getRelatedProducts(product.slug, 4);
  const isConfigurableCover = product.tags?.includes("configurable") ?? false;
  const splitConfiguration = (title: string) => title.split(" · ");
  const [selectedDuty, selectedColor] = splitConfiguration(selectedVariant.title);
  const dutyOptions = isConfigurableCover
    ? Array.from(new Set(product.variants.map((variant) => splitConfiguration(variant.title)[0])))
    : [];
  const colorOptions = isConfigurableCover
    ? Array.from(new Set(product.variants.map((variant) => splitConfiguration(variant.title)[1])))
    : [];

  const selectConfiguration = (duty: string, color: string) => {
    const configuration = product.variants.find((variant) => variant.title === `${duty} · ${color}`)
      ?? product.variants.find((variant) => splitConfiguration(variant.title)[0] === duty && variant.available);
    if (configuration) setSelectedVariant(configuration);
  };

  const handleAddToCart = () => {
    if (!selectedVariant.available) return;
    addItem({ productId: product.id, slug: product.slug, title: product.title, image: product.images[0], price: selectedVariant.price, variantId: selectedVariant.id, variantTitle: selectedVariant.title }, quantity);
    showToast(`${product.title} added to cart`);
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      <div className="container-max px-4 md:px-6 py-8">
        <nav className="text-sm mb-6" style={{ color: "var(--muted)" }}>
          <Link href="/" className="hover:text-primary">Home</Link><span className="mx-2">/</span>
          <Link href="/shop" className="hover:text-primary">Shop</Link><span className="mx-2">/</span>
          <Link href={`/shop/${product.category}`} className="hover:text-primary capitalize">{product.category.replace(/-/g, " ")}</Link><span className="mx-2">/</span>
          <span>{product.title.slice(0, 40)}</span>
        </nav>
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <motion.div key={selectedImage} initial={{ opacity: 0.5 }} animate={{ opacity: 1 }} className="aspect-square rounded-2xl overflow-hidden bg-white shadow-card relative">
              <Image src={product.images[selectedImage]} alt={product.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" style={selectedImage === 0 && product.tags?.includes("duratherm") ? { objectPosition: "75% center" } : undefined} priority />
            </motion.div>
            {product.images.length > 1 && (
              <div className="flex gap-3 mt-4">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${selectedImage === i ? "border-primary" : "border-line"}`} style={selectedImage === i ? { borderColor: "var(--primary)" } : { borderColor: "var(--line)" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt={`${product.title} ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              {product.price < 7 && <span className="badge badge-success mb-3">Great Value</span>}
              <h1 className="text-3xl md:text-4xl font-bold mb-3">{product.title}</h1>
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl font-bold" style={{ color: "var(--primary)" }}>{formatPrice(selectedVariant.price)}</span>
                {product.compareAtPrice && <span className="text-lg line-through" style={{ color: "var(--muted)" }}>{formatPrice(product.compareAtPrice)}</span>}
              </div>
              <p className="leading-relaxed mb-6" style={{ color: "var(--muted)" }}>{product.description}</p>
              <div className="mb-6">
                {isConfigurableCover ? (
                  <div className="space-y-5">
                    <div>
                      <p className="label mb-3">Duty level <span className="normal-case font-medium" style={{ color: "var(--muted)" }}>— {selectedDuty}</span></p>
                      <div className="flex flex-wrap gap-2">
                        {dutyOptions.map((duty) => (
                          <button key={duty} onClick={() => selectConfiguration(duty, selectedColor)} aria-pressed={selectedDuty === duty} className="px-4 py-2.5 rounded-lg text-sm font-semibold border-2 transition-all" style={selectedDuty === duty ? { borderColor: "var(--primary)", background: "rgba(10,77,92,0.05)", color: "var(--primary)" } : { borderColor: "var(--line)", color: "var(--ink)" }}>
                            {duty}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="label mb-3">Cover color <span className="normal-case font-medium" style={{ color: "var(--muted)" }}>— {selectedColor}</span></p>
                      <div className="flex flex-wrap gap-2">
                        {colorOptions.map((color) => {
                          const colorVariant = product.variants.find((variant) => variant.title === `${selectedDuty} · ${color}`);
                          const isAvailable = Boolean(colorVariant?.available);
                          return (
                            <button key={color} onClick={() => selectConfiguration(selectedDuty, color)} disabled={!isAvailable} aria-pressed={selectedColor === color} className="px-4 py-2.5 rounded-lg text-sm font-semibold border-2 transition-all" style={selectedColor === color ? { borderColor: "var(--primary)", background: "rgba(10,77,92,0.05)", color: "var(--primary)" } : isAvailable ? { borderColor: "var(--line)", color: "var(--ink)" } : { borderColor: "var(--line)", color: "var(--muted)", opacity: 0.45 }}>
                              {color}{!isAvailable && " (Unavailable)"}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="label mb-3">Select Option</p>
                    <div className="flex flex-wrap gap-2">
                      {product.variants.map((variant) => (
                        <button key={variant.id} onClick={() => setSelectedVariant(variant)} disabled={!variant.available} className="px-4 py-2.5 rounded-lg text-sm font-semibold border-2 transition-all" style={selectedVariant.id === variant.id ? { borderColor: "var(--primary)", background: "rgba(10,77,92,0.05)", color: "var(--primary)" } : variant.available ? { borderColor: "var(--line)", color: "var(--ink)" } : { borderColor: "var(--line)", color: "var(--muted)", opacity: 0.5 }}>
                          {variant.title}{!variant.available && " (Out of Stock)"}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <div className="mb-6">
                <p className="label mb-3">Quantity</p>
                <div className="flex items-center gap-3">
                  <div className="flex items-center border-2 rounded-lg" style={{ borderColor: "var(--line)" }}>
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2.5 hover:bg-surface-alt"><Minus size={16} /></button>
                    <span className="w-12 text-center font-semibold">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="p-2.5 hover:bg-surface-alt"><Plus size={16} /></button>
                  </div>
                </div>
              </div>
              <button onClick={handleAddToCart} disabled={!selectedVariant.available} className="btn btn-primary w-full text-base py-4 mb-4 group">
                <ShoppingBag size={20} />{selectedVariant.available ? "Add to Cart" : "Out of Stock"}
              </button>
              <div className="grid grid-cols-3 gap-4 pt-6 border-t" style={{ borderColor: "var(--line)" }}>
                <div className="text-center"><Truck className="mx-auto mb-1" size={24} style={{ color: "var(--primary)" }} /><p className="text-xs" style={{ color: "var(--muted)" }}>Free shipping over $75</p></div>
                <div className="text-center"><RotateCcw className="mx-auto mb-1" size={24} style={{ color: "var(--primary)" }} /><p className="text-xs" style={{ color: "var(--muted)" }}>7-day returns</p></div>
                <div className="text-center"><Shield className="mx-auto mb-1" size={24} style={{ color: "var(--primary)" }} /><p className="text-xs" style={{ color: "var(--muted)" }}>Warranty included</p></div>
              </div>
              <p className="text-xs mt-4" style={{ color: "var(--muted)" }}>SKU: {selectedVariant.sku}</p>
            </motion.div>
          </div>
        </div>
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p) => (<ProductCard key={p.id} product={p} />))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
