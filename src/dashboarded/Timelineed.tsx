"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getLatestAnalysis } from "@/services/latestAnalysis";
import {
  Upload,
  Database,
  ArrowLeftRight,
  Wallet,
  Network,
  RefreshCw,
  FileCheck,
} from "lucide-react";

type AnalysisData = {
  total_transactions?: number;
  risk_level?: string;
  large_transactions?: any[];
  timeline?: {
    daily_activity?: Record<string, number>;
  };
  round_trip?: {
    round_trips?: any[];
  };
};

export default function Timelineed() {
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

  const timeline = [
    {
      title: "Statement Parsed",
      description: `${analysis.total_transactions ?? 0} transactions extracted.`,
      icon: Upload,
    },
    {
      title: "Fraud Detection",
      description: `${analysis.large_transactions?.length ?? 0} suspicious transactions detected.`,
      icon: Database,
    },
    {
      title: "FIFO Analysis",
      description: "Completed successfully.",
      icon: ArrowLeftRight,
    },
    {
      title: "Money Flow",
      description: "Fund movement generated.",
      icon: Wallet,
    },
    {
      title: "Relationship Graph",
      description: "Account network generated.",
      icon: Network,
    },
    {
      title: "Round Trip Detection",
      description: `${analysis.round_trip?.round_trips?.length ?? 0} circular transfers found.`,
      icon: RefreshCw,
    },
    {
      title: "Investigation Completed",
      description: `Risk Level: ${analysis.risk_level ?? "UNKNOWN"}`,
      icon: FileCheck,
    },
  ];

  return (
    <section className="mt-10 text-white">
      <div className="mb-6">
        <h2 className="text-3xl font-bold">
          Investigation Timeline
        </h2>
        <p className="mt-2 text-gray-400">
          Complete lifecycle of the investigation.
        </p>
      </div>

      <div className="rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-8">
        <div className="space-y-8">
          {loading ? (
            <div className="py-10 text-center text-gray-400">
              Loading Timeline...
            </div>
          ) : (
            timeline.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{
                    opacity: 0,
                    x: -40,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: index * 0.12,
                  }}
                  className="flex gap-6"
                >
                  <div className="flex flex-col items-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20">
                      <Icon
                        size={26}
                        className="text-[#D4AF37]"
                      />
                    </div>

                    {index !== timeline.length - 1 && (
                      <div className="mt-2 h-14 w-[2px] bg-[#D4AF37]/20" />
                    )}
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}