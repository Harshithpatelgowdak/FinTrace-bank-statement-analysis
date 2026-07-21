"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getLatestAnalysis } from "@/services/latestAnalysis";
import {
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  AlertTriangle,
  Network,
  FileText,
} from "lucide-react";

type AnalysisData = {
  total_transactions?: number;
  risk_score?: number;

  relationship_graph?: {
    total_accounts?: number;
  };

  large_transactions?: any[];
  rapid_transactions?: any[];
  duplicate_transactions?: any[];
  structuring_transactions?: any[];
};

const defaultData: AnalysisData = {
  total_transactions: 0,
  risk_score: 0,

  relationship_graph: {
    total_accounts: 0,
  },

  large_transactions: [],
  rapid_transactions: [],
  duplicate_transactions: [],
  structuring_transactions: [],
};

export default function KPICardsed() {
  const [analysis, setAnalysis] = useState<AnalysisData>(defaultData);

  useEffect(() => {
    async function load() {
      try {
        const data = await getLatestAnalysis();
        console.log("LATEST DATA:", data);
        setAnalysis(data);
      } catch (err) {
        console.error("Failed to load dashboard metrics:", err);
      }
    }

    load();
  }, []);

  const cards = [
    {
      title: "Transactions",
      value: analysis.total_transactions ?? 0,
      change: "Live",
      positive: true,
      progress: 100,
      icon: Wallet,
    },
    {
      title: "Accounts",
      value: analysis.relationship_graph?.total_accounts ?? 0,
      change: "Live",
      positive: true,
      progress: 100,
      icon: Network,
    },
    {
      title: "Suspicious",
      value:
        (analysis.large_transactions?.length ?? 0) +
        (analysis.rapid_transactions?.length ?? 0) +
        (analysis.duplicate_transactions?.length ?? 0) +
        (analysis.structuring_transactions?.length ?? 0),
      change: "Detected",
      positive: false,
      progress: 100,
      icon: AlertTriangle,
    },
    {
      title: "Risk Score",
      value: `${analysis.risk_score ?? 0}%`,
      change: "AI",
      positive: (analysis.risk_score ?? 0) < 50, // Positive green trend if risk is low
      progress: analysis.risk_score ?? 0,
      icon: FileText,
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
            whileHover={{
              y: -8,
              scale: 1.02,
            }}
            className="
              group
              relative
              overflow-hidden
              rounded-2xl
              border
              border-[#D4AF37]/20
              bg-[#0A0A0A]/80
              p-6
              backdrop-blur-xl
            "
          >
            {/* Gold Glow Overlay */}
            <div
              className="
                absolute
                inset-0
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

            {/* Icon Context Box */}
            <motion.div
              whileHover={{
                rotate: 10,
                scale: 1.1,
              }}
              className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-xl
                border
                border-[#D4AF37]/20
                bg-[#D4AF37]/10
                mb-5
              "
            >
              <Icon className="h-6 w-6 text-[#D4AF37]" />
            </motion.div>

            <p className="text-sm text-zinc-400">
              {card.title}
            </p>

            <h2 className="mt-2 text-3xl font-bold text-white">
              {card.value}
            </h2>

            {/* Change Metrics Context */}
            <div className="mt-3 flex items-center gap-2">
              {card.positive ? (
                <ArrowUpRight className="h-4 w-4 text-green-400" />
              ) : (
                <ArrowDownRight className="h-4 w-4 text-red-400" />
              )}

              <span
                className={
                  card.positive
                    ? "text-sm text-green-400"
                    : "text-sm text-red-400"
                }
              >
                {card.change}
              </span>
            </div>

            {/* Progress Bar Container Layout */}
            <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: `${card.progress}%`,
                }}
                transition={{
                  duration: 1,
                  delay: 0.4,
                }}
                className="h-full rounded-full bg-[#D4AF37]"
              />
            </div>

            {/* Decorative Ambient Radial Blur Blur */}
            <div
              className="
                absolute
                -right-10
                -top-10
                h-32
                w-32
                rounded-full
                bg-[#D4AF37]/10
                blur-3xl
                opacity-0
                transition-opacity
                duration-700
                group-hover:opacity-100
              "
            />
          </motion.div>
        );
      })}
    </div>
  );
}