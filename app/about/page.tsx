import type { Metadata } from "next";
import Link from "next/link";
import { User, Mail, Phone, MapPin, Building2, ExternalLink, ArrowRight, ShieldCheck } from "lucide-react";
import OwnershipCard from "@/components/OwnershipCard";

export const metadata: Metadata = {
  title: "About Zeeshan | Digital Creator & Entrepreneur",
  description:
    "Learn more about Zeeshan Shabbir Hussain, digital creator, entrepreneur, and owner of Ecomnox Digital Agency.",
};

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Page Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-medium text-indigo-400">
            Professional Profile
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            About Zeeshan
          </h1>
          <p className="text-lg text-slate-400">
            Digital creator and entrepreneur specializing in Etsy, social media monetization, digital marketing, website development, AI solutions, and online business management.
          </p>
        </div>

        {/* Narrative Content */}
        <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800/90 space-y-6 text-slate-300 text-base sm:text-lg leading-relaxed">
          <p>
            Zeeshan Shabbir Hussain is a digital creator and entrepreneur specializing in Etsy, social media monetization, digital marketing, website development, AI-powered solutions and online business services.
          </p>
          <p>
            Through his personal work and Ecomnox Digital Agency, Zeeshan works on digital products, online business solutions, social media growth and technology-driven services.
          </p>
        </div>

        {/* Official Identity & Contact Information */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Personal & Official Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-slate-800 text-indigo-400 shrink-0">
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

            <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-slate-800 text-indigo-400 shrink-0">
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

            <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-slate-800 text-indigo-400 shrink-0">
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

            <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-slate-800 text-indigo-400 shrink-0">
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

            <div className="sm:col-span-2 p-5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-slate-800 text-indigo-400 shrink-0">
                <Building2 className="w-5 h-5" />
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
        </div>

        {/* Official Ownership Card */}
        <OwnershipCard />

        {/* Company Association */}
        <div className="p-8 rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-900/50 border border-slate-800 space-y-6">
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
              Agency Association
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Ecomnox Digital Agency
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Ecomnox Digital Agency is a digital services business owned and operated by Zeeshan Shabbir Hussain, providing comprehensive solutions across digital marketing, Etsy store management, Facebook monetization, web development, and AI automation.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href="https://www.ecomnox.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-colors"
            >
              <span>Visit Ecomnox</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-sm border border-slate-700 transition-colors"
            >
              <span>Contact Zeeshan</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
