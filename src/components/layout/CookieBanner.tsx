"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const accepted = localStorage.getItem("poolhaus-cookie-accepted");
    if (!accepted) setShow(true);
  }, []);
  const handleAccept = () => { localStorage.setItem("poolhaus-cookie-accepted", "true"); setShow(false); };

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="relative z-40 px-4 py-3" initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ type: "spring", damping: 25, stiffness: 300 }}>
          <div className="container-max">
            <div className="glass-dark rounded-xl shadow-hover p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3" role="region" aria-label="Cookie notice">
              <p className="text-sm text-white/80 flex-1">We use cookies to improve your experience. By continuing to browse, you agree to our <Link href="/policies/cookie" className="underline" style={{ color: "var(--accent-light)" }}>Cookie Policy</Link>.</p>
              <button onClick={handleAccept} className="btn btn-accent whitespace-nowrap">Got it</button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
