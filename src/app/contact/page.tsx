import type { Metadata } from "next";
import ContactForm from "./ContactForm";
import { Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Contact Us", description: "Get in touch with PoolHaus. We're here to help with any questions about our products or your order." };

export default function ContactPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      <div className="text-white py-16" style={{ background: "var(--primary-dark)" }}>
        <div className="container-max px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-white/70 text-lg max-w-2xl">Have a question? We&apos;d love to hear from you. Reach out using the form below.</p>
        </div>
      </div>
      <div className="container-max px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="md:col-span-1 space-y-6">
            <div className="card p-6"><Mail className="mb-3" size={24} style={{ color: "var(--primary)" }} /><h3 className="font-bold mb-1">Email</h3><p className="text-sm" style={{ color: "var(--muted)" }}>{siteConfig.email}</p><p className="text-xs mt-1" style={{ color: "var(--muted)" }}>We respond within 24 hours</p></div>
            <div className="card p-6"><MapPin className="mb-3" size={24} style={{ color: "var(--primary)" }} /><h3 className="font-bold mb-1">Address</h3><p className="text-sm" style={{ color: "var(--muted)" }}>{siteConfig.address.line1}</p><p className="text-sm" style={{ color: "var(--muted)" }}>{siteConfig.address.line2}</p><p className="text-sm" style={{ color: "var(--muted)" }}>{siteConfig.address.country}</p></div>
            <div className="card p-6"><Clock className="mb-3" size={24} style={{ color: "var(--primary)" }} /><h3 className="font-bold mb-1">Hours</h3><p className="text-sm" style={{ color: "var(--muted)" }}>Mon-Fri: 8am - 6pm EST</p><p className="text-sm" style={{ color: "var(--muted)" }}>Sat: 9am - 4pm EST</p><p className="text-sm" style={{ color: "var(--muted)" }}>Sun: Closed</p></div>
          </div>
          <div className="md:col-span-2"><ContactForm /></div>
        </div>
      </div>
    </div>
  );
}
