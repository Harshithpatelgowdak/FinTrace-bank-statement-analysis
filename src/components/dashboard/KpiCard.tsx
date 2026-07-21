"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import AnimatedCounter from "../common/AnimatedCounter";

interface Props {
  icon: LucideIcon;
  title: string;
  end: number;
  decimals?: number;
  suffix?: string;
}

export default function KpiCard({
  icon: Icon,
  title,
  end,
  decimals = 0,
  suffix = "",
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{
        y: -12,
        scale: 1.05,
        rotateX: 5,
        rotateY: -5,
      }}
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 18,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-white/5
        bg-white/[0.03]
        p-6
        transition-all
        duration-500
        hover:border-[#D4AF37]/40
        hover:bg-[#D4AF37]/5
        hover:shadow-[0_0_40px_rgba(212,175,55,0.18)]
      "
    >
      {/* Gold Reflection */}
      <div
        className="
          absolute
          inset-0
          rounded-2xl
          bg-gradient-to-br
          from-[#D4AF37]/10
          via-transparent
          to-transparent
          opacity-0
          transition-all
          duration-700
          group-hover:opacity-100
        "
      />

      {/* Soft Gold Glow */}
      <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top,rgba(212,175,55,.15),transparent_70%)]" />

      {/* Shine Sweep */}
      <div className="absolute -left-full top-0 h-full w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-all duration-1000 group-hover:left-[150%]" />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#D4AF37]/10 p-3 transition-all duration-500 group-hover:border-[#D4AF37]/50 group-hover:bg-[#D4AF37]/15">
            <motion.div
              whileHover={{
                rotate: 360,
                scale: 1.15,
              }}
              transition={{
                duration: 0.7,
              }}
            >
              <Icon
                className="mb-0 h-8 w-8 text-[#D4AF37]"
              />
            </motion.div>
          </div>

          <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
        </div>

        {/* Value */}
        <h3 className="mt-8 text-4xl font-black text-white">
          <motion.div
            whileHover={{
              scale: 1.08,
            }}
          >
            <AnimatedCounter
              end={end}
              decimals={decimals}
              suffix={suffix}
            />
          </motion.div>
        </h3>

        {/* Label */}
        <p className="mt-2 text-sm uppercase tracking-[0.25em] text-neutral-400 transition-colors duration-500 group-hover:text-white">
          {title}
        </p>
      </div>
    </motion.div>
  );
}