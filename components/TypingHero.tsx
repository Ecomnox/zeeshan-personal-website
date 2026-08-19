"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Mail, ExternalLink, Sparkles, ShieldCheck } from "lucide-react";

const titles = [
  "I am a Digital Creator",
  "I am an Etsy Expert",
  "I am a Facebook Monetization Expert",
  "I am a Digital Entrepreneur",
  "I am the Founder of Ecomnox",
];

export default function TypingHero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullTitle = titles[titleIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      if (displayedText.length < currentFullTitle.length) {
        timer = setTimeout(() => {
          setDisplayedText(currentFullTitle.slice(0, displayedText.length + 1));
        }, 55);
      } else {
        // Full title displayed, pause before erasing
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2000);
      }
    } else {
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(currentFullTitle.slice(0, displayedText.length - 1));
        }, 30);
      } else {
        // Finished deleting, move to next title
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, titleIndex]);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Subtle Identity Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs font-medium text-slate-300 mb-8 backdrop-blur-sm shadow-inner">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Official Professional Website</span>
        </div>

        {/* Prominent Name */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-6 uppercase">
          <span className="bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            Zeeshan Shabbir Hussain
          </span>
        </h1>

        {/* Dynamic Typing & Erasing Area */}
        <div className="min-h-[44px] sm:min-h-[56px] flex items-center justify-center mb-6">
          <p className="text-xl sm:text-3xl font-medium text-indigo-400">
            <span>{displayedText}</span>
            <span className="inline-block w-[3px] h-6 sm:h-8 ml-1 bg-indigo-400 align-middle animate-cursor-blink" />
          </p>
        </div>

        {/* Core Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-normal leading-relaxed mb-10">
          Helping creators, entrepreneurs and online businesses build, grow and manage their digital presence.
        </p>

        {/* Primary & Secondary Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          <Link
            href="#about"
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all duration-200 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-500/35 hover:-translate-y-0.5 active:translate-y-0"
          >
            About Me
          </Link>
          <Link
            href="#contact"
            className="px-6 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 hover:text-white font-medium text-sm border border-slate-700/80 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            Contact Me
          </Link>
        </div>

        {/* Subtle Visit Ecomnox Button */}
        <div>
          <a
            href="https://www.ecomnox.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-indigo-300 transition-colors py-1.5 px-3 rounded-lg hover:bg-slate-900/60 border border-transparent hover:border-slate-800"
          >
            <span>Visit Ecomnox</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
