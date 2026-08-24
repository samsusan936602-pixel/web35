"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Waves } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden" style={{ background: "var(--primary-dark)" }}>
      <Image
        src="/images/poolhaus-spa-courtyard-hero.png"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover object-[68%_center]"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(90deg, rgba(7,54,64,0.96) 0%, rgba(7,54,64,0.84) 42%, rgba(7,54,64,0.38) 67%, rgba(7,54,64,0.16) 100%)" }}
      />
      <div className="wave-container">
        <svg className="wave-svg" viewBox="0 0 2880 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path fill="#F4F1EC" d="M0,60 C360,100 720,20 1440,60 C2160,100 2520,20 2880,60 L2880,120 L0,120 Z" />
        </svg>
      </div>
      <motion.div className="absolute top-20 right-20 w-32 h-32 rounded-full blur-2xl" style={{ background: "rgba(201,123,90,0.2)" }} animate={{ y: [0, -20, 0], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="absolute bottom-40 left-10 w-48 h-48 rounded-full blur-3xl" style={{ background: "rgba(26,107,123,0.2)" }} animate={{ y: [0, 30, 0], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
      <div className="container-max relative z-10 px-6 py-24">
        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark mb-6">
            <Waves size={16} style={{ color: "var(--accent-light)" }} />
            <span className="text-sm text-white/80 font-medium">Premium Pool & Spa Maintenance Tools</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.05]">
            Keep Your Pool<br /><span style={{ color: "var(--accent-light)" }}>Pristine & Ready</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="text-lg md:text-xl text-white/70 mb-8 max-w-xl leading-relaxed">
            Professional-grade skimmer nets, brushes, spa tools, and organizers. Everything you need for a spotless pool and spa, delivered fast.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }} className="flex flex-wrap gap-4">
            <Link href="/shop" className="btn btn-accent text-base px-8 py-4 group">Shop All Products<ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></Link>
            <Link href="/shop/spa-tools" className="btn btn-on-dark text-base px-8 py-4 border-2 border-white/30 hover:bg-white/10">Explore Spa Tools</Link>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.5 }} className="flex items-center gap-8 mt-12">
            {[{ value: "70+", label: "Products" }, { value: "8", label: "Categories" }, { value: "$75+", label: "Free Ship" }, { value: "7-Day", label: "Returns" }].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-white/50 uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
