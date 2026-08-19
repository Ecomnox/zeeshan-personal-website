import React from "react";
import { Globe, ExternalLink, Globe2 } from "lucide-react";

export default function OnlinePresenceSection() {
  const platforms = [
    {
      title: "Personal Website",
      url: "https://zeeshanhussain.vercel.app",
      displayUrl: "zeeshanhussain.vercel.app",
      description: "Official personal portfolio and professional presence.",
      isExternal: true,
    },
    {
      title: "Ecomnox Digital Agency",
      url: "https://www.ecomnox.com",
      displayUrl: "ecomnox.com",
      description: "Official digital agency services and client solutions portal.",
      isExternal: true,
    },
  ];

  return (
    <section id="presence" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 bg-slate-950/40">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="space-y-3">
          <div className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Digital Footprint
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Online Presence
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {platforms.map((item) => (
            <a
              key={item.title}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-2xl bg-slate-900/70 hover:bg-slate-900 border border-slate-800/90 hover:border-indigo-500/50 transition-all duration-200 hover:-translate-y-1 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-indigo-950/50 text-indigo-400 border border-indigo-800/30">
                    <Globe className="w-5 h-5" />
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-white group-hover:text-indigo-300 transition-colors mb-1">
                  {item.title}
                </h3>
                <p className="text-xs font-mono text-indigo-400 mb-3">
                  {item.displayUrl}
                </p>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center text-xs font-medium text-slate-300 group-hover:text-white transition-colors">
                <span>Visit website</span>
                <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
