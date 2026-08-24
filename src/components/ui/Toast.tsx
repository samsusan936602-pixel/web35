"use client";

import { useToast } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";

export default function Toast() {
  const { message, visible } = useToast();
  return (
    <AnimatePresence>
      {visible && (
        <motion.div className="fixed top-20 right-4 z-[200]" initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 100, opacity: 0 }}>
          <div className="glass rounded-xl shadow-hover p-4 flex items-center gap-3 max-w-sm">
            <CheckCircle className="flex-shrink-0" size={20} style={{ color: "var(--success)" }} />
            <p className="text-sm font-medium">{message}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
