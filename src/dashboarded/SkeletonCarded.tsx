"use client";

export default function SkeletonCarded() {
  return (
    <div className="animate-pulse rounded-3xl border border-white/10 bg-[#0B0B0B] p-6">

      <div className="h-4 w-24 rounded bg-neutral-800" />

      <div className="mt-6 h-10 w-32 rounded bg-neutral-800" />

      <div className="mt-6 h-2 rounded bg-neutral-800" />

    </div>
  );
}