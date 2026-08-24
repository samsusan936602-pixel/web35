"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BrandStory() {
  return (
    <section className="section-padding">
      <div className="container-max">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-hover">
              <Image
                src="/images/poolhaus-spa-courtyard-story.png"
                alt="Sunlit coastal spa courtyard with water, limestone, and planting"
                fill
                sizes="(max-width: 768px) calc(100vw - 3rem), 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/25 via-transparent to-transparent" />
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <p className="text-sm font-bold uppercase tracking-wide mb-3" style={{ color: "var(--accent)" }}>The Collection</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Pool & Spa Maintenance, Clearly Organized</h2>
            <p className="text-lg leading-relaxed mb-4" style={{ color: "var(--muted)" }}>Browse tools across four focused categories: skimmer nets, pipe and fitting tools, covers, and spa maintenance essentials.</p>
            <p className="text-lg leading-relaxed mb-8" style={{ color: "var(--muted)" }}>Every product page lists its available options, price, images, and policy information to help you choose the right tool for routine care.</p>
            <Link href="/about" className="btn btn-primary group">Explore the Collection<ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
