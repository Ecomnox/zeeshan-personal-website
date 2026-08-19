import React from "react";
import { ShieldCheck, Building2, UserCheck } from "lucide-react";

export default function OwnershipCard() {
  return (
    <div className="relative rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-900/50 border border-slate-800 p-6 sm:p-8 shadow-xl">
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-indigo-950/60 border border-indigo-800/40 text-indigo-400 shrink-0">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-white tracking-tight">
            Official Ownership
          </h3>
          <div className="space-y-2 text-sm text-slate-300 leading-relaxed">
            <p>
              This website is the official personal and professional online presence of{" "}
              <span className="font-semibold text-white">Zeeshan Shabbir Hussain</span>.
            </p>
            <p>
              This website and <span className="font-semibold text-white">Ecomnox Digital Agency</span> are officially owned and operated by{" "}
              <span className="font-semibold text-white">Zeeshan Shabbir Hussain</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
