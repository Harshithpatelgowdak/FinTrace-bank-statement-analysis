"use client";

import { motion } from "framer-motion";

export default function FeatureCard({
  icon: Icon,
  title,
  description,
}: any) {
  return (
    <motion.div
      whileHover={{
        y: -12,
        rotateX: 6,
        rotateY: -6,
      }}
      transition={{
        duration: 0.3,
      }}
      className="
      group
      relative
      overflow-hidden
      rounded-3xl
      border
      border-[#D4AF37]/20
      bg-white/[0.03]
      p-8
      backdrop-blur-xl
      "
    >
      <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-gradient-to-br from-[#D4AF37]/10 to-transparent" />

      <div className="relative z-10">

        <div className="mb-8 inline-flex rounded-2xl border border-[#D4AF37]/30 p-4">

          <Icon
            size={34}
            className="text-[#D4AF37]"
          />

        </div>

        <h3 className="text-3xl font-bold">
          {title}
        </h3>

        <p className="mt-5 leading-8 text-neutral-400">
          {description}
        </p>

      </div>

    </motion.div>
  );
}