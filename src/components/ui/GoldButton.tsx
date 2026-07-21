"use client";

import { motion } from "framer-motion";

interface Props {
  children: React.ReactNode;
}

export default function GoldButton({ children }: Props) {
  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className="group relative overflow-hidden rounded-full border border-[#D4AF37]/25 bg-white/5 px-10 py-4 text-white backdrop-blur-xl transition-all duration-500 hover:border-[#F4D675] hover:shadow-[0_0_70px_rgba(212,175,55,.2)]"
    >
      <span className="relative z-10">
        {children}
      </span>

      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F4D675]/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    </motion.button>
  );
}