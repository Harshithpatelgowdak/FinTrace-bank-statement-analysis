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
  ShieldAlert,
  AlertTriangle,
  CircleAlert,
  CheckCircle2,
} from "lucide-react";

type AnalysisData = {
  risk_level?: string;
  large_transactions?: any[];
  rapid_transactions?: any[];
  duplicate_transactions?: any[];
  structuring_transactions?: any[];
  round_trip?: {
    round_trips?: any[];
  };
  timeline?: any;
};

export default function InvestigationCentered() {
  const [analysis, setAnalysis] = useState<AnalysisData>({});

  useEffect(() => {
    async function load() {
      try {
        const data = await getLatestAnalysis();
        if (data) {
          setAnalysis(data);
        }
      } catch (error) {
        console.error("Error loading investigation center details:", error);
      }
    }
    load();
  }, []);

  // Dynamically computed data mapping inside the component context
  const timelineData = [
    {
      title: "Statement Parsed",
      desc: "Transactions extracted successfully.",
      icon: Upload,
      color: "text-green-400",
    },
    {
      title: "Fraud Detection",
      desc: `${analysis.large_transactions?.length ?? 0} suspicious transactions detected.`,
      icon: Database,
      color: "text-[#D4AF37]",
    },
    {
      title: "FIFO Analysis",
      desc: "Completed",
      icon: ArrowLeftRight,
      color: "text-green-400",
    },
    {
      title: "Money Flow",
      desc: "Completed",
      icon: Wallet,
      color: "text-green-400",
    },
    {
      title: "Relationship Graph",
      desc: "Generated",
      icon: Network,
      color: "text-green-400",
    },
    {
      title: "Round Trip",
      desc: `${analysis.round_trip?.round_trips?.length ?? 0} loops detected.`,
      icon: RefreshCw,
      color: "text-green-400",
    },
    {
      title: "Final Report",
      desc: `${analysis.risk_level ?? "UNKNOWN"} Risk Investigation`,
      icon: FileCheck,
      color: "text-[#D4AF37]",
    },
  ];

  const alertsData = [
    {
      title: `${analysis.large_transactions?.length ?? 0} Large Transactions`,
      severity: "High",
      color: "bg-red-500/10 border-red-500/20",
      icon: ShieldAlert,
    },
    {
      title: `${analysis.structuring_transactions?.length ?? 0} Structuring Cases`,
      severity: "Medium",
      color: "bg-yellow-500/10 border-yellow-500/20",
      icon: AlertTriangle,
    },
    {
      title: `${analysis.rapid_transactions?.length ?? 0} Rapid Transfers`,
      severity: "Critical",
      color: "bg-red-500/10 border-red-500/20",
      icon: CircleAlert,
    },
    {
      title: `${analysis.round_trip?.round_trips?.length ?? 0} Round Trips`,
      severity: "Info",
      color: "bg-green-500/10 border-green-500/20",
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="mt-12 text-white">
      <div className="mb-8">
        <h2 className="text-3xl font-bold">Investigation Center</h2>
        <p className="mt-2 text-gray-400">
          Live monitoring of the investigation process.
        </p>
      </div>

      <div className="grid gap-8 xl:grid-cols-5">
        {/* Timeline Layout Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-7 xl:col-span-3"
        >
          <h3 className="mb-8 text-2xl font-semibold">
            Investigation Timeline
          </h3>

          <div className="space-y-8">
            {timelineData.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/5">
                      <Icon size={24} className={item.color} />
                    </div>
                    {index !== timelineData.length - 1 && (
                      <div className="mt-2 h-12 w-[2px] bg-[#D4AF37]/20" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Live Risk Alerts Layout Column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-7 xl:col-span-2"
        >
          <h3 className="mb-8 text-2xl font-semibold">Live Alerts</h3>

          <div className="space-y-5">
            {alertsData.map((alert) => {
              const Icon = alert.icon;
              return (
                <div
                  key={alert.title}
                  className={`rounded-2xl border p-5 transition-colors ${alert.color}`}
                >
                  <div className="flex items-start gap-4">
                    <Icon className="mt-1 text-[#D4AF37]" size={22} />
                    <div>
                      <h4 className="font-semibold">{alert.title}</h4>
                      <p className="mt-1 text-sm text-gray-400">
                        Severity: {alert.severity}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}