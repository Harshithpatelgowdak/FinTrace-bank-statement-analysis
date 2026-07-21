"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

const bars = [45, 72, 58, 90, 66, 82, 55, 98, 76, 88, 62, 100];

export default function LiveChart() {
  return (
    <div className="rounded-3xl border border-[#D4AF37]/20 bg-[#0A0A0A]/80 p-8 backdrop-blur-xl">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm uppercase tracking-[0.3em] text-[#D4AF37]">
            Live Analytics
          </p>

          <h3 className="mt-2 text-2xl font-bold">
            Transaction Activity
          </h3>
          <div className="mt-4 flex items-center gap-2 relative">
            <motion.span
              animate={{
                y: [-2, 2, -2],
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
                delay: 0.15,
              }}
              className="
                absolute
                -top-7
                left-1/2
                -translate-x-1/2
                text-[10px]
                font-semibold
                text-[#D4AF37]
              "
            >
              {bars[0]}%
            </motion.span>

            <span className="text-sm text-green-400">
              LIVE ANALYSIS
            </span>
          </div>

        </div>

        <TrendingUp className="text-[#D4AF37]" size={30} />

      </div>

      {/* Chart */}

      <div className="mt-12 flex h-64 items-end justify-between gap-3">

        {bars.map((height, index) => (

          <motion.div
            key={index}
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
  opacity: 1,
  height: [
    `${height}%`,
    `${Math.min(height + 8, 100)}%`,
    `${Math.max(height - 6, 20)}%`,
    `${height}%`,
  ],
}}
            viewport={{ once: true }}
            transition={{
  duration: 4,
  repeat: Infinity,
  delay: index * 0.18,
  ease: "easeInOut",
}}
className="
group
relative
flex-1
cursor-pointer
rounded-t-full
bg-gradient-to-t
from-[#8A6A10]
via-[#D4AF37]
to-[#FFE58F]
transition-all
duration-500
hover:scale-y-110
"          >

            {/* Glow */}

            <div className="absolute inset-0 rounded-t-full opacity-0 blur-md transition duration-300 group-hover:opacity-100 bg-[#FFD54A]/60" />

          </motion.div>

        ))}

      </div>

      {/* Bottom Labels */}

      <div className="mt-6 flex justify-between text-xs uppercase tracking-[0.2em] text-neutral-500">

        <span>Jan</span>
        <span>Feb</span>
        <span>Mar</span>
        <span>Apr</span>
        <span>May</span>
        <span>Jun</span>

      </div>

    </div>
  );
}