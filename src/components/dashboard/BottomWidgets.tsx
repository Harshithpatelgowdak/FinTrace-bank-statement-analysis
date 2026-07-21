"use client";

import { motion } from "framer-motion";
import {
  Bot,
  ShieldAlert,
  FileText,
  ArrowRight,
} from "lucide-react";

export default function BottomWidgets() {
  return (
    <div className="grid gap-6 md:grid-cols-3">

      {/* AI Assistant */}

      <motion.div
        whileHover={{ y: -6 }}
        className="group rounded-3xl border border-[#D4AF37]/20 bg-[#0A0A0A]/80 p-6 backdrop-blur-xl"
      >

        <div className="flex items-center justify-between">

          <div className="rounded-2xl bg-[#D4AF37]/10 p-3">
            <Bot
              className="text-[#D4AF37]"
              size={24}
            />
          </div>

          <div className="flex items-center gap-2">

            <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />

            <span className="text-xs text-green-400">
              ONLINE
            </span>

          </div>

        </div>

        <h3 className="mt-6 text-xl font-bold">
          AI Assistant
        </h3>

        <p className="mt-3 text-neutral-400 leading-7">
          Investigation completed successfully.
          Three suspicious entities detected.
        </p>

      </motion.div>

      {/* Risk Alerts */}

      <motion.div
        whileHover={{ y: -6 }}
        className="group rounded-3xl border border-[#D4AF37]/20 bg-[#0A0A0A]/80 p-6 backdrop-blur-xl"
      >

        <div className="flex items-center justify-between">

          <div className="rounded-2xl bg-red-500/10 p-3">
            <ShieldAlert
              className="text-red-400"
              size={24}
            />
          </div>

          <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs text-red-400">
            HIGH
          </span>

        </div>

        <h3 className="mt-6 text-xl font-bold">
          Active Alerts
        </h3>

        <p className="mt-3 text-neutral-400 leading-7">
          14 transactions exceeded
          the configured fraud threshold.
        </p>

      </motion.div>

      {/* Reports */}

      <motion.div
        whileHover={{ y: -6 }}
        className="group rounded-3xl border border-[#D4AF37]/20 bg-[#0A0A0A]/80 p-6 backdrop-blur-xl"
      >

        <div className="flex items-center justify-between">

          <div className="rounded-2xl bg-[#D4AF37]/10 p-3">
            <FileText
              className="text-[#D4AF37]"
              size={24}
            />
          </div>

          <ArrowRight
            className="transition group-hover:translate-x-1 text-[#D4AF37]"
          />

        </div>

        <h3 className="mt-6 text-xl font-bold">
          Investigation Report
        </h3>

        <p className="mt-3 text-neutral-400 leading-7">
          AI-generated financial investigation
          report ready for export.
        </p>

      </motion.div>

    </div>
  );
}