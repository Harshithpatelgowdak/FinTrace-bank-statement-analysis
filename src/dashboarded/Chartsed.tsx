"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getLatestAnalysis } from "@/services/latestAnalysis";

type AnalysisData = {
 timeline?: {
  daily_activity?: Record<
    string,
    {
      transactions: number;
      credit: number;
      debit: number;
    }
  >;
};
  large_transactions?: any[];
  rapid_transactions?: any[];
  duplicate_transactions?: any[];
  structuring_transactions?: any[];
};

const COLORS = [
  "#D4AF37",
  "#F5D76E",
  "#555555",
];

export default function Chartsed() {
  const [analysis, setAnalysis] = useState<AnalysisData>({});

  useEffect(() => {
    async function load() {
      try {
        const data = await getLatestAnalysis();
        if (data) {
          setAnalysis(data);
        }
      } catch (error) {
        console.error("Error fetching latest analysis:", error);
      }
    }

    load();
  }, []);

const transactionData = Object.entries(
  analysis.timeline?.daily_activity ?? {}
).map(([day, value]: any) => ({
  day,
  value: value.transactions ?? 0,
  credit: value.credit ?? 0,
  debit: value.debit ?? 0,
}));

  const riskData = [
    {
      name: "Large",
      value: analysis.large_transactions?.length ?? 0,
    },
    {
      name: "Rapid",
      value: analysis.rapid_transactions?.length ?? 0,
    },
    {
      name: "Duplicate",
      value: analysis.duplicate_transactions?.length ?? 0,
    },
  ];

  const suspiciousData = [
    {
      month: "Structuring",
      value: analysis.structuring_transactions?.length ?? 0,
    },
    {
      month: "Large",
      value: analysis.large_transactions?.length ?? 0,
    },
    {
      month: "Rapid",
      value: analysis.rapid_transactions?.length ?? 0,
    },
    {
      month: "Duplicate",
      value: analysis.duplicate_transactions?.length ?? 0,
    },
  ];

  return (
    <section className="mt-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white">
          Investigation Analytics
        </h2>
        <p className="mt-2 text-gray-400">
          Insights generated from uploaded transaction data.
        </p>
      </div>

      <div className="grid gap-7 xl:grid-cols-3">
        {/* Area Chart */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-6 xl:col-span-2"
        >
          <h3 className="mb-6 text-xl font-semibold text-white">
            Transaction Volume
          </h3>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={transactionData}>
                <defs>
                  <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D4AF37" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#D4AF37" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#222" strokeDasharray="3 3" />
                <XAxis dataKey="day" stroke="#666" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#111", borderColor: "#333" }}
                  itemStyle={{ color: "#fff" }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#D4AF37"
                  fill="url(#gold)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-6"
        >
          <h3 className="mb-6 text-xl font-semibold text-white">
            Risk Distribution
          </h3>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={4}
                >
                  {riskData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: "#111", borderColor: "#333" }}
                  itemStyle={{ color: "#fff" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar Chart */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mt-8 rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-6"
      >
        <h3 className="mb-6 text-xl font-semibold text-white">
          Suspicious Activity Trend
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={suspiciousData}>
              <CartesianGrid stroke="#222" strokeDasharray="3 3" />
              <XAxis dataKey="month" stroke="#666" />
              <Tooltip 
                contentStyle={{ backgroundColor: "#111", borderColor: "#333" }}
                itemStyle={{ color: "#fff" }}
              />
              <Bar
                dataKey="value"
                fill="#D4AF37"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </section>
  );
}