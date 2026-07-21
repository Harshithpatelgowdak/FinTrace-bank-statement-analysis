"use client";

import { useEffect, useState } from "react";
import Link from "next/link"; // Replaced Lucide icon link with Next.js navigation Link component

import Hero from "@/components/hero/hero";
import Features from "@/components/home/Features";
import InvestigationWorkflow from "@/components/home/InvestigationWorkflow";
import DashboardPreview from "@/components/dashboard/DashboardPreview";
import LoadingScreen from "@/components/common/LoadingScreen";
import Reveal from "@/components/common/Reveal";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2400);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <main className="bg-[#050505] text-white overflow-x-hidden">
      <Hero />
      <Reveal>
        <Features />
      </Reveal>

      <Reveal>
        <InvestigationWorkflow />
      </Reveal>

      {/* Updated Call to Action Container with proper spacing, margins, and center alignment */}
      <div className="mt-40">
        <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-32 text-center">
          <div className="mx-auto flex flex-col items-center max-w-5xl">
            <p className="uppercase tracking-[0.5em] text-[#D4AF37]">
              READY TO START?
            </p>

            <h2 className="mt-6 max-w-5xl text-center text-6xl font-extrabold leading-tight text-white">
              Experience AI-powered Financial
              <br />
              Intelligence
            </h2>

            <p className="mt-8 max-w-3xl text-center text-xl leading-9 text-gray-400">
              Upload evidence, uncover hidden connections and
              accelerate investigations with enterprise-grade AI.
            </p>

            <Link
              href="/platform"
              className="mt-12 inline-flex items-center rounded-xl border border-[#D4AF37] bg-[#D4AF37]/10 px-8 py-4 text-lg font-semibold text-[#D4AF37] transition-all duration-300 hover:scale-105 hover:bg-[#D4AF37]/20"
            >
              Get Started →
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}