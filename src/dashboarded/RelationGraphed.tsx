"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getLatestAnalysis } from "@/services/latestAnalysis";
import {
  Network,
  Search,
  Download,
  Filter,
  Users,
  Building2,
  Landmark,
  ArrowRight,
} from "lucide-react";

type AnalysisData = {
  relationship_graph?: {
    total_accounts?: number;
    total_relationships?: number;
    graph?: {
      nodes?: any[];
      edges?: any[];
    };
  };
  large_transactions?: any[];
};

export default function RelationGraphed() {
  const [analysis, setAnalysis] = useState<AnalysisData>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await getLatestAnalysis();
        setAnalysis(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const entities = analysis.relationship_graph?.graph?.nodes ?? [];
  const edges = analysis.relationship_graph?.graph?.edges ?? [];

  return (
    <section className="text-white">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">Relation Graph</h1>
          <p className="mt-2 text-gray-400">
            Visualize entity relationships and transaction links.
          </p>
        </div>

        <button className="flex items-center gap-3 rounded-2xl bg-[#D4AF37] px-6 py-4 font-semibold text-black transition hover:scale-[1.02]">
          <Download size={18} />
          Export Graph
        </button>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-6 md:grid-cols-4">
        {[
          ["Entities", analysis.relationship_graph?.total_accounts ?? 0],
          ["Connections", analysis.relationship_graph?.total_relationships ?? 0],
          ["Clusters", Math.ceil((analysis.relationship_graph?.total_accounts ?? 0) / 5)],
          ["High Risk", analysis.large_transactions?.length ?? 0],
        ].map((item) => (
          <motion.div
            key={item[0].toString()}
            whileHover={{ y: -5 }}
            className="rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-6"
          >
            <p className="text-gray-500">{item[0]}</p>
            <h2 className="mt-3 text-4xl font-bold">{item[1]}</h2>
          </motion.div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
        <div className="flex items-center rounded-2xl border border-white/10 bg-[#111] px-5 py-3">
          <Search size={18} className="text-gray-500" />
          <input
            placeholder="Search Entity..."
            className="ml-3 bg-transparent outline-none text-white"
          />
        </div>

        <button className="flex items-center gap-3 rounded-2xl border border-[#D4AF37]/20 bg-[#111] px-5 py-3 text-gray-300 hover:bg-[#D4AF37]/5">
          <Filter size={18} />
          Filters
        </button>
      </div>

      {/* Graph Panel Box */}
      <div className="mt-8 rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-8">
        <div className="mb-8 flex items-center gap-4">
          <Network className="text-[#D4AF37]" size={32} />
          <div>
            <h3 className="text-2xl font-bold">Interactive Network</h3>
            <p className="text-gray-400">Network generated from backend analysis.</p>
          </div>
        </div>

        <div className="flex h-[500px] items-center justify-center rounded-3xl border border-dashed border-[#D4AF37]/20 bg-[#080808] p-6 text-center">
          {loading ? (
            <div className="text-gray-400">Loading Relationship Graph...</div>
          ) : (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold">{entities.length} Connected Entities</h3>
              <p className="text-gray-400">{edges.length} transaction relationships detected.</p>
              <div className="flex items-center justify-center gap-8 opacity-60">
                <div className="rounded-2xl bg-[#D4AF37]/10 p-5">
                  <Landmark size={32} className="text-[#D4AF37]" />
                </div>
                <ArrowRight className="text-[#D4AF37]" />
                <div className="rounded-2xl bg-blue-500/10 p-5">
                  <Building2 size={32} className="text-blue-400" />
                </div>
                <ArrowRight className="text-[#D4AF37]" />
                <div className="rounded-2xl bg-green-500/10 p-5">
                  <Users size={32} className="text-green-400" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Entity List */}
      <div className="mt-8 rounded-3xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-8">
        <h3 className="mb-6 text-2xl font-bold">Connected Entities</h3>

        <div className="space-y-5">
          {loading ? (
            <p className="text-gray-500 text-center py-4">Loading accounts...</p>
          ) : entities.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No connected entities discovered.</p>
          ) : (
            entities.map((entity: any, index: number) => (
              <motion.div
                key={entity.id ?? index}
                whileHover={{ x: 5 }}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#111] p-5"
              >
                <div>
                  <h4 className="font-semibold">{entity.account}</h4>
                  <p className="mt-1 text-sm text-gray-500">
                    {entity.transaction_count} Transactions
                  </p>
                </div>

                <span className="rounded-full bg-[#D4AF37]/10 px-4 py-2 text-[#D4AF37] text-sm font-medium">
                  {entity.connections} Connections
                </span>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}