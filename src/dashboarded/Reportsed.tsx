"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Download,
  FileSpreadsheet,
  FileJson,
} from "lucide-react";

const reports = [
  {
    title: "Investigation Report",
    description: "Complete fraud investigation summary.",
    icon: FileText,
  },
  {
    title: "Excel Export",
    description: "Export all transactions.",
    icon: FileSpreadsheet,
  },
  {
    title: "JSON Export",
    description: "Machine readable report.",
    icon: FileJson,
  },
];

export default function Reportsed() {
  return (
    <section className="mt-10">
      <div className="mb-6">
        <h2 className="text-3xl font-bold">
          Reports
        </h2>

        <p className="mt-2 text-gray-400">
          Download investigation results.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {reports.map((report, index) => {
          const Icon = report.icon;

          return (
            <motion.div
              key={report.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.12 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-6"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D4AF37]/10">
                <Icon
                  className="text-[#D4AF37]"
                  size={30}
                />
              </div>

              <h3 className="mt-6 text-xl font-bold">
                {report.title}
              </h3>

              <p className="mt-3 text-gray-400">
                {report.description}
              </p>

              <button
                className="
                  mt-8
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  bg-[#D4AF37]
                  px-5
                  py-3
                  font-semibold
                  text-black
                  transition
                  hover:scale-105
                "
              >
                <Download size={18} />

                Download
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}