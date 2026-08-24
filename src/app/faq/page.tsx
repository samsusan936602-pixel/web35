import type { Metadata } from "next";
import FAQItem from "./FAQItem";

export const metadata: Metadata = { title: "FAQ", description: "Frequently asked questions about PoolHaus products, shipping, returns, and warranties." };

const faqs = [
  { q: "How long does shipping take?", a: "Standard shipping takes 3-7 business days within the United States. Expedited (2-3 business days) and overnight options are also available at checkout. Orders are processed within 1-2 business days." },
  { q: "Do you offer free shipping?", a: "Yes! We offer free standard shipping on all orders over $75 within the United States. Orders under $75 have a flat shipping rate based on order value." },
  { q: "What is your return policy?", a: "We offer a 7-day return window from the date of delivery. Items must be unused and in their original packaging. Some items, such as spa pillows and opened chemical testing supplies, are non-returnable for hygiene reasons." },
  { q: "How do I start a return?", a: "Contact us at support@poolhaus.com with your order number and the reason for the return. We'll provide a Return Authorization number and return shipping instructions." },
  { q: "What is your warranty policy?", a: "Electronic products are covered by a 1-year warranty, and non-electronic products are covered by a 90-day warranty. Both cover defects in materials and workmanship under normal use." },
  { q: "Do you ship internationally?", a: "Currently, we only ship to addresses within the 50 United States. We do not ship to P.O. Boxes, APO/FPO addresses, or international destinations." },
  { q: "How can I track my order?", a: "Once your order ships, you'll receive an email with a tracking number. You can track your package through the carrier's website. Tracking information may take up to 24 hours to become active." },
  { q: "What payment methods do you accept?", a: "We accept Visa, Mastercard, American Express, Discover, PayPal, Apple Pay, and Google Pay. All payments are processed securely through our PCI-compliant payment gateway." },
  { q: "Is my payment information secure?", a: "Yes. We use SSL encryption for all data transfers and process payments through a PCI-compliant gateway. We do not store your full credit card number on our servers." },
  { q: "Can I modify or cancel my order?", a: "If you need to modify or cancel your order, contact us immediately at support@poolhaus.com. If the order hasn't shipped yet, we can make changes. Once an order has shipped, it cannot be modified." },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      <div className="text-white py-16" style={{ background: "var(--primary-dark)" }}>
        <div className="container-max px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-white/70 text-lg max-w-2xl">Find answers to common questions about our products, shipping, returns, and more.</p>
        </div>
      </div>
      <div className="container-max px-4 md:px-6 py-12">
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (<FAQItem key={i} question={faq.q} answer={faq.a} />))}
        </div>
      </div>
    </div>
  );
}
