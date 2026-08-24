import type { Category, NavItem } from "@/lib/types";

export const siteConfig = {
  name: "PoolHaus",
  shortName: "PoolHaus",
  tagline: "Premium Pool & Spa Maintenance Tools",
  description: "PoolHaus offers premium pool skimmer nets, brushes, pipe cleaning tools, spa cleaning tools, and pool organization accessories. Free shipping on orders over $75.",
  url: "https://poolhaus.com",
  email: "support@poolhaus.com",
  phone: "[To be updated]",
  address: { line1: "[Company Address Line 1]", line2: "[City, State ZIP]", country: "United States" },
  freeShippingThreshold: 75,
  currency: "USD",
  social: {},
};

export const categories: Category[] = [
  { slug: "pool-nets", name: "Pool Skimmer Nets", shortName: "Skimmer Nets", description: "Premium pool surface skimmer nets, baskets, and accessories for leaves, debris, and bugs.", icon: "Fish" },
  { slug: "pipe-cleaning", name: "Pipe & Fitting Tools", shortName: "Pipe & Fittings", description: "Professional pipe fittings, valves, and plumbing tools for pool maintenance.", icon: "Pipe" },
  { slug: "pool-covers", name: "Spa & Pool Covers", shortName: "Pool Covers", description: "Premium spa covers, cover lifters, and pool cover accessories for secure fitting.", icon: "Umbrella" },
  { slug: "spa-tools", name: "Spa Maintenance Tools", shortName: "Spa Tools", description: "Specialized cleaning tools, pillows, and accessories for hot tubs, spas, and jacuzzis.", icon: "Sparkles" },
];

export const navLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

export const policyLinks: NavItem[] = [
  { label: "Shipping Policy", href: "/policies/shipping" },
  { label: "Returns Policy", href: "/policies/returns" },
  { label: "Refund Policy", href: "/policies/refund" },
  { label: "Privacy Policy", href: "/policies/privacy" },
  { label: "Terms of Service", href: "/policies/terms" },
  { label: "Warranty Policy", href: "/policies/warranty" },
  { label: "Cookie Policy", href: "/policies/cookie" },
  { label: "Prop 65 Warning", href: "/policies/prop65" },
  { label: "Accessibility Statement", href: "/policies/accessibility" },
];
