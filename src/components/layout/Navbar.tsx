"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-6 left-1/2 z-50 w-[92%] max-w-7xl -translate-x-1/2"
    >
      <nav className="flex items-center justify-between rounded-2xl border border-[#D4AF37]/10 bg-white/[0.03] px-8 py-4 backdrop-blur-2xl">

        <div className="text-lg font-semibold tracking-[0.35em] text-[#F5D76E]">
          FINTRACE
        </div>

      </nav>
    </motion.header>
  );
}