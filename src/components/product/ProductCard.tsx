"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";
import { useCart, useToast } from "@/lib/store";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const firstAvailable = product.variants.find((v) => v.available) || product.variants[0];
  const isConfigurable = product.tags?.includes("configurable") ?? false;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!firstAvailable) return;
    addItem({ productId: product.id, slug: product.slug, title: product.title, image: product.images[0], price: firstAvailable.price, variantId: firstAvailable.id, variantTitle: firstAvailable.title });
    showToast(`${product.title} added to cart`);
  };

  return (
    <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", damping: 25, stiffness: 400 }} className="card card-hover group">
      <Link href={`/product/${product.slug}`}>
        <div className="relative aspect-square overflow-hidden bg-surface-alt rounded-t-2xl">
          <Image src={product.images[0]} alt={product.title} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-500" style={product.tags?.includes("duratherm") ? { objectPosition: "75% center" } : undefined} />
          {product.compareAtPrice && <span className="absolute top-3 left-3 badge badge-accent">Sale</span>}
          {product.price < 7 && <span className="absolute top-3 right-3 badge badge-success">Great Value</span>}
        </div>
        <div className="p-4">
          <h3 className="text-sm font-semibold line-clamp-2 mb-1 min-h-[2.5rem]">{product.title}</h3>
          <p className="text-xs mb-2 line-clamp-1" style={{ color: "var(--muted)" }}>{isConfigurable ? `Custom fit · ${product.variants.length} configurations` : `${product.variants.length} options available`}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold" style={{ color: "var(--primary)" }}>{formatPrice(product.price)}</span>
              {product.compareAtPrice && <span className="text-sm line-through" style={{ color: "var(--muted)" }}>{formatPrice(product.compareAtPrice)}</span>}
            </div>
            {isConfigurable ? (
              <span className="btn btn-primary text-xs px-4 py-2">Configure</span>
            ) : (
              <button onClick={handleQuickAdd} className="btn btn-primary text-xs px-4 py-2">Add</button>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
