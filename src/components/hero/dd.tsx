"use client";

import {
  Activity,
  Shield,
  BrainCircuit,
  Network,
} from "lucide-react";

import {
  motion,
  useScroll,
  useTransform,
  Variants,
} from "framer-motion";

const cards = [
  {
    icon: BrainCircuit,
    title: "AI Risk Score",
    value: "98.7%",
    color: "text-yellow-400",
    subtitle: "+2.3%",
  },
  {
    icon: Shield,
    title: "Fraud Alerts",
    value: "12",
    color: "text-red-400",
    subtitle: "High Priority",
  },
  {
    icon: Activity,
    title: "Transactions",
    value: "1.4M+",
    color: "text-green-400",
    subtitle: "+12.4%",
  },
  {
    icon: Network,
    title: "Connected Entities",
    value: "7,842",
    color: "text-cyan-400",
    subtitle: "+8.7%",
  },
];

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const item: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

export default function DashboardPreview() {
  const { scrollYProgress } = useScroll();

  const opacity = useTransform(
    scrollYProgress,
    [0.38, 0.50],
    [0, 1]
  );

  const y = useTransform(
    scrollYProgress,
    [0.38, 0.50],
    [80, 0]
  );

  const scale = useTransform(
    scrollYProgress,
    [0.38, 0.50],
    [0.96, 1]
  );

  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">

        {/* Title */}
        <div className="mb-16 text-center">

          <p className="mb-4 text-sm uppercase tracking-[0.6em] text-[#D4AF37]">
            AI Investigation Dashboard
          </p>

          <h2 className="text-5xl font-black md:text-6xl">
            Live Financial Intelligence
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-neutral-400">
            Monitor investigations, fraud alerts and transaction intelligence
            from one unified AI-powered dashboard.
          </p>

        </div>

        {/* Dashboard */}
        <motion.div
          style={{
            opacity,
            y,
            scale,
          }}
          className="overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-[#0A0A0A]/90 shadow-[0_40px_120px_rgba(212,175,55,0.15)]"
        >

          {/* Window Controls */}
          <div className="flex items-center gap-2 border-b border-white/5 px-6 py-4">

            <div className="h-3 w-3 rounded-full bg-red-500" />

            <div className="h-3 w-3 rounded-full bg-yellow-400" />

            <div className="h-3 w-3 rounded-full bg-green-500" />

          </div>

          <div className="grid lg:grid-cols-[250px_1fr]">
                        {/* Sidebar */}
            <aside className="border-r border-[#D4AF37]/10 bg-black/40 p-6">

              <h3 className="mb-10 text-2xl font-bold tracking-[0.3em] text-[#D4AF37]">
                FINTRACE
              </h3>

              <nav className="space-y-3">

                <div className="rounded-xl bg-[#D4AF37]/15 px-4 py-3 text-[#D4AF37]">
                  Overview
                </div>

                <div className="rounded-xl px-4 py-3 text-neutral-400 transition-colors hover:bg-white/5 hover:text-white">
                  Investigations
                </div>

                <div className="rounded-xl px-4 py-3 text-neutral-400 transition-colors hover:bg-white/5 hover:text-white">
                  Alerts
                </div>

                <div className="rounded-xl px-4 py-3 text-neutral-400 transition-colors hover:bg-white/5 hover:text-white">
                  Network
                </div>

                <div className="rounded-xl px-4 py-3 text-neutral-400 transition-colors hover:bg-white/5 hover:text-white">
                  Reports
                </div>

                <div className="rounded-xl px-4 py-3 text-neutral-400 transition-colors hover:bg-white/5 hover:text-white">
                  Entities
                </div>

                <div className="rounded-xl px-4 py-3 text-neutral-400 transition-colors hover:bg-white/5 hover:text-white">
                  Settings
                </div>

              </nav>

            </aside>

            {/* Main Content */}
            <main className="p-8">

              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

                <div>

                  <h3 className="text-3xl font-bold">
                    Welcome back, Investigator
                  </h3>

                  <p className="mt-2 text-neutral-400">
                    Here's what's happening today.
                  </p>

                </div>

                <div className="rounded-xl border border-[#D4AF37]/20 px-5 py-3 text-neutral-300">
                  May 24, 2025
                </div>

              </div>

              {/* KPI Cards */}
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4"
              >

                {cards.map((card) => {
                  const Icon = card.icon;

                  return (
                    <motion.div
                      key={card.title}
                      variants={item}
                      whileHover={{
                        y: -8,
                        scale: 1.03,
                      }}
                      transition={{
                        duration: 0.3,
                      }}
                      className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#111111] p-6"
                    >

                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#D4AF37]/10 via-transparent to-transparent opacity-0 transition-all duration-700 group-hover:opacity-100" />

                      <div className="relative z-10">

                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/20 bg-[#D4AF37]/10">

                          <Icon
                            className={`h-7 w-7 ${card.color}`}
                          />

                        </div>

                        <p className="text-sm text-neutral-500">
                          {card.title}
                        </p>

                        <h3 className="mt-3 text-5xl font-bold">
                          {card.value}
                        </h3>

                        <p className={`mt-2 ${card.color}`}>
                          {card.subtitle}
                        </p>

                      </div>

                    </motion.div>
                  );
                })}

              </motion.div>

              {/* Bottom Grid */}
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                              {/* Investigation Timeline */}
              <motion.div
                variants={item}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="rounded-2xl border border-white/5 bg-[#111111] p-6"
              >
                <h3 className="mb-6 text-xl font-semibold">
                  Investigation Timeline
                </h3>

                <div className="space-y-5">

                  <div className="flex items-center justify-between">
                    <span>Transaction Flagged</span>
                    <span className="text-neutral-500">09:21</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span>AI Risk Analysis</span>
                    <span className="text-neutral-500">09:22</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span>Network Correlation</span>
                    <span className="text-neutral-500">09:24</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span>Manual Review</span>
                    <span className="text-neutral-500">09:30</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span>Case Escalated</span>
                    <span className="text-neutral-500">09:37</span>
                  </div>

                </div>
              </motion.div>

              {/* Active Alerts */}
              <motion.div
                variants={item}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="rounded-2xl border border-white/5 bg-[#111111] p-6"
              >
                <h3 className="mb-6 text-xl font-semibold">
                  Active Alerts
                </h3>

                <div className="space-y-5">

                  {[
                    {
                      title: "Suspicious Transaction",
                      level: "High",
                    },
                    {
                      title: "AML Threshold Exceeded",
                      level: "Critical",
                    },
                    {
                      title: "Unusual Login Activity",
                      level: "Medium",
                    },
                    {
                      title: "Multiple Linked Accounts",
                      level: "High",
                    },
                  ].map((alert) => (
                    <div
                      key={alert.title}
                      className="flex items-center justify-between rounded-xl border border-red-500/10 bg-red-500/5 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">

                        <div className="h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse" />

                        <span className="text-red-300">
                          {alert.title}
                        </span>

                      </div>

                      <span className="rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-sm text-red-400">
                        {alert.level}
                      </span>

                    </div>
                  ))}

                </div>
              </motion.div>

            </div>
          </main>
        </div>
      </motion.div>
    </div>
  </section>
  );
}