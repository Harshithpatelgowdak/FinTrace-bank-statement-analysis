"use client";

import { motion } from "framer-motion";
import {
  ShieldAlert,
  BrainCircuit,
  Network,
  FileCheck2,
} from "lucide-react";

const events = [
  {
    time: "09:42",
    title: "High-risk transaction detected",
    status: "Critical",
    icon: ShieldAlert,
    color: "bg-red-500",
  },
  {
    time: "09:44",
    title: "AI risk analysis completed",
    status: "AI",
    icon: BrainCircuit,
    color: "bg-[#D4AF37]",
  },
  {
    time: "09:47",
    title: "Network correlation generated",
    status: "Linked",
    icon: Network,
    color: "bg-cyan-500",
  },
  {
    time: "09:50",
    title: "Investigation report created",
    status: "Completed",
    icon: FileCheck2,
    color: "bg-green-500",
  },
];

export default function Timeline() {
  return (
    <div className="rounded-3xl border border-[#D4AF37]/20 bg-[#0A0A0A]/80 p-8 backdrop-blur-xl">

      <div className="mb-8">

        <p className="uppercase tracking-[0.3em] text-sm text-[#D4AF37]">
          Investigation Timeline
        </p>

        <h3 className="mt-2 text-2xl font-bold">
          Live Investigation Feed
        </h3>

      </div>

      <div className="space-y-6">

        {events.map((event, index) => {
          const Icon = event.icon;

          return (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              className="group flex gap-5"
            >
              {/* Timeline Dot */}

              <div className="flex flex-col items-center">

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${event.color} shadow-lg`}
                >
                  <Icon size={20} />
                </div>

                {index !== events.length - 1 && (
                  <div className="mt-2 h-16 w-[2px] bg-gradient-to-b from-[#D4AF37] to-transparent" />
                )}

              </div>

              {/* Event Card */}

              <div className="flex-1 rounded-2xl border border-white/5 bg-white/[0.03] p-5 transition-all duration-300 group-hover:border-[#D4AF37]/40">

                <div className="flex items-center justify-between">

                  <span className="text-sm text-neutral-500">
                    {event.time}
                  </span>

                  <span className="rounded-full border border-[#D4AF37]/20 px-3 py-1 text-xs text-[#D4AF37]">
                    {event.status}
                  </span>

                </div>

                <p className="mt-3 text-white font-medium">
                  {event.title}
                </p>

              </div>

            </motion.div>
          );
        })}

      </div>

    </div>
  );
}