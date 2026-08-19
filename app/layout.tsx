import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://zeeshanhussain.vercel.app"),
  title: {
    default: "Zeeshan Shabbir Hussain | Digital Creator & Entrepreneur",
    template: "%s | Zeeshan Shabbir Hussain",
  },
  description:
    "Official personal website of Zeeshan Shabbir Hussain, a digital creator and entrepreneur specializing in Etsy, social media monetization, digital marketing, websites, AI and automation.",
  keywords: [
    "Zeeshan Shabbir Hussain",
    "Zeeshan Hussain",
    "Ecomnox",
    "Ecomnox Digital Agency",
    "Digital Creator",
    "Digital Entrepreneur",
    "Etsy Expert",
    "Facebook Monetization Expert",
    "Website Development",
    "Karachi Pakistan",
  ],
  authors: [{ name: "Zeeshan Shabbir Hussain" }],
  creator: "Zeeshan Shabbir Hussain",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zeeshanhussain.vercel.app",
    title: "Zeeshan Shabbir Hussain | Digital Creator & Entrepreneur",
    description:
      "Official personal website of Zeeshan Shabbir Hussain, digital creator, entrepreneur, and founder of Ecomnox Digital Agency.",
    siteName: "Zeeshan Shabbir Hussain",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zeeshan Shabbir Hussain | Digital Creator & Entrepreneur",
    description:
      "Official personal website of Zeeshan Shabbir Hussain, digital creator, entrepreneur, and founder of Ecomnox Digital Agency.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://zeeshanhussain.vercel.app/#person",
      "name": "Zeeshan Shabbir Hussain",
      "jobTitle": "Digital Creator & Entrepreneur",
      "email": "mailto:mzeeshan958@gmail.com",
      "telephone": "+923012183172",
      "url": "https://zeeshanhussain.vercel.app",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Shop No. 20, First Floor, Defence Mall, Phase 1, Kashmir Colony",
        "addressLocality": "Karachi",
        "addressCountry": "PK"
      },
      "worksFor": {
        "@type": "Organization",
        "@id": "https://www.ecomnox.com/#organization",
        "name": "Ecomnox Digital Agency",
        "url": "https://www.ecomnox.com"
      }
    },
    {
      "@type": "Organization",
      "@id": "https://www.ecomnox.com/#organization",
      "name": "Ecomnox Digital Agency",
      "url": "https://www.ecomnox.com",
      "founder": {
        "@id": "https://zeeshanhussain.vercel.app/#person"
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Shop No. 20, First Floor, Defence Mall, Phase 1, Kashmir Colony",
        "addressLocality": "Karachi",
        "addressCountry": "PK"
      }
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#070a12] text-slate-100 antialiased flex flex-col justify-between">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
