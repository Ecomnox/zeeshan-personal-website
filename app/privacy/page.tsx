import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Mail, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Zeeshan Shabbir Hussain",
  description:
    "Privacy Policy for the official personal website of Zeeshan Shabbir Hussain.",
};

export default function PrivacyPolicyPage() {
  const lastUpdated = "August 2026";

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-10">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Privacy Policy
            </h1>
            <p className="text-xs text-slate-400">
              Last updated: {lastUpdated}
            </p>
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800/90 space-y-8 text-slate-300 text-sm sm:text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">1. Overview</h2>
            <p>
              This website (<code className="text-indigo-400 bg-slate-850 px-1.5 py-0.5 rounded text-xs">zeeshanhussain.vercel.app</code>) is the official personal and professional website owned and operated by <span className="text-white font-medium">Zeeshan Shabbir Hussain</span>.
            </p>
            <p>
              This Privacy Policy explains how information is collected, used, and protected when you visit this website or communicate through the provided contact channels.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">2. Information Collection & Use</h2>
            <p>
              This website is primarily an informational portfolio and professional profile. We do not require account registration or collect unnecessary personal data.
            </p>
            <p>
              If you choose to contact Zeeshan Shabbir Hussain directly via email (<a href="mailto:mzeeshan958@gmail.com" className="text-indigo-400 hover:underline">mzeeshan958@gmail.com</a>) or phone (<a href="tel:+923012183172" className="text-indigo-400 hover:underline">+92 301 2183172</a>), your contact information and message content will only be used to respond to your inquiry and conduct relevant professional business.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">3. Third-Party Links</h2>
            <p>
              This website contains links to external websites, including Ecomnox Digital Agency (<a href="https://www.ecomnox.com" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">ecomnox.com</a>). We are not responsible for the privacy practices or content of third-party websites not directly managed under our policies.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">4. Data Security</h2>
            <p>
              Standard security practices are employed to ensure that direct communications and basic website analytics (if enabled via standard hosting) are handled responsibly and securely. No personal data is sold, rented, or distributed to third parties.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">5. Website Owner & Contact Information</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact the website owner:
            </p>
            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5 text-xs sm:text-sm text-slate-300">
              <div><strong className="text-white">Owner:</strong> Zeeshan Shabbir Hussain</div>
              <div><strong className="text-white">Email:</strong> mzeeshan958@gmail.com</div>
              <div><strong className="text-white">Phone:</strong> +92 301 2183172</div>
              <div><strong className="text-white">Address:</strong> Shop No. 20, First Floor, Defence Mall, Phase 1, Kashmir Colony, Karachi, Pakistan</div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
