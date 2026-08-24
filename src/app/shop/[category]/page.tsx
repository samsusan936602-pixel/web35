import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductCard from "@/components/product/ProductCard";
import { getProductsByCategory } from "@/lib/data/products";
import { categories } from "@/config/site";

export function generateStaticParams() {
  return categories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category: slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return {};
  return { title: cat.name, description: cat.description };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();
  const products = getProductsByCategory(slug);

  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      <div className="text-white py-16" style={{ background: "var(--primary-dark)" }}>
        <div className="container-max px-4 md:px-6">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{cat.name}</h1>
          <p className="text-white/70 text-lg max-w-2xl">{cat.description}</p>
        </div>
      </div>
      <div className="container-max px-4 md:px-6 py-8">
        <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>{products.length} products</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
