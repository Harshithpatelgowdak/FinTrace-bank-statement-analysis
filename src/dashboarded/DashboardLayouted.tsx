"use client";

import { ReactNode } from "react";
import Sidebared from "./Sidebared";
import Topbared from "./Topbared";

export default function DashboardLayouted({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#050505] text-white">
      <Sidebared />

      <div className="flex flex-1 flex-col">
        <Topbared />

        {/* Added pb-40 to prevent bottom content from hiding behind fixed elements */}
        <main className="flex-1 overflow-y-auto p-8 pb-40">
          {children}
        </main>
      </div>
    </div>
  );
}