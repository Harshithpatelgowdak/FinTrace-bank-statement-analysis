"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="flex h-16 w-8 justify-center rounded-full border border-[#D4AF37]/30">
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="mt-2 h-3 w-3 rounded-full bg-[#D4AF37]"
          />
        </div>

        <p className="text-xs tracking-[0.4em] text-[#D4AF37]/60">
          SCROLL
        </p>
      </div>
    </motion.div>
  );
}