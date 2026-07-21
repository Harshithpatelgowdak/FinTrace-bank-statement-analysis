"use client";

import DashboardLayouted from "@/dashboarded/DashboardLayouted";
import FIFOCarded from "@/dashboarded/FIFOCarded";

export default function FIFOPage() {
  return (
    <DashboardLayouted>
      <FIFOCarded />
    </DashboardLayouted>
  );
}