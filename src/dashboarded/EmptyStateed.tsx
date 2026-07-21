"use client";

import { UploadCloud } from "lucide-react";

export default function EmptyStateed() {
  return (
    <div className="flex h-[450px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#D4AF37]/20 bg-[#0B0B0B]">

      <UploadCloud
        size={70}
        className="text-[#D4AF37]"
      />

      <h2 className="mt-6 text-3xl font-bold">
        No Investigation Running
      </h2>

      <p className="mt-4 max-w-md text-center text-gray-500">
        Upload a transaction file to start the investigation.
      </p>

      <button className="mt-8 rounded-2xl bg-[#D4AF37] px-8 py-4 font-semibold text-black">
        Upload File
      </button>

    </div>
  );
}