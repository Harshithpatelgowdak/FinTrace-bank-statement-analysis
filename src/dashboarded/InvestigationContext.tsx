"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

export interface InvestigationData {
  fileName: string;
  uploadedAt: string;
  transactions: number;
  suspicious: number;
  linkedAccounts: number;
  riskScore: number;
}

interface InvestigationContextType {
  data: InvestigationData | null;
  setData: (data: InvestigationData) => void;
}

const InvestigationContext =
  createContext<InvestigationContextType | undefined>(
    undefined
  );

export function InvestigationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [data, setData] =
    useState<InvestigationData | null>(null);

  return (
    <InvestigationContext.Provider
      value={{
        data,
        setData,
      }}
    >
      {children}
    </InvestigationContext.Provider>
  );
}

export function useInvestigation() {
  const context =
    useContext(InvestigationContext);

  if (!context) {
    throw new Error(
      "useInvestigation must be used inside InvestigationProvider"
    );
  }

  return context;
}