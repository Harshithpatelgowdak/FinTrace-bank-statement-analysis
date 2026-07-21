"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
  FileSpreadsheet,
  CalendarDays,
  Database,
  ShieldCheck,
  Download,
  FileJson,
  CircleCheckBig,
} from "lucide-react";

type AnalysisData = {
  ai_summary?: string;
  risk_level?: string;
  risk_score?: number;
  suspicious_transactions?: number;
  statement_start?: string;
  statement_end?: string;
  total_transactions?: number;
};

export default function InvestigationSummaryed() {
  const [analysis, setAnalysis] = useState<AnalysisData>({});
  const reportRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  async function load() {
    try {
      const res = await fetch("http://127.0.0.1:8001/pipeline/latest");
      const data = await res.json();
      setAnalysis(data);
    } catch (err) {
      console.error(err);
    }
  }

  load();
}, []);

  // 1. Fallback UI state variables derived from backend analysis payload
  const hasTransactions = (analysis.total_transactions ?? 0) > 0;

  const investigationStatus = hasTransactions
    ? (analysis.risk_level || "LOW")
    : "PARSING FAILED";

  const timeline = hasTransactions
    ? `${analysis.statement_start || "Unknown"} → ${
        analysis.statement_end || "Unknown"
      }`
    : "Unable to detect statement period";

  const aiSummary =
    hasTransactions && analysis.ai_summary
      ? analysis.ai_summary
      : "No transactions were extracted from the uploaded statement. Please verify that the PDF parser supports this bank statement format.";

  const riskScore = hasTransactions
    ? analysis.risk_score ?? 0
    : 0;

  const handleExportPDF = async () => {
    if (!reportRef.current) return;

    try {
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#0B0B0B",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }

      pdf.save("FINTRACE_Investigation_Report.pdf");
    } catch (error) {
      console.error("Error generating investigation report PDF:", error);
    }
  };

  return (
    <section className="mt-12 text-white">
      <div className="mb-8">
        <h2 className="text-3xl font-bold">Investigation Summary</h2>
        <p className="mt-2 text-gray-400">
          Complete information about the uploaded investigation.
        </p>
      </div>

      {/* Target Content Node Captured for the PDF Export */}
      <motion.div
        ref={reportRef}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-8"
      >
        {/* Card Metadata Top Section Layout */}
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <FileSpreadsheet className="text-[#D4AF37]" />
              <div>
                <p className="text-sm text-gray-500">Uploaded File</p>
                <h3 className="font-semibold">Bank Statement</h3>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <CalendarDays className="text-[#D4AF37]" />
              <div>
                <p className="text-sm text-gray-500">Statement Coverage Timeline</p>
                <h3 className="font-semibold">{timeline}</h3>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Database className="text-[#D4AF37]" />
              <div>
                <p className="text-sm text-gray-500">Transactions Checked</p>
                <h3 className="font-semibold">
                  {hasTransactions
                    ? `${analysis.total_transactions} Records (${analysis.suspicious_transactions ?? 0} Suspicious)`
                    : "No transactions extracted"}
                </h3>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <ShieldCheck className={hasTransactions ? "text-green-400" : "text-red-400"} />
              <div>
                <p className="text-sm text-gray-500">Investigation Status</p>
                <h3 className={`font-semibold ${hasTransactions ? "text-green-400" : "text-red-400"}`}>
                  {investigationStatus}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <CircleCheckBig className="text-[#D4AF37]" />
              <div>
                <p className="text-sm text-gray-500">Modules Assessment</p>
                <h3 className="font-semibold">
                  Risk Score: {riskScore}%
                </h3>
              </div>
            </div>
          </div>
        </div>

        {/* AI Analysis Narrative Block */}
        <div className="my-8 rounded-2xl bg-[#111] p-6">
          <h3 className="mb-3 text-lg font-semibold text-[#D4AF37]">
            AI Investigation Summary
          </h3>
          <p className="whitespace-pre-wrap text-gray-300">
            {aiSummary}
          </p>
        </div>
      </motion.div>

      <div className="my-8 border-t border-white/10" />

      {/* Operational Actions Layout Grid outside ref boundary */}
      <div className="grid gap-5 md:grid-cols-3">
        <button
          onClick={handleExportPDF}
          className="flex items-center justify-center gap-3 rounded-2xl bg-[#D4AF37] py-4 font-semibold text-black transition hover:scale-[1.02] active:scale-[0.98]"
        >
          <Download size={18} />
          Export PDF
        </button>

        <button className="flex items-center justify-center gap-3 rounded-2xl border border-[#D4AF37]/20 bg-[#111] py-4 text-gray-300 hover:bg-[#D4AF37]/10 transition">
          <FileSpreadsheet size={18} />
          Export Excel
        </button>

        <button className="flex items-center justify-center gap-3 rounded-2xl border border-[#D4AF37]/20 bg-[#111] py-4 text-gray-300 hover:bg-[#D4AF37]/10 transition">
          <FileJson size={18} />
          Export JSON
        </button>
      </div>
    </section>
  );
}