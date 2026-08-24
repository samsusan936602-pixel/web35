import type { Metadata } from "next";
import Link from "next/link";
import { Target, Heart, Truck, Shield } from "lucide-react";

export const metadata: Metadata = { title: "About Us", description: "Explore the PoolHaus collection of pool and spa maintenance tools, shipping information, and customer policies." };

const values = [
  { icon: Target, title: "Focused Catalog", desc: "Shop pool nets, pipe and fitting tools, covers, and spa maintenance essentials." },
  { icon: Heart, title: "Customer Support", desc: "Contact support@poolhaus.com with questions about an order or a policy." },
  { icon: Truck, title: "Shipping", desc: "Orders of $75 or more qualify for free shipping. See the Shipping Policy for details." },
  { icon: Shield, title: "Returns & Warranty", desc: "Review the 7-day returns policy and product warranty terms before ordering." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      <div className="text-white py-20" style={{ background: "var(--primary-dark)" }}>
        <div className="container-max px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">About PoolHaus</h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">Pool and spa maintenance tools organized for routine care and easy browsing.</p>
        </div>
      </div>
      <section className="section-padding">
        <div className="container-max max-w-4xl">
          <div>
            <h2 className="text-3xl font-bold mb-4">The PoolHaus Collection</h2>
            <p className="text-lg leading-relaxed mb-6" style={{ color: "var(--muted)" }}>PoolHaus lists 93 pool and spa maintenance products across four categories: pool skimmer nets, pipe and fitting tools, spa and pool covers, and spa maintenance tools.</p>
            <p className="text-lg leading-relaxed mb-6" style={{ color: "var(--muted)" }}>Product pages include available options, current pricing, and product images. Use the category pages to compare items for your maintenance routine.</p>
            <p className="text-lg leading-relaxed mb-12" style={{ color: "var(--muted)" }}>Before placing an order, review the Shipping Policy, 7-Day Returns Policy, and Warranty Policy for the applicable terms.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {values.map((val, i) => (
              <div key={i} className="card p-6 text-center">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(10,77,92,0.1)" }}>
                  <val.icon size={26} style={{ color: "var(--primary)" }} />
                </div>
                <h3 className="text-lg font-bold mb-2">{val.title}</h3>
                <p className="text-sm" style={{ color: "var(--muted)" }}>{val.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center"><Link href="/shop" className="btn btn-primary">Shop Our Products</Link></div>
        </div>
      </section>
    </div>
  );
}
