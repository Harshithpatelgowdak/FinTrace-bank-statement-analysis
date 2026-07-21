"use client";

import { motion } from "framer-motion";
import {
  Bell,
  Search,
  ShieldCheck,
  Clock3,
  Activity,
  UserCircle2,
} from "lucide-react";

export default function Topbared() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF37]/10 bg-[#070707]/90 backdrop-blur-xl">

      <div className="flex h-24 items-center justify-between px-8">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-1"
        >
          <h1 className="text-3xl font-bold">
            Investigation Dashboard
          </h1>

          <div className="flex items-center gap-6 text-sm text-gray-400">

            <div className="flex items-center gap-2">
              <ShieldCheck
                size={16}
                className="text-green-400"
              />
              Secure Session
            </div>

            <div className="flex items-center gap-2">
              <Clock3
                size={16}
                className="text-[#D4AF37]"
              />
              Live Monitoring
            </div>

          </div>
        </motion.div>

        {/* Search */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="
          hidden
          xl:flex
          w-[420px]
          items-center
          rounded-2xl
          border
          border-white/10
          bg-[#111]
          px-5
          py-3
          "
        >

          <Search
            size={18}
            className="text-gray-500"
          />

          <input
            placeholder="Search account, transaction, entity..."
            className="ml-3 w-full bg-transparent outline-none placeholder:text-gray-500"
          />

        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-5"
        >

          {/* Processing */}

          <div className="hidden rounded-2xl border border-green-500/20 bg-green-500/10 px-4 py-3 lg:flex">

            <Activity
              className="mr-3 animate-pulse text-green-400"
              size={18}
            />

            <div>

              <p className="text-sm font-medium">
                Processing Engine
              </p>

              <p className="text-xs text-green-400">
                Operational
              </p>

            </div>

          </div>

          {/* Notification */}

          <button
            className="
            relative
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-2xl
            border
            border-white/10
            bg-[#111]
            "
          >

            <Bell size={20} />

            <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-red-500" />

          </button>

          {/* User */}

          <div
            className="
            flex
            items-center
            gap-4
            rounded-2xl
            border
            border-[#D4AF37]/15
            bg-[#111]
            px-4
            py-3
            "
          >

            <UserCircle2
              size={42}
              className="text-[#D4AF37]"
            />

            <div>

              <p className="font-semibold">
                Investigator
              </p>

              <p className="text-xs text-gray-500">
                Active Session
              </p>

            </div>

          </div>

        </motion.div>

      </div>
    </header>
  );
}