"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeftRight,
  Wallet,
  Network,
  RefreshCw,
  Play,
  CheckCircle2,
  Clock3,
} from "lucide-react";

const initialModules = [
  {
    title: "FIFO Analysis",
    description:
      "Match debit and credit transactions using FIFO methodology.",
    icon: ArrowLeftRight,
    status: "Ready",
    risk: "Medium",
    progress: 0,
  },
  {
    title: "Money Flow",
    description:
      "Trace movement of funds across linked accounts.",
    icon: Wallet,
    status: "Ready",
    risk: "High",
    progress: 0,
  },
  {
    title: "Relation Graph",
    description:
      "Generate an interactive network of entities.",
    icon: Network,
    status: "Ready",
    risk: "Medium",
    progress: 0,
  },
  {
    title: "Round Trip",
    description:
      "Detect circular fund movement and laundering patterns.",
    icon: RefreshCw,
    status: "Ready",
    risk: "Critical",
    progress: 0,
  },
];

export default function InvestigationCardsed() {
  const router = useRouter();

  const [modules, setModules] = useState(initialModules);
  const [loading, setLoading] = useState<number | null>(null);

  const startAnalysis = async (index: number, route: string) => {
    setLoading(index);

    for (let i = 10; i <= 100; i += 10) {
      await new Promise((r) => setTimeout(r, 180));

      setModules((prev) =>
        prev.map((m, idx) =>
          idx === index
            ? {
                ...m,
                progress: i,
                status: i === 100 ? "Completed" : "Running",
              }
            : m
        )
      );
    }

    router.push(route);
    setLoading(null);
  };

  return (
    <section className="mt-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Investigation Modules</h2>
          <p className="mt-2 text-gray-400">
            Launch fraud detection modules individually.
          </p>
        </div>
      </div>

      <div className="grid gap-7 lg:grid-cols-2">
        {modules.map((module, index) => {
          const Icon = module.icon;
          
          const routes = [
            "/dashboard/fifo",
            "/dashboard/money-flow",
            "/dashboard/relation-graph",
            "/dashboard/round-trip",
          ];

          return (
            <motion.div
              key={module.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-7"
            >
              {/* Gold Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/10 via-transparent to-transparent opacity-0 transition-all duration-500 group-hover:opacity-100" />

              <div className="relative">
                {/* Top Headers */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="rounded-2xl bg-[#D4AF37]/10 p-4">
                      <Icon size={28} className="text-[#D4AF37]" />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold">{module.title}</h3>
                      <p className="mt-1 text-sm text-gray-500">{module.description}</p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold border ${
                      module.status === "Completed"
                        ? "bg-green-500/10 text-green-400 border-green-500/20"
                        : module.status === "Running"
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse"
                        : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                    }`}
                  >
                    {module.status}
                  </span>
                </div>

                {/* Module KPI Row Data */}
                <div className="mt-8 grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-500">Risk</p>
                    <p className="mt-2 font-semibold text-[#D4AF37]">{module.risk}</p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-500">Duration</p>
                    <div className="mt-2 flex items-center gap-2 text-gray-300">
                      <Clock3 size={16} className="text-gray-400" />
                      <span>~20s</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-500">Output</p>
                    <div className="mt-2 flex items-center gap-2 text-gray-300">
                      <CheckCircle2 size={16} className="text-green-400" />
                      <span>Report</span>
                    </div>
                  </div>
                </div>

                {/* Progress Tracking Matrix */}
                <div className="mt-8">
                  <div className="mb-2 flex justify-between text-sm text-gray-500">
                    <span>Status</span>
                    <span className="font-mono">{module.progress}%</span>
                  </div>

                  <div className="h-2 rounded-full bg-neutral-800 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${module.progress}%` }}
                      className="h-full rounded-full bg-[#D4AF37]"
                    />
                  </div>
                </div>

                {/* Interactive State Action Button Trigger */}
                <button
                  onClick={() => startAnalysis(index, routes[index])}
                  disabled={loading !== null}
                  className="
                    mt-8
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-3
                    rounded-2xl
                    bg-[#D4AF37]
                    py-4
                    font-semibold
                    text-black
                    transition
                    hover:scale-[1.02]
                    disabled:opacity-40
                    disabled:cursor-not-allowed
                  "
                >
                  <Play size={18} className={loading === index ? "animate-spin" : ""} />
                  {loading === index ? "Analyzing..." : "Start Analysis"}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}