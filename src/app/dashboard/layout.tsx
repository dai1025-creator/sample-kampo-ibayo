"use client";

import type { ReactNode } from "react";
import Sidebar from "@/components/ui/admin/Sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#111827] text-white">
      <div className="mx-auto max-w-[1400px] px-4 py-6">
        <div className="rounded-2xl bg-[#0f172a] ring-1 ring-white/5 overflow-hidden">
          <div className="flex">
            {/* Sidebar */}
            <Sidebar />

            {/* Main */}
            <div className="flex-1">
              {/* Topbar */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="text-lg font-semibold tracking-wide">
                  <span className="text-red-400">Kampo</span> Ibayo
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-sm text-gray-300">Admin</div>
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-red-400 to-pink-500" />
                </div>
              </div>

              {/* Page body */}
              <div className="p-6">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
