import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Shield } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-[#06080e] text-slate-400 text-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Col 1: Identity & Role */}
          <div className="space-y-4">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white tracking-tight">
                Zeeshan Shabbir Hussain
              </h3>
              <p className="text-xs text-indigo-400 font-medium">
                Digital Creator • Entrepreneur • Founder of Ecomnox
              </p>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Official personal & business website representing digital ventures, store management, monetization, and technology solutions.
            </p>
            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <div>
                <span className="text-slate-300 font-medium">Ecomnox Digital Agency</span>
              </div>
              <div className="text-slate-400">
                Owned and operated by Zeeshan Shabbir Hussain
              </div>
            </div>
          </div>

          {/* Col 2: Direct Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
              Contact Details
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <a
                  href="mailto:mzeeshan958@gmail.com"
                  className="hover:text-indigo-400 transition-colors flex items-center gap-2"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>mzeeshan958@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+923012183172"
                  className="hover:text-indigo-400 transition-colors flex items-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>+92 301 2183172</span>
                </a>
              </li>
              <li className="flex items-start gap-2 pt-1 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span>Karachi, Pakistan</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <a
                  href="https://www.ecomnox.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  <span>Ecomnox</span>
                  <span className="text-[10px] text-indigo-400">↗</span>
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-850 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {currentYear} Zeeshan Shabbir Hussain. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
