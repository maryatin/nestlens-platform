 "use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Globe,
  Layers,
  ArrowRight,
  Zap,
  BarChart3,
  CheckCircle2,
  Building2,
  Factory,
  Cpu,
  Languages,
  Code2,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";
import { GenerativeUiCanvas } from "@/components/GenerativeUiCanvas";

export default function NestLensClassicHome() {
  const [lang, setLang] = useState<"en" | "id">("en");
  const [activeTab, setActiveTab] = useState<"web" | "ai">("web");
  const [submitted, setSubmitted] = useState(false);

  const isId = lang === "id";

  async function handleConsultationSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get("name"),
      company: formData.get("company"),
      email: formData.get("email"),
      sector: formData.get("sector"),
      problem: formData.get("problem"),
    };

    try {
      await fetch("/api/py/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      // Graceful fallback
    }
    setSubmitted(true);
    e.currentTarget.reset();
  }

  return (
    <div className="min-h-screen bg-white text-[#071824] font-sans">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <a href="#" className="flex items-center py-0.5" aria-label="NESTLENS Digital Inteligensi">
            <svg
              viewBox="0 0 320 120"
              className="h-12 w-auto text-[#071824]"
              fill="none"
              xmlns="http://w3.org"
            >
              <path
                d="M148 34 V14 H284 Q306 14 306 36 V92 Q306 108 290 108 H18 V62"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="square"
              />
              <path
                d="M156 22 H282 Q297 22 297 37 V88 Q297 100 285 100 H34"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="square"
              />
              <text
                x="14"
                y="62"
                fill="currentColor"
                fontFamily="sans-serif"
                fontSize="36"
                fontWeight="500"
                letterSpacing="3"
              >
                NESTLENS
              </text>
              <text
                x="52"
                y="87"
                fill="currentColor"
                fontFamily="sans-serif"
                fontSize="14"
                fontWeight="600"
                letterSpacing="2.2"
              >
                DIGITAL INTELIGENSI
              </text>
            </svg>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-700 lg:flex">
            <a href="#" className="border-b-2 border-[#071824] pb-1 font-semibold text-[#071824]">
              {isId ? "Beranda" : "Home"}
            </a>

            <div className="group relative py-2">
              <a href="#services" className="inline-flex items-center gap-1 hover:text-[#071824] transition">
                {isId ? "Solusi" : "Solutions"} <span className="text-[10px]">▾</span>
              </a>
              <div className="invisible absolute left-0 top-full w-64 border border-slate-200 bg-white p-2 shadow-xl opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                <a href="#services" className="block px-3.5 py-2.5 text-xs font-semibold text-[#071824] hover:bg-slate-50">
                  {isId ? "Pengembangan Web Full-Stack" : "Full-Stack Web Development"}
                </a>
                <a href="#services" className="block px-3.5 py-2.5 text-xs font-semibold text-[#071824] hover:bg-slate-50">
                  {isId ? "Solusi AI & Agen Cerdas" : "Applied AI & Intelligent Agents"}
                </a>
                <a href="#services" className="block px-3.5 py-2.5 text-xs font-semibold text-[#071824] hover:bg-slate-50">
                  {isId ? "General IT & Infrastruktur Cloud" : "General IT & Cloud Systems"}
                </a>
              </div>
            </div>

            <div className="group relative py-2">
              <a href="#generative-ai" className="inline-flex items-center gap-1 hover:text-[#071824] transition">
                {isId ? "Produk & AI" : "Products"} <span className="text-[10px]">▾</span>
              </a>
              <div className="invisible absolute left-0 top-full w-64 border border-slate-200 bg-white p-2 shadow-xl opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                <a href="#generative-ai" className="block px-3.5 py-2.5 text-xs font-semibold text-[#071824] hover:bg-slate-50">
                  {isId ? "Simulasi ROI & Arsitektur AI" : "Generative AI ROI Simulator"}
                </a>
                <a href="#services" className="block px-3.5 py-2.5 text-xs font-semibold text-[#071824] hover:bg-slate-50">
                  {isId ? "Platform SaaS Kustom" : "Custom Enterprise SaaS"}
                </a>
              </div>
            </div>

            <div className="group relative py-2">
              <a href="#solutions" className="inline-flex items-center gap-1 hover:text-[#071824] transition">
                {isId ? "Industri" : "Industries"} <span className="text-[10px]">▾</span>
              </a>
              <div className="invisible absolute left-0 top-full w-64 border border-slate-200 bg-white p-2 shadow-xl opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                <a href="#solutions" className="block px-3.5 py-2.5 text-xs font-semibold text-[#071824] hover:bg-slate-50">
                  {isId ? "Manufaktur, HSE & ESG" : "Manufacturing, HSE & ESG"}
                </a>
                <a href="#solutions" className="block px-3.5 py-2.5 text-xs font-semibold text-[#071824] hover:bg-slate-50">
                  {isId ? "Korporasi & B2B Umum" : "General Enterprise & B2B"}
                </a>
              </div>
            </div>

            <a href="#workflow" className="hover:text-[#071824] transition">
              {isId ? "Metodologi" : "Methodology"}
            </a>

            <a href="#about" className="hover:text-[#071824] transition">
              {isId ? "Tentang Kami" : "About"}
            </a>

            <a href="#consult" className="hover:text-[#071824] transition">
              {isId ? "Kontak" : "Contact"}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLang(isId ? "en" : "id")}
              aria-label="Switch Language"
              className="inline-flex items-center gap-1.5 border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              <Languages className="h-3.5 w-3.5 text-[#071824]" />
              <span className={!isId ? "font-bold text-[#071824]" : "text-slate-400"}>EN</span>
              <span className="text-slate-300">/</span>
              <span className={isId ? "font-bold text-[#071824]" : "text-slate-400"}>ID</span>
            </button>

            <a
              href="#consult"
              className="bg-[#071824] px-5 py-2.5 text-xs font-semibold tracking-wide text-white hover:bg-[#0e293d] transition"
            >
              {isId ? "Jadwalkan Sesi" : "Book a Session"}
            </a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#071824] text-white pt-20 pb-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at 78% 45%, #1e4968 0%, transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <div className="text-[11px] font-semibold tracking-[0.22em] text-slate-300 uppercase">
              {isId
                ? "NESTLENS - PENGEMBANGAN WEB, AI & SOLUSI IT PERUSAHAAN"
                : "NESTLENS - WEB ENGINEERING, APPLIED AI & ENTERPRISE IT"}
            </div>

            <h1 className="mt-5 font-serif text-4xl font-normal tracking-tight text-white sm:text-6xl sm:leading-[1.12]">
              {isId ? (
                <>
                  Solusi Web &amp; AI untuk{" "}
                  <span className="italic">dunia nyata.</span>
                </>
              ) : (
                <>
                  Web &amp; AI engineering for the{" "}
                  <span className="italic">real world.</span>
                </>
              )}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {isId
                ? "PT NestLens Digital Inteligensi merancang dan membangun platform web modern, sistem kecerdasan buatan (AI), produk SaaS, serta solusi efisiensi operasional dari strategi hingga realisasi penuh."
                : "PT NestLens Digital Inteligensi architects and delivers modern web platforms, applied AI systems, custom SaaS products, and enterprise IT solutions that move organizations from strategy to measurable business impact."}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#consult"
                className="inline-flex items-center gap-2.5 bg-white px-6 py-3.5 text-xs font-bold tracking-wide text-[#071824] hover:bg-slate-100 transition"
              >
                {isId ? "Jadwalkan Sesi Strategi" : "Book a Strategy Session"}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2.5 border border-slate-500/70 bg-transparent px-6 py-3.5 text-xs font-semibold tracking-wide text-white hover:border-white hover:bg-white/5 transition"
              >
                {isId ? "Jelajahi Kapabilitas Kami" : "Explore Our Capabilities"}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
      <section id="services" className="border-b border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <div className="text-[11px] font-bold tracking-[0.2em] text-slate-500 uppercase">
              {isId ? "KAPABILITAS UTAMA" : "CORE CAPABILITIES"}
            </div>
            <h2 className="mt-3 font-serif text-3xl font-normal text-[#071824] sm:text-4xl">
              {isId
                ? "Pengembangan Web Modern, Sistem AI & Solusi IT"
                : "Web Development, Applied AI & Enterprise Solutions"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {isId
                ? "Fokus utama kami adalah rekayasa web modern dan pengembangan kecerdasan buatan yang terintegrasi dengan operasional bisnis Anda."
                : "Our primary focus is modern full-stack web engineering and applied artificial intelligence built for production reliability."}
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Code2,
                tag: "PRIMARY FOCUS",
                title: isId ? "Pengembangan Web Full-Stack" : "Full-Stack Web Development",
                desc: isId
                  ? "Website korporat berkecepatan tinggi, portal klien B2B, aplikasi web Next.js/React modern, dan integrasi API cloud."
                  : "High-speed corporate websites, B2B client portals, modern Next.js/React web applications, and cloud API integrations.",
              },
              {
                icon: Cpu,
                tag: "PRIMARY FOCUS",
                title: isId ? "Pengembangan AI & Agen Cerdas" : "Applied AI & Intelligent Agents",
                desc: isId
                  ? "Asisten AI berbasis dokumen internal (RAG), antarmuka Generative UI, otomasi alur kerja, dan computer vision."
                  : "Private RAG document assistants, Generative UI interfaces, autonomous workflow automation, and computer vision.",
              },
              {
                icon: Layers,
                tag: "PRODUCT ENGINEERING",
                title: isId ? "Pengembangan Produk SaaS" : "Custom SaaS Engineering",
                desc: isId
                  ? "Arsitektur aplikasi cloud multi-tenant dari konsep MVP hingga platform komersial siap skala besar."
                  : "Multi-tenant cloud software architecture engineered from initial MVP to scalable commercial platforms.",
              },
              {
                icon: Globe,
                tag: "ENTERPRISE IT",
                title: isId ? "General IT & Infrastruktur Cloud" : "General IT & Cloud Systems",
                desc: isId
                  ? "Modernisasi sistem legacy/ERP, integrasi database, tata kelola IT, dan keandalan infrastruktur digital."
                  : "Legacy ERP modernization, database integration, IT governance, and resilient cloud infrastructure.",
              },
              {
                icon: BarChart3,
                tag: "DATA & ANALYTICS",
                title: isId ? "Data Engineering & Dashboard BI" : "Data Pipelines & BI Analytics",
                desc: isId
                  ? "Otomasi pelaporan eksekutif real-time dan analitik operasional berbasis Python dan SQL."
                  : "Real-time executive reporting dashboards and automated operational analytics powered by Python and SQL.",
              },
              {
                icon: ShieldCheck,
                tag: "ADVISORY",
                title: isId ? "Konsultasi Efisiensi Biaya & ROI" : "IT & Cost-Saving Consultation",
                desc: isId
                  ? "Audit proses bisnis, studi kelayakan AI/Web, dan roadmap penghematan biaya operasional yang terukur."
                  : "Operational diagnostics, AI/Web feasibility studies, and measurable cost-saving realization roadmaps.",
              },
            ].map((srv) => (
              <div
                key={srv.title}
                className="flex flex-col justify-between border border-slate-200 bg-white p-7 hover:border-[#071824] transition"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <srv.icon className="h-6 w-6 text-[#071824]" />
                    <span className="text-[10px] font-bold tracking-[0.16em] text-slate-400 uppercase">
                      {srv.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#071824]">{srv.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{srv.desc}</p>
                </div>
                <a
                  href="#consult"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#071824] hover:underline"
                >
                  {isId ? "Diskusikan Layanan Ini" : "Discuss This Capability"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="generative-ai" className="bg-[#071824] py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 max-w-2xl">
            <div className="text-[11px] font-bold tracking-[0.2em] text-slate-400 uppercase">
              {isId ? "SIMULASI ARSITEKTUR AI" : "INTERACTIVE AI ENGINE"}
            </div>
            <h2 className="mt-3 font-serif text-3xl font-normal text-white sm:text-4xl">
              {isId
                ? "Uji Proyeksi Penghematan & Blueprint Proyek Anda"
                : "Generate an Instant Web, AI & ROI Blueprint"}
            </h2>
            <p className="mt-3 text-sm text-slate-300">
              {isId
                ? "Masukkan kebutuhan pengembangan web, AI, atau tantangan operasional perusahaan Anda untuk melihat estimasi tahapan dan dampaknya."
                : "Enter any web engineering, AI automation, or operational challenge below to generate a structured realization blueprint."}
            </p>
          </div>
          <GenerativeUiCanvas lang={lang} />
        </div>
      </section>

      <section id="workflow" className="border-b border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <div className="text-[11px] font-bold tracking-[0.2em] text-slate-500 uppercase">
              {isId ? "METODOLOGI KAMI" : "DELIVERY METHODOLOGY"}
            </div>
            <h2 className="mt-3 font-serif text-3xl font-normal text-[#071824] sm:text-4xl">
              {isId
                ? "Dari Strategi Hingga Produksi Nyata"
                : "From Strategy to Production Realization"}
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: isId ? "Diagnosa & Analisis Kebutuhan" : "Discovery & System Audit",
                desc: isId
                  ? "Evaluasi kebutuhan web, AI, alur data, dan potensi efisiensi operasional perusahaan Anda secara menyeluruh."
                  : "Comprehensive assessment of your web architecture, AI readiness, data pipelines, and operational bottlenecks.",
              },
              {
                step: "02",
                title: isId ? "Arsitektur Solusi & Roadmap ROI" : "Solution Architecture & ROI Blueprint",
                desc: isId
                  ? "Perancangan spesifikasi teknis, UI/UX modern, dan target penghematan biaya maupun waktu yang terukur."
                  : "Detailed technical specification, modern UI/UX blueprint, and measurable cost and time-saving milestones.",
              },
              {
                step: "03",
                title: isId ? "Pengembangan & Peluncuran Penuh" : "Full-Stack Build & Deployment",
                desc: isId
                  ? "Rekayasa aplikasi web, model AI, dan integrasi cloud hingga siap digunakan tim Anda dalam skala produksi."
                  : "End-to-end engineering of web platforms, AI models, and cloud integrations through live production handover.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="border border-slate-200 bg-white p-8"
              >
                <span className="inline-block border border-[#071824] px-3 py-1 font-mono text-xs font-bold text-[#071824]">
                  PHASE {item.step}
                </span>
                <h3 className="mt-5 text-lg font-bold text-[#071824]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="solutions" className="border-b border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 max-w-2xl">
            <div className="text-[11px] font-bold tracking-[0.2em] text-slate-500 uppercase">
              {isId ? "SEKTOR YANG KAMI LAYANI" : "INDUSTRIES WE SERVE"}
            </div>
            <h2 className="mt-3 font-serif text-3xl font-normal text-[#071824] sm:text-4xl">
              {isId
                ? "Dirancang untuk Korporasi & Industri"
                : "Engineered for Enterprises & Industrial Plants"}
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="border border-slate-200 bg-white p-8">
              <div className="flex items-center gap-3 text-[#071824]">
                <Building2 className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-[0.16em]">
                  {isId ? "Korporasi & Bisnis Digital" : "General Enterprises & Digital Business"}
                </span>
              </div>
              <h3 className="mt-4 text-2xl font-bold text-[#071824]">
                {isId ? "Platform Web Modern, AI & SaaS Kustom" : "Modern Web Platforms, AI Assistants & Custom SaaS"}
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#071824]" />
                  <span>{isId ? "Pengembangan aplikasi web perusahaan & portal pelanggan B2B" : "Custom corporate web applications & B2B client portals"}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#071824]" />
                  <span>{isId ? "Asisten AI privat berbasis SOP dan dokumen internal (RAG)" : "Private enterprise AI assistants grounded in company SOPs (RAG)"}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#071824]" />
                  <span>{isId ? "Pengembangan produk SaaS B2B siap komersialisasi" : "End-to-end commercial B2B SaaS product engineering"}</span>
                </li>
              </ul>
            </div>

            <div className="border border-slate-200 bg-white p-8">
              <div className="flex items-center gap-3 text-[#071824]">
                <Factory className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-[0.16em]">
                  {isId ? "Manufaktur & Operasional Pabrik" : "Manufacturing & Industrial Operations"}
                </span>
              </div>
              <h3 className="mt-4 text-2xl font-bold text-[#071824]">
                {isId ? "Optimalisasi Produksi, HSE & Keberlanjutan" : "Production Efficiency, HSE & ESG Automation"}
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#071824]" />
                  <span>{isId ? "Analitik prediktif downtime mesin & efisiensi OEE" : "Predictive maintenance analytics & real-time OEE dashboards"}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#071824]" />
                  <span>{isId ? "Sistem deteksi kepatuhan APD & keselamatan HSE berbasis AI" : "Computer vision HSE PPE compliance & safety monitoring"}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#071824]" />
                  <span>{isId ? "Pemantauan energi, utilitas & pelaporan ESG/ISO 14001" : "Energy intensity tracking & automated ESG/ISO 14001 reporting"}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section id="about" className="border-b border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="text-[11px] font-bold tracking-[0.2em] text-slate-500 uppercase">
              {isId ? "TENTANG PT NESTLENS DIGITAL INTELIGENSI" : "ABOUT PT NESTLENS DIGITAL INTELIGENSI"}
            </div>
            <h2 className="mt-3 font-serif text-3xl font-normal text-[#071824] sm:text-4xl">
              {isId
                ? "Rekayasa Digital & AI Berbasis Pengalaman Eksekutif"
                : "Executive Engineering Leadership Meets Modern Web & AI"}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {isId
                ? "Berbasis di Cikarang, Bekasi, PT NestLens Digital Inteligensi menggabungkan lebih dari 24 tahun pengalaman kepemimpinan operasional multinasional dan teknologi informasi dengan arsitektur Web modern, AI, serta SaaS untuk menghadirkan sistem yang andal, terukur, dan berdampak langsung pada efisiensi bisnis."
                : "Headquartered in Cikarang, Bekasi, PT NestLens Digital Inteligensi combines over 24 years of multinational engineering and IT leadership with modern full-stack Web, AI, and SaaS architecture—delivering production systems built for measurable business impact."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            <div className="border border-slate-200 bg-white p-6">
              <div className="font-serif text-3xl text-[#071824]">24+ Yrs</div>
              <div className="mt-1 text-xs font-semibold text-slate-500">
                {isId ? "Kepemimpinan IT & Industri" : "Multinational IT & Engineering"}
              </div>
            </div>
            <div className="border border-slate-200 bg-white p-6">
              <div className="font-serif text-3xl text-[#071824]">Web + AI</div>
              <div className="mt-1 text-xs font-semibold text-slate-500">
                {isId ? "Fokus Utama Pengembangan" : "Core Engineering Focus"}
              </div>
            </div>
            <div className="border border-slate-200 bg-white p-6">
              <div className="font-serif text-3xl text-[#071824]">End-to-End</div>
              <div className="mt-1 text-xs font-semibold text-slate-500">
                {isId ? "Strategi hingga Produksi" : "Strategy to Production"}
              </div>
            </div>
            <div className="border border-slate-200 bg-white p-6">
              <div className="font-serif text-3xl text-[#071824]">15% - 35%</div>
              <div className="mt-1 text-xs font-semibold text-slate-500">
                {isId ? "Target Efisiensi Operasional" : "Target Operational Efficiency"}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="consult" className="mx-auto max-w-4xl px-6 py-20">
        <div className="border border-slate-200 bg-white p-8 sm:p-12">
          <div className="text-[11px] font-bold tracking-[0.2em] text-slate-500 uppercase">
            {isId ? "HUBUNGI KAMI" : "BOOK A SESSION"}
          </div>
          <h2 className="mt-2 font-serif text-3xl font-normal text-[#071824]">
            {isId ? "Jadwalkan Sesi Strategi Web & AI" : "Schedule a Web & AI Strategy Session"}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            {isId
              ? "Diskusikan kebutuhan pengembangan website, sistem AI, SaaS, atau efisiensi IT perusahaan Anda bersama tim kami."
              : "Discuss your corporate web platform, AI implementation, SaaS product, or IT efficiency initiative with our team."}
          </p>

          {submitted ? (
            <div className="mt-6 border border-[#071824] bg-slate-50 p-6 text-[#071824]">
              <div className="font-bold">
                {isId ? "Terima kasih! Permintaan sesi Anda telah tercatat." : "Thank you! Your strategy session request has been logged."}
              </div>
              <p className="mt-1 text-sm text-slate-600">
                {isId
                  ? "Tim PT NestLens Digital Inteligensi akan segera menghubungi Anda melalui email atau telepon."
                  : "Our team at PT NestLens Digital Inteligensi will respond shortly via email or phone."}
              </p>
            </div>
          ) : (
            <form onSubmit={handleConsultationSubmit} className="mt-8 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  name="name"
                  required
                  placeholder={isId ? "Nama Lengkap & Jabatan" : "Full Name & Title"}
                  className="w-full border border-slate-300 bg-white px-4 py-3 text-sm text-[#071824] focus:border-[#071824] focus:outline-none"
                />
                <input
                  name="company"
                  required
                  placeholder={isId ? "Nama Perusahaan" : "Company Name"}
                  className="w-full border border-slate-300 bg-white px-4 py-3 text-sm text-[#071824] focus:border-[#071824] focus:outline-none"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  name="email"
                  type="email"
                  required
                  placeholder={isId ? "Email Korporat" : "Corporate Email"}
                  className="w-full border border-slate-300 bg-white px-4 py-3 text-sm text-[#071824] focus:border-[#071824] focus:outline-none"
                />
                <select
                  name="sector"
                  className="w-full border border-slate-300 bg-white px-4 py-3 text-sm text-[#071824] focus:border-[#071824] focus:outline-none"
                >
                  <option value="Web Development">{isId ? "Pengembangan Web & Portal" : "Web Development & Portals"}</option>
                  <option value="AI Development">{isId ? "Pengembangan AI & Agen Cerdas" : "AI Development & Agents"}</option>
                  <option value="Custom SaaS">{isId ? "Produk SaaS Kustom" : "Custom SaaS Engineering"}</option>
                  <option value="General IT">{isId ? "General IT & Infrastruktur" : "General IT & Infrastructure"}</option>
                  <option value="Manufacturing">{isId ? "Manufaktur, HSE & ESG" : "Manufacturing, HSE & Sustainability"}</option>
                </select>
              </div>
              <textarea
                name="problem"
                rows={4}
                required
                placeholder={
                  isId
                    ? "Jelaskan singkat kebutuhan proyek web, AI, SaaS, atau tantangan operasional perusahaan Anda..."
                    : "Briefly describe your web, AI, SaaS project goals or operational challenges..."
                }
                className="w-full border border-slate-300 bg-white px-4 py-3 text-sm text-[#071824] focus:border-[#071824] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 bg-[#071824] px-6 py-4 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#0e293d] transition"
              >
                <Zap className="h-4 w-4" />
                {isId ? "Kirim Permintaan Sesi Strategi" : "Submit Strategy Session Request"}
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-12 text-xs text-slate-600">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 md:flex-row md:items-center">
          <div>
            <div className="text-sm font-bold text-[#071824]">
              PT NestLens Digital Inteligensi
            </div>
            <div className="mt-2 flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#071824]" />
              <span>Jl. Citanduy Timur 1A, Cikarang, Bekasi 17530, Indonesia</span>
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-5">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-[#071824]" />
                nestlensdigitalinteligensi@nestlens.co.id
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#071824]" />
                (021) 2908-6128
              </span>
            </div>
          </div>

          <div className="text-left md:text-right">
            <div className="font-semibold text-[#071824]">nestlens.co.id</div>
            <div className="mt-1 text-slate-500">
              {isId
                ? "Web Development, Applied AI, SaaS & Solusi IT Korporat"
                : "Web Development, Applied AI, Custom SaaS & Enterprise IT"}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
