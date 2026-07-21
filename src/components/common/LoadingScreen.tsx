"use client";

import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050505]"
    >
      <div className="text-center">

        {/* Logo */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-b from-[#FFF5CC] via-[#F6D96B] to-[#B58D1A] bg-clip-text text-transparent text-6xl font-black tracking-[0.5em]"
        >
          FINTRACE
        </motion.h1>

        {/* Status */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-[#D4AF37]/80 tracking-[0.35em] uppercase text-sm"
        >
          Initializing AI Investigation Engine...
        </motion.p>

        {/* Progress Bar */}
        <div className="mx-auto mt-10 h-[3px] w-80 overflow-hidden rounded-full bg-white/10">

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{
              duration: 2.2,
              ease: "easeInOut",
            }}
            className="h-full rounded-full bg-gradient-to-r from-[#B58D1A] via-[#F6D96B] to-[#D4AF37]"
          />

        </div>

        {/* Percentage */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-5 text-neutral-500 text-sm"
        >
          Loading Financial Intelligence...
        </motion.p>

      </div>
    </motion.div>
  );
}