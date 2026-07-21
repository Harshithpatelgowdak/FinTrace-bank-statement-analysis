"use client";

import {
  Moon,
  Bell,
  Shield,
  Database,
} from "lucide-react";

export default function Settingsed() {
  return (
    <section className="mt-10">
      <div className="mb-6">
        <h2 className="text-3xl font-bold">
          Settings
        </h2>

        <p className="mt-2 text-gray-400">
          Investigation preferences.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">

        {[
          {
            title: "Dark Theme",
            icon: Moon,
          },
          {
            title: "Notifications",
            icon: Bell,
          },
          {
            title: "Security",
            icon: Shield,
          },
          {
            title: "Database",
            icon: Database,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center justify-between rounded-2xl border border-[#D4AF37]/15 bg-[#0B0B0B] p-6"
            >
              <div className="flex items-center gap-4">
                <Icon className="text-[#D4AF37]" />

                <span>{item.title}</span>
              </div>

              <button className="rounded-full bg-[#D4AF37] px-5 py-2 text-black">
                Enabled
              </button>
            </div>
          );
        })}

      </div>
    </section>
  );
}