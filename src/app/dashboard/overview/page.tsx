"use client";

import DashboardLayouted from "@/dashboarded/DashboardLayouted";
import KPICardsed from "@/dashboarded/KPICardsed";
import InvestigationCardsed from "@/dashboarded/InvestigationCardsed";
import Chartsed from "@/dashboarded/Chartsed";
import InvestigationCentered from "@/dashboarded/InvestigationCentered";
import InvestigationSummaryed from "@/dashboarded/InvestigationSummaryed";

export default function OverviewPage() {
  return (
    <DashboardLayouted>
      <KPICardsed />

      <div className="mt-8">
        <InvestigationCardsed />
      </div>

      <div className="mt-8">
        <Chartsed />
      </div>

      <div className="mt-8">
        <InvestigationCentered />
      </div>

      <div className="mt-8">
        <InvestigationSummaryed />
      </div>
    </DashboardLayouted>
  );
}