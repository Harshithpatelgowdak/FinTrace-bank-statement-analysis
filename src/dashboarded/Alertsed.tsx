"use client";

import {
  AlertTriangle,
  ShieldAlert,
  CircleAlert,
} from "lucide-react";

const alerts = [
  {
    title: "Circular Money Flow Detected",
    severity: "High",
  },
  {
    title: "Multiple Linked Accounts Found",
    severity: "Medium",
  },
  {
    title: "Large Cash Movement Identified",
    severity: "High",
  },
];

export default function Alertsed() {
  return (
    <section className="mt-10">
      <div className="mb-6">
        <h2 className="text-3xl font-bold">
          Investigation Alerts
        </h2>

        <p className="mt-2 text-gray-400">
          AI generated fraud warnings.
        </p>
      </div>

      <div className="space-y-5">
        {alerts.map((alert, index) => (
          <div
            key={index}
            className="flex items-center justify-between rounded-2xl border border-red-500/20 bg-[#0B0B0B] p-5"
          >
            <div className="flex items-center gap-4">
              <ShieldAlert className="text-red-400" />

              <div>
                <h3 className="font-semibold">
                  {alert.title}
                </h3>

                <p className="text-sm text-gray-500">
                  Severity: {alert.severity}
                </p>
              </div>
            </div>

            <AlertTriangle className="text-[#D4AF37]" />
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center rounded-2xl border border-dashed border-[#D4AF37]/20 p-6">
        <CircleAlert className="mr-3 text-[#D4AF37]" />

        <span className="text-gray-400">
          Live alerts from the backend will appear here after an investigation starts.
        </span>
      </div>
    </section>
  );
}