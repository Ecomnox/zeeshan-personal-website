"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Copy, Check, Send, PhoneCall } from "lucide-react";

export default function ContactSection() {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 relative">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-3 text-center sm:text-left">
          <div className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Direct Communication
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Get in Touch
          </h2>
          <p className="text-base text-slate-400 max-w-xl">
            Reach out directly for business inquiries, digital services, partnerships, or consultations.
          </p>
        </div>

        {/* Contact Information & Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email Card */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl bg-indigo-950/60 text-indigo-400 border border-indigo-800/40">
                  <Mail className="w-6 h-6" />
                </div>
                <button
                  onClick={() => handleCopy("mzeeshan958@gmail.com", "email")}
                  className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                  title="Copy email to clipboard"
                >
                  {copiedType === "email" ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div>
                <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Email Address
                </div>
                <a
                  href="mailto:mzeeshan958@gmail.com"
                  className="text-base sm:text-lg font-semibold text-white hover:text-indigo-400 transition-colors mt-1 block break-all"
                >
                  mzeeshan958@gmail.com
                </a>
              </div>
            </div>
            <a
              href="mailto:mzeeshan958@gmail.com"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all duration-200 shadow-md shadow-indigo-600/20 hover:-translate-y-0.5"
            >
              <Send className="w-4 h-4" />
              <span>Email Me</span>
            </a>
          </div>

          {/* Phone Card */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl bg-indigo-950/60 text-indigo-400 border border-indigo-800/40">
                  <Phone className="w-6 h-6" />
                </div>
                <button
                  onClick={() => handleCopy("+923012183172", "phone")}
                  className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                  title="Copy phone to clipboard"
                >
                  {copiedType === "phone" ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div>
                <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Phone Number
                </div>
                <a
                  href="tel:+923012183172"
                  className="text-base sm:text-lg font-semibold text-white hover:text-indigo-400 transition-colors mt-1 block"
                >
                  +92 301 2183172
                </a>
              </div>
            </div>
            <a
              href="tel:+923012183172"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-sm border border-slate-700 transition-all duration-200 hover:-translate-y-0.5"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call Me</span>
            </a>
          </div>

          {/* Physical Address Card */}
          <div className="md:col-span-2 p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start gap-4">
            <div className="p-3 rounded-xl bg-indigo-950/60 text-indigo-400 border border-indigo-800/40 shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                Physical Office / Business Address
              </div>
              <div className="text-base font-semibold text-white">
                Zeeshan Shabbir Hussain
              </div>
              <p className="text-sm text-slate-300 leading-relaxed pt-1">
                Shop No. 20, First Floor, Defence Mall, Phase 1, Kashmir Colony, Karachi, Pakistan
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
