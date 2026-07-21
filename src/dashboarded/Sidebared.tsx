"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Upload,
  ArrowLeftRight,
  Wallet,
  Network,
  RefreshCw,
  Clock3,
  FileText,
  Settings,
  ShieldCheck,
  LogOut,
  ChevronRight,
} from "lucide-react";

const menu = [
  {
    title: "Overview",
    href: "/dashboard/overview",
    icon: LayoutDashboard,
  },
  {
    title: "Upload",
    href: "/dashboard",
    icon: Upload,
  },
  {
    title: "FIFO Analysis",
    href: "/dashboard/fifo",
    icon: ArrowLeftRight,
  },
  {
    title: "Money Flow",
    href: "/dashboard/money-flow",
    icon: Wallet,
  },
  {
    title: "Relation Graph",
    href: "/dashboard/relation-graph",
    icon: Network,
  },
  {
    title: "Round Trip",
    href: "/dashboard/round-trip",
    icon: RefreshCw,
  },
  {
    title: "Timeline",
    href: "/dashboard/timeline",
    icon: Clock3,
  },
  {
    title: "Reports",
    href: "/dashboard/reports",
    icon: FileText,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export default function Sidebared() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    // Clear storage to reset active session analytics cache
    if (typeof window !== "undefined") {
      sessionStorage.clear();
      localStorage.clear();
    }
    // Redirect cleanly back to the upload page root route
    router.push("/dashboard");
  };

  return (
    <aside className="hidden lg:flex w-[300px] flex-col border-r border-[#D4AF37]/10 bg-[#070707]">
      {/* Logo */}
      <div className="border-b border-[#D4AF37]/10 p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4AF37]/10">
            <ShieldCheck size={30} className="text-[#D4AF37]" />
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-wide text-[#D4AF37]">
              FINTRACE
            </h1>
            <p className="text-sm text-gray-500">Fraud Investigation</p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-5 py-8">
        <p className="mb-5 px-3 text-xs uppercase tracking-[0.35em] text-gray-500">
          Investigation
        </p>

        <div className="space-y-2">
          {menu.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link key={item.title} href={item.href}>
                <motion.div
                  whileHover={{ x: 6 }}
                  className={`group relative flex items-center justify-between rounded-2xl px-4 py-4 transition-all duration-300 ${
                    active
                      ? "bg-[#D4AF37]/15 border border-[#D4AF37]/20"
                      : "hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`rounded-xl p-3 ${
                        active ? "bg-[#D4AF37]/20" : "bg-white/5"
                      }`}
                    >
                      <Icon
                        size={20}
                        className={
                          active
                            ? "text-[#D4AF37]"
                            : "text-gray-400 group-hover:text-white"
                        }
                      />
                    </div>

                    <span
                      className={`font-medium ${
                        active ? "text-white" : "text-gray-400"
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>

                  <ChevronRight
                    size={18}
                    className={`transition ${
                      active
                        ? "text-[#D4AF37]"
                        : "text-transparent group-hover:text-gray-500"
                    }`}
                  />
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Action Footer */}
      <div className="border-t border-[#D4AF37]/10 p-6">
        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-3 rounded-2xl border border-red-500/20 bg-red-500/10 py-4 text-red-400 transition hover:bg-red-500/20 active:scale-[0.98]"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}