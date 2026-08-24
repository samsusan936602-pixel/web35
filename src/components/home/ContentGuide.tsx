"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BookOpen, Wrench, Droplets } from "lucide-react";

const guides = [
  { icon: Droplets, title: "Pool Skimming 101", desc: "Learn the proper technique for skimming your pool surface efficiently to keep debris at bay.", read: "5 min read" },
  { icon: Wrench, title: "Spa Maintenance Checklist", desc: "A comprehensive weekly checklist to keep your hot tub or spa in pristine condition year-round.", read: "8 min read" },
  { icon: BookOpen, title: "Winterizing Your Pool Tools", desc: "How to properly clean and store your pool maintenance equipment during the off-season.", read: "6 min read" },
];

export default function ContentGuide() {
  return (
    <section className="section-padding">
      <div className="container-max">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <p className="text-sm font-bold uppercase tracking-wide mb-2" style={{ color: "var(--accent)" }}>Guides</p>
          <h2 className="text-4xl md:text-5xl font-bold">Expert Tips & Tricks</h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {guides.map((guide, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Link href="/faq" className="card card-hover p-8 block group h-full">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors" style={{ background: "rgba(201,123,90,0.1)" }}>
                  <guide.icon size={26} style={{ color: "var(--accent)" }} />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{guide.title}</h3>
                <p className="text-sm mb-4 leading-relaxed" style={{ color: "var(--muted)" }}>{guide.desc}</p>
                <p className="text-xs" style={{ color: "var(--muted)" }}>{guide.read}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
