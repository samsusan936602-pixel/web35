"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, Search } from "lucide-react";
import { useCart } from "@/lib/store";
import { categories, navLinks, siteConfig } from "@/config/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const { items, openCart } = useCart();
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "glass shadow-soft" : "bg-surface"}`}>
      <div className="container-max flex items-center justify-between px-4 md:px-6 h-16 md:h-20">
        <button className="md:hidden p-2 -ml-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl md:text-3xl font-bold tracking-tight" style={{ color: "var(--primary)" }}>{siteConfig.name}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.href === "/shop" ? (
              <div key={link.href} className="relative" onMouseEnter={() => setShopOpen(true)} onMouseLeave={() => setShopOpen(false)}>
                <Link href={link.href} className="text-sm font-semibold hover:text-primary transition-colors">{link.label}</Link>
                {shopOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[640px]">
                    <div className="glass rounded-2xl shadow-hover p-6 grid grid-cols-2 gap-3">
                      {categories.map((cat) => (
                        <Link key={cat.slug} href={`/shop/${cat.slug}`} className="flex items-start gap-3 p-3 rounded-lg hover:bg-surface-alt transition-colors">
                          <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(10,77,92,0.1)" }}>
                            <span className="text-xs font-bold" style={{ color: "var(--primary)" }}>{cat.shortName.slice(0, 2).toUpperCase()}</span>
                          </div>
                          <div>
                            <p className="text-sm font-semibold">{cat.name}</p>
                            <p className="text-xs" style={{ color: "var(--muted)" }}>{cat.description.slice(0, 50)}...</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link key={link.href} href={link.href} className="text-sm font-semibold hover:text-primary transition-colors">{link.label}</Link>
            )
          )}
        </nav>
        <div className="flex items-center gap-2 md:gap-4">
          <Link href="/auth/login" className="hidden md:inline-flex text-sm font-semibold hover:text-primary transition-colors">
            Sign in
          </Link>
          <button className="p-2 hover:text-primary transition-colors" aria-label="Search"><Search size={20} /></button>
          <button onClick={openCart} className="relative p-2 hover:text-primary transition-colors" aria-label="Cart">
            <ShoppingBag size={22} />
            {itemCount > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center" style={{ background: "var(--accent)" }}>{itemCount}</span>}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="md:hidden glass border-t" style={{ borderColor: "var(--line)" }}>
          <nav className="container-max px-4 py-4 flex flex-col gap-3">
            <div className="flex items-center gap-3 pb-3 border-b" style={{ borderColor: "var(--line)" }}>
              <Link href="/auth/login" className="btn btn-primary text-sm" onClick={() => setMobileOpen(false)}>Sign in</Link>
              <Link href="/auth/register" className="text-sm font-semibold hover:text-primary transition-colors" onClick={() => setMobileOpen(false)}>Create account</Link>
            </div>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm font-semibold py-2" onClick={() => setMobileOpen(false)}>{link.label}</Link>
            ))}
            <div className="border-t pt-3" style={{ borderColor: "var(--line)" }}>
              <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: "var(--muted)" }}>Categories</p>
              {categories.map((cat) => (
                <Link key={cat.slug} href={`/shop/${cat.slug}`} className="block text-sm py-1.5" onClick={() => setMobileOpen(false)}>{cat.name}</Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
