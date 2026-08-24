import Link from "next/link";
import { categories, policyLinks, siteConfig } from "@/config/site";
import PaymentIcons from "@/components/payment/PaymentIcons";

export default function Footer() {
  return (
    <footer className="text-white" style={{ background: "var(--primary-dark)" }}>
      <div className="container-max px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">{siteConfig.name}</h3>
            <p className="text-sm text-white/70 leading-relaxed mb-4">{siteConfig.tagline}. Built for pool owners who demand quality.</p>
            <div className="text-sm text-white/60 space-y-1">
              <p>{siteConfig.email}</p>
              <p>{siteConfig.address.line1}</p>
              <p>{siteConfig.address.line2}</p>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide mb-4 text-white/90">Shop</h4>
            <ul className="space-y-2">
              {categories.slice(0, 5).map((cat) => (
                <li key={cat.slug}><Link href={`/shop/${cat.slug}`} className="text-sm text-white/70 hover:text-accent-light transition-colors">{cat.name}</Link></li>
              ))}
              <li><Link href="/shop" className="text-sm text-white/70 hover:text-accent-light transition-colors">All Products</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide mb-4 text-white/90">Support</h4>
            <ul className="space-y-2">
              <li><Link href="/contact" className="text-sm text-white/70 hover:text-accent-light transition-colors">Contact Us</Link></li>
              <li><Link href="/faq" className="text-sm text-white/70 hover:text-accent-light transition-colors">FAQ</Link></li>
              <li><Link href="/about" className="text-sm text-white/70 hover:text-accent-light transition-colors">About Us</Link></li>
              <li><Link href="/policies/shipping" className="text-sm text-white/70 hover:text-accent-light transition-colors">Shipping Info</Link></li>
              <li><Link href="/policies/returns" className="text-sm text-white/70 hover:text-accent-light transition-colors">Returns (7 Days)</Link></li>
              <li><Link href="/policies/warranty" className="text-sm text-white/70 hover:text-accent-light transition-colors">Warranty</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide mb-4 text-white/90">Legal</h4>
            <ul className="space-y-2">
              {policyLinks.map((link) => (
                <li key={link.href}><Link href={link.href} className="text-sm text-white/70 hover:text-accent-light transition-colors">{link.label}</Link></li>
              ))}
              <li><Link href="/policies/privacy#do-not-sell" className="text-sm text-white/70 hover:text-accent-light transition-colors">Do Not Sell My Info</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <p className="text-xs text-white/50">&copy; {new Date().getFullYear()} {siteConfig.name} Co. All rights reserved.</p>
            <Link href="/policies/prop65" className="text-xs text-white/50 hover:text-accent-light transition-colors">Prop 65 Warning</Link>
            <Link href="/policies/cookie" className="text-xs text-white/50 hover:text-accent-light transition-colors">Cookie Policy</Link>
            <Link href="/policies/accessibility" className="text-xs text-white/50 hover:text-accent-light transition-colors">Accessibility</Link>
          </div>
          <PaymentIcons />
        </div>
      </div>
    </footer>
  );
}
