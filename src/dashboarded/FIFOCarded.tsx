"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getLatestAnalysis } from "@/services/latestAnalysis";
import {
  ArrowLeftRight,
  Download,
  Filter,
  Search,
} from "lucide-react";

type AnalysisData = {
  fifo?: {
    trail?: any[];
    summary?: {
      transactions_traced?: number;
      amount_traced?: number;
      amount_untraced?: number;
    };
  };
};

export default function FIFOCarded() {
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
        console.error("Failed to load latest FIFO analysis data:", e);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const rows = analysis.fifo?.trail ?? [];

  const traced = analysis.fifo?.summary?.amount_traced ?? 0;
  const untraced = analysis.fifo?.summary?.amount_untraced ?? 0;
  
  const accuracy =
    traced + untraced > 0
      ? Math.round((traced / (traced + untraced)) * 100)
      : 0;

  return (
    <section className="text-white">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">FIFO Analysis</h1>
          <p className="mt-2 text-gray-400">
            Match incoming and outgoing transactions using FIFO.
          </p>
        </div>

        <button className="flex items-center gap-3 rounded-2xl bg-[#D4AF37] px-6 py-4 font-semibold text-black transition hover:scale-[1.02]">
          <Download size={18} />
          Export
        </button>
      </div>

      {/* Statistics Grid */}
      <div className="grid gap-6 md:grid-cols-4">
        {[
          [
            "Transactions",
            analysis.fifo?.summary?.transactions_traced ?? 0,
          ],
          [
            "Amount Traced",
            `₹${Number(traced).toLocaleString("en-IN")}`,
          ],
          [
            "Untraced",
            `₹${Number(untraced).toLocaleString("en-IN")}`,
          ],
          [
            "Accuracy",
            `${accuracy}%`,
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

      {/* Toolbar Options */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
        <div className="flex items-center rounded-2xl border border-white/10 bg-[#111] px-5 py-3">
          <Search size={18} className="text-gray-500" />
          <input
            placeholder="Search Transaction..."
            className="ml-3 bg-transparent outline-none text-white"
          />
        </div>

        <button className="flex items-center gap-3 rounded-2xl border border-[#D4AF37]/20 bg-[#111] px-5 py-3 text-gray-300 hover:bg-[#D4AF37]/5">
          <Filter size={18} />
          Filters
        </button>
      </div>

      {/* Table Layout Wrapper */}
      <div className="mt-8 overflow-hidden rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B]">
        <table className="w-full border-collapse">
          <thead className="border-b border-white/10 text-gray-400">
            <tr>
              <th className="p-5 text-left">#</th>
              <th className="text-left">Transaction Description</th>
              <th className="text-left">Amount</th>
              <th className="text-left">Sources Count</th>
              <th className="text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-400">
                  Loading FIFO Analysis...
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-400">
                  No FIFO transactions available.
                </td>
              </tr>
            ) : (
              rows.map((row: any, index: number) => (
                <tr
                  key={row.id ?? index}
                  className="border-b border-white/5 hover:bg-white/5"
                >
                  <td className="p-5">{index + 1}</td>
                  <td>{row.transaction_description}</td>
                  <td>₹{Number(row.transaction_amount ?? 0).toLocaleString("en-IN")}</td>
                  <td>{row.fund_sources?.length ?? 0}</td>
                  <td>
                    <span
                      className={`rounded-full px-3 py-1 text-sm ${
                        row.unmatched_amount === 0
                          ? "bg-green-500/20 text-green-400"
                          : "bg-yellow-500/20 text-yellow-400"
                      }`}
                    >
                      {row.unmatched_amount === 0 ? "Matched" : "Partial"}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Bottom Context Metric Summary Section */}
      <div className="mt-8 rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-8">
        <div className="flex items-center gap-4">
          <ArrowLeftRight className="text-[#D4AF37]" size={32} />
          <div>
            <h3 className="text-2xl font-bold">FIFO Queue Summary</h3>
            <p className="mt-2 text-gray-400">
              FIFO successfully traced{" "}
              {analysis.fifo?.summary?.transactions_traced ?? 0} transactions
              with ₹{Number(traced).toLocaleString("en-IN")} matched funds.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}