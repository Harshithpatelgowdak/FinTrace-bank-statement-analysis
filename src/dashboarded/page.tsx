"use client";

import UploadCarded from "./UploadCarded";
import { motion } from "framer-motion";

export default function DashboardPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[180px]" />

      {/* Grid */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.05]
          [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)]
          [background-size:40px_40px]
        "
      />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6">
        <div className="mx-auto w-full max-w-7xl">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-14 text-center"
          >
            <p className="mb-4 text-sm uppercase tracking-[0.45em] text-[#D4AF37]">
              FINTRACE
            </p>

            <h1 className="text-5xl font-bold md:text-6xl">
              Financial Investigation Portal
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-400">
              Upload bank statements or transaction files to initiate
              AI-powered fraud investigation. Our system analyzes every
              transaction using FIFO, Money Flow, Relation Graph and
              Round Trip Detection.
            </p>
          </motion.div>

          {/* Upload Component */}
          <UploadCarded />
        </div>
      </div>
    </main>
  );
}