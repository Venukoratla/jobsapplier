"use client";

import { Briefcase } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full py-8 text-center">
      <div className="flex items-center justify-center gap-3 mb-2">
        <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
          <Briefcase className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-white tracking-tight">
          Job Portal Launcher
        </h1>
      </div>
      <p className="text-white/70 text-lg">
        Your daily career portal shortcuts — one click away
      </p>
    </header>
  );
}
