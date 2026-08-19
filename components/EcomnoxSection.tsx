import React from "react";
import { ExternalLink, Building2, UserCheck, Globe, CheckCircle2 } from "lucide-react";

export default function EcomnoxSection() {
  return (
    <section id="ecomnox" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 relative">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="space-y-3">
          <div className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Agency & Ventures
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Ecomnox Digital Agency
          </h2>
        </div>

        <div className="rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-900/40 border border-slate-800 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {/* Subtle Decorative element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-6 relative z-10">
            {/* Description */}
            <div className="space-y-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              <p>
                Ecomnox Digital Agency is a digital services business owned and operated by{" "}
                <span className="font-semibold text-white">Zeeshan Shabbir Hussain</span>.
              </p>
              <p>
                Through Ecomnox, digital services are provided across social media monetization, Etsy services, website development, digital marketing, SEO, AI and automation, and other digital business solutions.
              </p>
            </div>

            {/* Ownership & Official Details Box */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800/80">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-950/60 border border-slate-850">
                <div className="p-2.5 rounded-lg bg-indigo-950/50 text-indigo-400 shrink-0">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Owner & Operator
                  </div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    Zeeshan Shabbir Hussain
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-950/60 border border-slate-850">
                <div className="p-2.5 rounded-lg bg-indigo-950/50 text-indigo-400 shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Official Website
                  </div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    ecomnox.com
                  </div>
                </div>
              </div>
            </div>

            {/* Direct CTA */}
            <div className="pt-2">
              <a
                href="https://www.ecomnox.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all duration-200 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-500/35 hover:-translate-y-0.5"
              >
                <span>Visit Ecomnox</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
