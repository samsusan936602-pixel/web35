import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";
import CookieBanner from "@/components/layout/CookieBanner";
import Toast from "@/components/ui/Toast";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "PoolHaus — Premium Pool & Spa Maintenance Tools", template: "%s | PoolHaus" },
  description: "PoolHaus offers premium pool skimmer nets, brushes, pipe cleaning tools, spa cleaning tools, and pool organization accessories. Free shipping on orders over $75.",
  openGraph: { title: "PoolHaus — Premium Pool & Spa Maintenance Tools", description: "Premium pool skimmer nets, brushes, pipe cleaning tools, spa cleaning tools, and pool organization accessories.", type: "website", siteName: "PoolHaus" },
  twitter: { card: "summary_large_image", title: "PoolHaus — Premium Pool & Spa Maintenance Tools", description: "Premium pool skimmer nets, brushes, pipe cleaning tools, spa cleaning tools, and pool organization accessories." },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@400,500,700,800&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <CookieBanner />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <Toast />
      </body>
    </html>
  );
}
