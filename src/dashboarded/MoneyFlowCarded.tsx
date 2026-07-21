"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getLatestAnalysis } from "@/services/latestAnalysis";
import {
  Wallet,
  ArrowRight,
  Download,
  Filter,
  Search,
  CircleDollarSign,
} from "lucide-react";

type AnalysisData = {
  money_flow?: {
    transactions?: any[];
    total_inflow?: number;
    total_outflow?: number;
  };
  relationship_graph?: {
    total_accounts?: number;
  };
  large_transactions?: any[];
};

export default function MoneyFlowCarded() {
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

  const flows = analysis.money_flow?.transactions ?? [];

  return (
    <section className="text-white">
      {/* Header Container Layout */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">Money Flow Analysis</h1>
          <p className="mt-2 text-gray-400">
            Track transaction movement across connected accounts.
          </p>
        </div>

        <button className="flex items-center gap-3 rounded-2xl bg-[#D4AF37] px-6 py-4 font-semibold text-black transition hover:scale-[1.02]">
          <Download size={18} />
          Export
        </button>
      </div>

      {/* Metric Statistics Grid Display */}
      <div className="grid gap-6 md:grid-cols-4">
        {[
          ["Transfers", flows.length],
          ["High Risk", analysis.large_transactions?.length ?? 0],
          ["Accounts", analysis.relationship_graph?.total_accounts ?? 0],
          [
            "Total Inflow",
            `₹${Number(analysis.money_flow?.total_inflow ?? 0).toLocaleString("en-IN")}`,
          ],
        ].map((item) => (
          <motion.div
            whileHover={{ y: -5 }}
            key={item[0].toString()}
            className="rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-6"
          >
            <p className="text-gray-500">{item[0]}</p>
            <h2 className="mt-3 text-4xl font-bold">{item[1]}</h2>
          </motion.div>
        ))}
      </div>

      {/* Context Action Bar Toolbar */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
        <div className="flex items-center rounded-2xl border border-white/10 bg-[#111] px-5 py-3">
          <Search size={18} className="text-gray-500" />
          <input
            placeholder="Search Account..."
            className="ml-3 bg-transparent outline-none text-white"
          />
        </div>

        <button className="flex items-center gap-3 rounded-2xl border border-[#D4AF37]/20 bg-[#111] px-5 py-3 text-gray-300 hover:bg-[#D4AF37]/5">
          <Filter size={18} />
          Filters
        </button>
      </div>

      {/* Dynamic Conditional Flow Cards Mapping Layout */}
      <div className="mt-8 grid gap-6">
        {loading ? (
          <div className="rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-8 text-center text-gray-400">
            Loading Money Flow...
          </div>
        ) : flows.length === 0 ? (
          <div className="rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-8 text-center text-gray-400">
            No money flow data available.
          </div>
        ) : (
          flows.map((flow: any, index: number) => (
            <motion.div
              key={flow.id ?? index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ scale: 1.01 }}
              className="rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-8">
                  <div>
                    <p className="text-sm text-gray-500">Source</p>
                    <h3 className="mt-2 font-bold">{flow.from_account}</h3>
                  </div>

                  <ArrowRight className="text-[#D4AF37]" />

                  <div>
                    <p className="text-sm text-gray-500">Destination</p>
                    <h3 className="mt-2 font-bold">{flow.to_account}</h3>
                  </div>
                </div>

                <div className="text-right">
                  <h3 className="text-2xl font-bold">
                    ₹{Number(flow.amount ?? 0).toLocaleString("en-IN")}
                  </h3>
                  <span
                    className={`text-sm ${
                      flow.risk && flow.risk !== "Normal"
                        ? "text-red-400"
                        : "text-gray-400"
                    }`}
                  >
                    {flow.risk ?? "Normal"}
                  </span>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Bottom Visualization Context Card Banner */}
      <div className="mt-8 rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-8">
        <div className="flex items-center gap-4">
          <CircleDollarSign className="text-[#D4AF37]" size={30} />
          <div>
            <h3 className="text-2xl font-bold">Money Flow Visualization</h3>
            <p className="mt-2 text-gray-400">
              Displaying {flows.length} money flow connections generated from
              the uploaded statement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}