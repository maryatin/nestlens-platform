import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", weight: ["400", "500", "600", "700", "800"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "600"] });

export const metadata: Metadata = {
  <meta name="google-site-verification" content="_oZ4cpK6tWU_OMRmyw5piS3yMuifGf4YGo4SfavdNEw" />,
  metadataBase: new URL("https://nestlens.co.id"),
  title: "PT NestLens Digital Inteligensi (nestlens.co.id) | Enterprise AI, Web Engineering & Cost-Saving Consultation",
  description:
    "PT NestLens Digital Inteligensi (nestlens.co.id) diagnoses operational, HSE, and energy bottlenecks, advises through strategic consultation, and realizes custom AI, Modern Web, and SaaS systems.",
  alternates: {
    canonical: "https://nestlens.co.id",
  },
  openGraph: {
    title: "PT NestLens Digital Inteligensi | Enterprise AI, Web & SaaS",
    description:
      "Problem -> Consultation -> Full Project Realization across Production, HSE Safety, Sustainability (ESG), and Enterprise IT.",
    url: "https://nestlens.co.id",
    siteName: "PT NestLens Digital Inteligensi",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${mono.variable} scroll-smooth`}>
      <body className="font-sans bg-grid-pattern antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
        {children}
      </body>
    </html>
  );
}


