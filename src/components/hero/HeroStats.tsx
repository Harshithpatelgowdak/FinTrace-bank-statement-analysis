"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "98.7%", label: "AI Accuracy" },
  { value: "1.4M+", label: "Transactions" },
  { value: "24/7", label: "Monitoring" },
];

export default function HeroStats() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.4 }}
      className="mt-24 grid w-full max-w-4xl grid-cols-3 gap-6"
    >
      {stats.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-[#D4AF37]/10 bg-white/[0.03] p-6 backdrop-blur-xl"
        >
          <h2 className="text-3xl font-bold text-[#F4D675]">
            {item.value}
          </h2>

          <p className="mt-2 text-sm text-neutral-400">
            {item.label}
          </p>
        </div>
      ))}
    </motion.div>
  );
}