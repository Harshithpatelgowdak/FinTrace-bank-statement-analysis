"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getLatestAnalysis } from "@/services/latestAnalysis";
import {
  RefreshCw,
  Download,
  Search,
  Filter,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";

type AnalysisData = {
  round_trip?: {
    round_trips?: any[];
  };
  risk_score?: number;
};

export default function RoundTriped() {
  const [analysis, setAnalysis] = useState<AnalysisData>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await getLatestAnalysis();
        if (data) {
          setAnalysis(data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const cycles = analysis.round_trip?.round_trips ?? [];

  return (
    <section className="text-white">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">Round Trip Detection</h1>
          <p className="mt-2 text-gray-400">
            Detect circular transaction patterns and laundering behavior.
          </p>
        </div>

        <button className="flex items-center gap-3 rounded-2xl bg-[#D4AF37] px-6 py-4 font-semibold text-black transition hover:scale-[1.02]">
          <Download size={18} />
          Export
        </button>
      </div>

      {/* KPI Section */}
      <div className="grid gap-6 md:grid-cols-4">
        {[
          ["Detected Cycles", cycles.length],
          ["Critical", cycles.filter((c: any) => c.risk === "Critical").length],
          ["High", cycles.filter((c: any) => c.risk === "High").length],
          ["Risk Score", `${analysis.risk_score ?? 0}%`],
        ].map((item) => (
          <motion.div
            key={item[0].toString()}
            whileHover={{ y: -5 }}
            className="rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-6"
          >
            <p className="text-gray-500">{item[0]}</p>
            <h2 className="mt-3 text-4xl font-bold">{item[1]}</h2>
          </motion.div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
        <div className="flex items-center rounded-2xl border border-white/10 bg-[#111] px-5 py-3">
          <Search size={18} className="text-gray-500" />
          <input
            placeholder="Search Cycle..."
            className="ml-3 bg-transparent outline-none text-white"
          />
        </div>

        <button className="flex items-center gap-3 rounded-2xl border border-[#D4AF37]/20 bg-[#111] px-5 py-3 text-gray-300 hover:bg-[#D4AF37]/5">
          <Filter size={18} />
          Filters
        </button>
      </div>

      {/* Cycles Container */}
      <div className="mt-8 space-y-5">
        {loading ? (
          <div className="rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-8 text-center text-gray-400">
            Loading Round Trip Analysis...
          </div>
        ) : cycles.length === 0 ? (
          <div className="rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-8 text-center text-gray-400">
            No circular transactions detected.
          </div>
        ) : (
          cycles.map((cycle: any, index: number) => (
            <motion.div
              key={cycle.id ?? index}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold">RT-{index + 1}</h3>
                  <div className="mt-4 flex items-center gap-3 text-gray-400">
                    <RefreshCw size={18} className="text-[#D4AF37]" />
                    {cycle.path ?? "Transaction cycle"}
                  </div>
                </div>

                <div className="text-right">
                  <h3 className="text-2xl font-bold">
                    ₹{Number(cycle.amount ?? 0).toLocaleString("en-IN")}
                  </h3>
                  <span
                    className={`font-semibold ${
                      cycle.risk === "Critical" || cycle.risk === "High"
                        ? "text-red-400"
                        : "text-yellow-400"
                    }`}
                  >
                    {cycle.risk ?? "Medium"}
                  </span>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Visualization Network Panel */}
      <div className="mt-8 rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-8">
        <div className="mb-6 flex items-center gap-3">
          <AlertTriangle className="text-[#D4AF37]" />
          <h2 className="text-2xl font-bold">Round Trip Network</h2>
        </div>

        <div className="flex h-[420px] items-center justify-center rounded-3xl border border-dashed border-[#D4AF37]/20 bg-[#080808]">
          <div className="text-center text-gray-400">
            {loading ? (
              "Calculating loop networks..."
            ) : (
              `Detected ${cycles.length} circular transaction loop(s).`
            )}
          </div>
        </div>
      </div>
    </section>
  );
}