"use client";

import { motion } from "framer-motion";
import {
  UploadCloud,
  BrainCircuit,
  ShieldAlert,
  Network,
  FileCheck2,
} from "lucide-react";

const steps = [
  {
    icon: UploadCloud,
    title: "Upload Evidence",
    desc: "Upload PDFs, CSVs, images and transaction records.",
  },
  {
    icon: BrainCircuit,
    title: "AI Analysis",
    desc: "Machine learning extracts entities and suspicious behaviour.",
  },
  {
    icon: ShieldAlert,
    title: "Fraud Detection",
    desc: "Risk scoring and anomaly detection identify fraud instantly.",
  },
  {
    icon: Network,
    title: "Network Mapping",
    desc: "Visualize hidden relationships between people and transactions.",
  },
  {
    icon: FileCheck2,
    title: "Generate Report",
    desc: "Produce investigation-ready reports with one click.",
  },
];

export default function InvestigationWorkflow() {
  return (
    <section
  className="
    relative
    min-h-screen
    flex
    items-center
    justify-center
    py-16
  "
>
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,.08),transparent_70%)]" />

<div className="mx-auto mb-20 max-w-5xl text-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="text-center"
        >
          <p className="mb-6 text-sm uppercase tracking-[0.6em] text-[#D4AF37]">
            Investigation Workflow
          </p>

          <h2
  className="
    mx-auto
    max-w-4xl
    text-center
    text-5xl
    font-black
    leading-[1.05]
    md:text-7xl
  "
>
            From Evidence to Intelligence
          </h2>

          <p
  className="
    mx-auto
    mt-8
    max-w-3xl
    text-center
    text-xl
    leading-9
    text-neutral-400
  "
>
            FinTrace transforms raw financial evidence into actionable
            intelligence using AI, graph analytics and automated reporting.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="
          relative
          rounded-2xl
          border
          border-[#D4AF37]/20
          bg-[#0A0A0A]/80
          pt-16
          pb-8
          px-6
        ">

          {/* Line */}
          <div className="absolute left-0 right-0 top-14 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />

          <div className="grid gap-8 md:grid-cols-5">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  whileHover={{ y: -10, scale: 1.04 }}
                  className="group relative"
                >

                  {/* Circle */}
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-black shadow-[0_0_25px_rgba(212,175,55,.25)]">
                    <Icon
                      size={24}
                      className="text-[#D4AF37] transition-transform duration-300 group-hover:rotate-12"
                    />
                  </div>

                  {/* Card */}
                  <div
                    className="
    mt-6
    rounded-2xl
    border
    border-[#D4AF37]/20
    bg-[#0A0A0A]/80
    p-6
    text-center
    transition-all
    duration-300
    group-hover:border-[#D4AF37]/50
    group-hover:shadow-[0_0_30px_rgba(212,175,55,0.15)]
  "
                  >
                    <h3 className="text-2xl font-bold">{step.title}</h3>

                    <p className="mt-4 leading-7 text-neutral-400">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}