import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, Package, Mail } from "lucide-react";

export const metadata: Metadata = { title: "Order Confirmation", description: "Your order has been placed successfully." };

export default function ConfirmationPage() {
  const orderNumber = `PH-${Date.now().toString().slice(-8)}`;
  return (
    <div className="min-h-screen flex items-center" style={{ background: "var(--surface)" }}>
      <div className="container-max px-4 md:px-6 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "rgba(45,122,78,0.1)" }}>
            <CheckCircle size={40} style={{ color: "var(--success)" }} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Order Confirmed!</h1>
          <p className="text-lg mb-2" style={{ color: "var(--muted)" }}>Thank you for your purchase. Your order number is:</p>
          <p className="text-2xl font-bold mb-8" style={{ color: "var(--primary)" }}>{orderNumber}</p>
          <div className="card p-6 mb-8 text-left">
            <div className="flex items-start gap-4 mb-4">
              <Package className="flex-shrink-0 mt-1" size={24} style={{ color: "var(--primary)" }} />
              <div><p className="font-semibold">What happens next?</p><p className="text-sm" style={{ color: "var(--muted)" }}>We&apos;ll process your order within 1-2 business days. You&apos;ll receive a shipping confirmation email with tracking information once your order ships.</p></div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="flex-shrink-0 mt-1" size={24} style={{ color: "var(--primary)" }} />
              <div><p className="font-semibold">Need help?</p><p className="text-sm" style={{ color: "var(--muted)" }}>Contact us at support@poolhaus.com if you have any questions about your order.</p></div>
            </div>
          </div>
          <Link href="/shop" className="btn btn-primary">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
