import type { Metadata } from "next";
import { Suspense } from "react";
import ShopContent from "./ShopContent";

export const metadata: Metadata = {
  title: "Shop All Products",
  description: "Browse all pool and spa maintenance tools at PoolHaus. Skimmer nets, brushes, spa tools, and more.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center"><div className="shimmer w-32 h-32 rounded-full" /></div>}>
      <ShopContent />
    </Suspense>
  );
}
