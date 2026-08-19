import React from "react";
import { User, Mail, Phone, MapPin, Building, Globe } from "lucide-react";
import OwnershipCard from "./OwnershipCard";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 relative">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-3">
          <div className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Profile & Overview
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            About Zeeshan
          </h2>
        </div>

        {/* Narrative Paragraphs */}
        <div className="space-y-5 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
          <p>
            Zeeshan Shabbir Hussain is a digital creator and entrepreneur specializing in Etsy, social media monetization, digital marketing, website development, AI-powered solutions and online business services.
          </p>
          <p>
            Through his personal work and Ecomnox Digital Agency, Zeeshan works on digital products, online business solutions, social media growth and technology-driven services.
          </p>
        </div>

        {/* Structured Personal Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800/90 flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-slate-800/80 text-indigo-400 shrink-0">
              <User className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                Full Name
              </div>
              <div className="text-sm font-semibold text-white mt-0.5">
                Zeeshan Shabbir Hussain
              </div>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800/90 flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-slate-800/80 text-indigo-400 shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                Email
              </div>
              <a
                href="mailto:mzeeshan958@gmail.com"
                className="text-sm font-semibold text-white hover:text-indigo-400 transition-colors mt-0.5 block break-all"
              >
                mzeeshan958@gmail.com
              </a>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800/90 flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-slate-800/80 text-indigo-400 shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                Phone
              </div>
              <a
                href="tel:+923012183172"
                className="text-sm font-semibold text-white hover:text-indigo-400 transition-colors mt-0.5 block"
              >
                +92 301 2183172
              </a>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800/90 flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-slate-800/80 text-indigo-400 shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                Location
              </div>
              <div className="text-sm font-semibold text-white mt-0.5">
                Karachi, Pakistan
              </div>
            </div>
          </div>

          <div className="sm:col-span-2 p-5 rounded-xl bg-slate-900/60 border border-slate-800/90 flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-slate-800/80 text-indigo-400 shrink-0">
              <Building className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                Official Business Address
              </div>
              <div className="text-sm font-medium text-slate-200 mt-0.5 leading-relaxed">
                Shop No. 20, First Floor, Defence Mall, Phase 1, Kashmir Colony, Karachi, Pakistan
              </div>
            </div>
          </div>
        </div>

        {/* Official Ownership Statement */}
        <OwnershipCard />
      </div>
    </section>
  );
}
