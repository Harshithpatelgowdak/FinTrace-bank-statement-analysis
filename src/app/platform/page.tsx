"use client";

import UploadCarded from "@/dashboarded/UploadCarded";

export default function PlatformPage() {
  return (
    <main className="min-h-screen bg-[#050505] flex items-center justify-center p-10">
      <div className="w-full max-w-5xl">
        <UploadCarded />
      </div>
    </main>
  );
}