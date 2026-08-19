import React from "react";
import { ShoppingBag, Share2, TrendingUp, Code2, Cpu } from "lucide-react";

const expertiseList = [
  {
    title: "Etsy",
    description: "Etsy store management, SEO, digital products and listing optimization.",
    icon: ShoppingBag,
    accent: "text-amber-400 bg-amber-950/40 border-amber-800/40",
  },
  {
    title: "Social Media Monetization",
    description: "Facebook monetization, content strategy and audience growth.",
    icon: Share2,
    accent: "text-blue-400 bg-blue-950/40 border-blue-800/40",
  },
  {
    title: "Digital Marketing",
    description: "Digital marketing, SEO and online growth solutions.",
    icon: TrendingUp,
    accent: "text-emerald-400 bg-emerald-950/40 border-emerald-800/40",
  },
  {
    title: "Website Development",
    description: "Personal, business and e-commerce websites.",
    icon: Code2,
    accent: "text-indigo-400 bg-indigo-950/40 border-indigo-800/40",
  },
  {
    title: "AI & Automation",
    description: "AI-powered tools, workflows and business automation.",
    icon: Cpu,
    accent: "text-cyan-400 bg-cyan-950/40 border-cyan-800/40",
  },
];

export default function ExpertiseSection() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 bg-slate-950/40">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="space-y-3">
          <div className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Areas of Focus
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            What I Do
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {expertiseList.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`group p-6 rounded-2xl bg-slate-900/70 hover:bg-slate-900 border border-slate-800/90 hover:border-slate-700 transition-all duration-200 hover:-translate-y-1 shadow-sm ${
                  idx === 4 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-5 ${item.accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-white tracking-tight mb-2 group-hover:text-indigo-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
