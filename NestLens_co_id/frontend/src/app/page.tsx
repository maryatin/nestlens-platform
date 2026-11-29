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
  TrendingDown,
  Award,
} from "lucide-react";
import { GenerativeUiCanvas } from "@/components/GenerativeUiCanvas";

export default function NestLensExecutiveHome() {
  const [lang, setLang] = useState<"en" | "id">("en");
  const [activeTab, setActiveTab] = useState<"mfg" | "gen">("mfg");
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
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 font-mono text-base font-extrabold tracking-tight text-emerald-400 shadow-sm">
              NL
            </div>
            <div>
              <div className="text-lg font-extrabold tracking-tight text-slate-900">
                Nest<span className="text-emerald-600">Lens</span>
              </div>
              <div className="text-[10px] font-bold tracking-[0.14em] text-slate-500 uppercase">
                PT NestLens Digital Inteligensi
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
            <a href="#workflow" className="hover:text-slate-900 transition">
              {isId ? "Metodologi" : "Methodology"}
            </a>
            <a href="#generative-ai" className="hover:text-slate-900 transition">
              {isId ? "Simulasi AI" : "AI Simulator"}
            </a>
            <a href="#solutions" className="hover:text-slate-900 transition">
              {isId ? "Sektor Industri" : "Sectors"}
            </a>
            <a href="#services" className="hover:text-slate-900 transition">
              {isId ? "Layanan Utama" : "Capabilities"}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLang(isId ? "en" : "id")}
              aria-label="Switch Language"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
            >
              <Languages className="h-3.5 w-3.5 text-emerald-600" />
              <span className={!isId ? "text-emerald-600" : "text-slate-400"}>EN</span>
              <span className="text-slate-300">/</span>
              <span className={isId ? "text-emerald-600" : "text-slate-400"}>ID</span>
            </button>

            <a
              href="#consult"
              className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition shadow-sm"
            >
              {isId ? "Konsultasi" : "Book Consultation"}
            </a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-slate-50 to-slate-100/70 pt-16 pb-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold tracking-wide text-emerald-800">
              <Award className="h-3.5 w-3.5 text-emerald-600" />
              {isId
                ? "DIAGNOSA - KONSULTASI STRATEGIS - REALISASI PROYEK AI"
                : "DIAGNOSE - STRATEGIC CONSULTATION - FULL REALIZATION"}
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
              {isId
                ? "Solusi AI, Web Modern & SaaS untuk Efisiensi Biaya Operasional"
                : "Enterprise AI, Web & SaaS Systems Engineered to Cut Operational Costs"}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              {isId
                ? "PT NestLens Digital Inteligensi mendampingi pabrik manufaktur dan perusahaan dalam mengidentifikasi pemborosan Produksi, HSE, Energi, dan IT—merancang solusi terukur hingga realisasi sistem siap pakai."
                : "PT NestLens Digital Inteligensi partners with Manufacturing plants and General Enterprises to diagnose Production, HSE, Energy, and IT bottlenecks—delivering measurable ROI from blueprint to full deployment."}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#consult"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-700 transition"
              >
                {isId ? "Jadwalkan Konsultasi Gratis" : "Schedule Executive Consultation"}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#generative-ai"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 hover:bg-slate-50 transition shadow-sm"
              >
                <Cpu className="h-4 w-4 text-emerald-600" />
                {isId ? "Coba Simulasi ROI AI" : "Test Live AI ROI Simulator"}
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-slate-200 pt-7">
              <div>
                <div className="text-2xl font-extrabold text-slate-900">15% - 35%</div>
                <div className="mt-1 text-xs font-medium text-slate-500">
                  {isId ? "Target Efisiensi Biaya" : "Target Cost Reduction"}
                </div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-slate-900">24+ Yrs</div>
                <div className="mt-1 text-xs font-medium text-slate-500">
                  {isId ? "Kepemimpinan Industri & IT" : "Industrial & IT Leadership"}
                </div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-slate-900">End-to-End</div>
                <div className="mt-1 text-xs font-medium text-slate-500">
                  {isId ? "Konsultasi hingga Realisasi" : "Audit to Live Deployment"}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                    {isId ? "Pratinjau Dampak Terukur" : "Executive Telemetry Preview"}
                  </div>
                  <div className="text-base font-bold text-slate-900">
                    {isId ? "Realisasi Proyek NestLens" : "NestLens Realization Benchmarks"}
                  </div>
                </div>
                <div className="flex rounded-lg bg-slate-100 p-1 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setActiveTab("mfg")}
                    className={`rounded-md px-2.5 py-1 transition ${
                      activeTab === "mfg"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {isId ? "Pabrik" : "Plant"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("gen")}
                    className={`rounded-md px-2.5 py-1 transition ${
                      activeTab === "gen"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {isId ? "Korporasi" : "Enterprise"}
                  </button>
                </div>
              </div>

              {activeTab === "mfg" ? (
                <div className="mt-5 space-y-4">
                  <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                      <span>{isId ? "Efisiensi OEE Lini Produksi" : "Production Line OEE Gain"}</span>
                      <span className="text-emerald-600">+18.4%</span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-slate-200">
                      <div className="h-2 w-[84%] rounded-full bg-emerald-600" />
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                      <span>{isId ? "Penghematan Energi & Utilitas" : "Energy & Utility Cost Cut"}</span>
                      <span className="text-emerald-600">-24.0%</span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-slate-200">
                      <div className="h-2 w-[76%] rounded-full bg-slate-900" />
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                      <span>{isId ? "Kepatuhan HSE & Audit Otomatis" : "HSE & Audit Compliance"}</span>
                      <span className="text-emerald-600">99.8%</span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-slate-200">
                      <div className="h-2 w-[98%] rounded-full bg-emerald-500" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
                      <TrendingDown className="h-4 w-4 text-emerald-600" />
                      {isId ? "Estimasi Penghematan Tahunan" : "Projected Annual Savings"}
                    </div>
                    <div className="font-mono text-sm font-extrabold text-emerald-700">
                      Rp 1,4M - 3,8M / thn
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-5 space-y-4">
                  <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                      <span>{isId ? "Otomasi Alur Kerja & Dokumen" : "Workflow & SOP Automation"}</span>
                      <span className="text-emerald-600">-65% Waktu</span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-slate-200">
                      <div className="h-2 w-[88%] rounded-full bg-emerald-600" />
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                      <span>{isId ? "Integrasi Portal Web & BI" : "Web Portal & BI Consolidation"}</span>
                      <span className="text-emerald-600">Real-Time</span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-slate-200">
                      <div className="h-2 w-[92%] rounded-full bg-slate-900" />
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                      <span>{isId ? "Akurasi Pelaporan ESG & Keuangan" : "ESG & Executive Reporting"}</span>
                      <span className="text-emerald-600">100% Terstruktur</span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-slate-200">
                      <div className="h-2 w-[95%] rounded-full bg-emerald-500" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
                      <TrendingDown className="h-4 w-4 text-emerald-600" />
                      {isId ? "Target Periode Balik Modal" : "Target ROI Payback"}
                    </div>
                    <div className="font-mono text-sm font-extrabold text-emerald-700">
                      4 - 7 Bulan
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>
      <section id="workflow" className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-600">
            {isId ? "Metodologi Kerja" : "How We Deliver"}
          </div>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
            {isId
              ? "Dari Identifikasi Masalah Hingga Realisasi Penuh"
              : "From Operational Problem to Full Project Realization"}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              step: "01",
              title: isId ? "Diagnosa & Audit Bottleneck" : "Diagnose & Bottleneck Audit",
              desc: isId
                ? "Pemetaan mendalam terhadap pemborosan lini produksi, risiko keselamatan HSE, konsumsi energi, dan alur IT yang lambat."
                : "Deep on-site or remote diagnostic of production downtime, HSE compliance gaps, energy waste, and fragmented IT systems.",
            },
            {
              step: "02",
              title: isId ? "Konsultasi & Arsitektur ROI" : "Consultation & ROI Blueprint",
              desc: isId
                ? "Penyusunan studi kelayakan, proyeksi penghematan biaya Rupiah, dan arsitektur sistem AI/Web yang paling efisien."
                : "Executive feasibility roadmap defining exact Rupiah cost-saving targets, system architecture, and phased milestones.",
            },
            {
              step: "03",
              title: isId ? "Realisasi & Implementasi Sistem" : "Full Project Realization",
              desc: isId
                ? "Pengembangan penuh platform Web, AI, atau SaaS kustom hingga pelatihan tim dan serah terima produksi."
                : "End-to-end engineering of custom Web platforms, AI models, and SaaS applications through production handover.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm hover:shadow-md transition"
            >
              <span className="inline-block rounded-lg bg-slate-900 px-3 py-1 font-mono text-xs font-bold text-emerald-400">
                STEP {item.step}
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="generative-ai" className="border-y border-slate-200 bg-slate-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              {isId ? "Simulasi Interaktif AI" : "Interactive AI Architecture Engine"}
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white">
              {isId
                ? "Uji Proyeksi Penghematan & Roadmap Proyek Anda"
                : "Generate an Instant Cost-Saving & Realization Blueprint"}
            </h2>
            <p className="mt-3 text-sm text-slate-400">
              {isId
                ? "Masukkan tantangan operasional perusahaan Anda di bawah ini untuk melihat estimasi dampak dan tahapan solusi dari NestLens."
                : "Enter any operational, HSE, energy, or software bottleneck below to generate a structured realization plan."}
            </p>
          </div>
          <GenerativeUiCanvas lang={lang} />
        </div>
      </section>

      <section id="solutions" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3 text-emerald-600">
              <Factory className="h-6 w-6" />
              <span className="text-xs font-bold uppercase tracking-wider">
                {isId ? "Sektor Manufaktur" : "Manufacturing & Industrial"}
              </span>
            </div>
            <h3 className="mt-3 text-2xl font-bold text-slate-900">
              {isId ? "Produksi, HSE & Keberlanjutan Pabrik" : "Plant Production, HSE & Sustainability"}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{isId ? "Prediksi downtime mesin & optimalisasi OEE berbasis AI" : "AI predictive maintenance & real-time OEE optimization"}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{isId ? "Deteksi kepatuhan APD & keselamatan kerja HSE otomatis" : "Computer vision HSE PPE compliance & hazard alerts"}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{isId ? "Pemantauan intensitas energi, karbon & pelaporan ESG/PROPER" : "Energy intensity monitoring & automated ESG/ISO 14001 reporting"}</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3 text-slate-800">
              <Building2 className="h-6 w-6 text-emerald-600" />
              <span className="text-xs font-bold uppercase tracking-wider">
                {isId ? "Korporasi & Perusahaan Umum" : "General Enterprises & B2B"}
              </span>
            </div>
            <h3 className="mt-3 text-2xl font-bold text-slate-900">
              {isId ? "Platform Web Modern, ERP & SaaS Kustom" : "Modern Web Platforms, ERP & Custom SaaS"}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{isId ? "Pengembangan aplikasi web perusahaan berkecepatan tinggi" : "High-performance enterprise web applications & client portals"}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{isId ? "Asisten pengetahuan AI berbasis SOP & dokumen internal (RAG)" : "Private enterprise AI assistants grounded in company SOPs"}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{isId ? "Pengembangan produk SaaS B2B siap komersialisasi" : "End-to-end commercial B2B SaaS product engineering"}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section id="services" className="border-t border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-3xl font-extrabold text-slate-900">
            {isId ? "Empat Pilar Kapabilitas Utama" : "Four Core Delivery Pillars"}
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: BarChart3,
                title: isId ? "Konsultasi Efisiensi Biaya" : "Cost-Saving Consultation",
                desc: isId ? "Audit proses, studi kelayakan AI, dan strategi ROI terukur." : "Operational diagnostics, AI feasibility, and measurable ROI roadmaps.",
              },
              {
                icon: ShieldCheck,
                title: isId ? "Sistem AI & Computer Vision" : "Custom AI & Vision",
                desc: isId ? "Otomasi inspeksi kualitas, HSE, dan analitik prediktif." : "Quality inspection, HSE safety monitoring, and predictive analytics.",
              },
              {
                icon: Globe,
                title: isId ? "Pengembangan Web Modern" : "Modern Web Engineering",
                desc: isId ? "Portal operasional, dashboard BI, dan integrasi sistem cloud." : "Operational portals, BI dashboards, and cloud system integrations.",
              },
              {
                icon: Layers,
                title: isId ? "Produk SaaS Kustom" : "Custom AI SaaS",
                desc: isId ? "Perangkat lunak cloud terukur sesuai kebutuhan spesifik industri." : "Scalable cloud software tailored to specialized industry workflows.",
              },
            ].map((srv) => (
              <div key={srv.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <srv.icon className="h-7 w-7 text-emerald-600" />
                <h3 className="mt-4 text-lg font-bold text-slate-900">{srv.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{srv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="consult" className="mx-auto max-w-3xl px-6 py-20">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg sm:p-10">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-600">
            {isId ? "Mulai Diskusi Proyek" : "Initiate Consultation"}
          </div>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {isId ? "Konsultasikan Tantangan Operasional Anda" : "Discuss Your Operational or AI Initiative"}
          </h2>

          {submitted ? (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
              <div className="font-bold">
                {isId ? "Terima kasih! Permintaan Anda telah kami terima." : "Thank you! Your consultation request has been logged."}
              </div>
              <p className="mt-1 text-sm text-emerald-800">
                {isId
                  ? "Tim eksekutif PT NestLens Digital Inteligensi akan segera menghubungi Anda."
                  : "Our executive team at PT NestLens Digital Inteligensi will respond shortly."}
              </p>
            </div>
          ) : (
            <form onSubmit={handleConsultationSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  name="name"
                  required
                  placeholder={isId ? "Nama Lengkap & Jabatan" : "Full Name & Title"}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                />
                <input
                  name="company"
                  required
                  placeholder={isId ? "Nama Perusahaan" : "Company Name"}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  name="email"
                  type="email"
                  required
                  placeholder={isId ? "Email Korporat" : "Corporate Email"}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                />
                <select
                  name="sector"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                >
                  <option value="Manufacturing">{isId ? "Manufaktur / Pabrik" : "Manufacturing / Plant"}</option>
                  <option value="Enterprise">{isId ? "Perusahaan Umum / Jasa" : "General Enterprise"}</option>
                  <option value="Custom SaaS">{isId ? "Pengembangan Web / SaaS" : "Custom Web / SaaS"}</option>
                </select>
              </div>
              <textarea
                name="problem"
                rows={4}
                required
                placeholder={
                  isId
                    ? "Jelaskan singkat masalah operasional, HSE, energi, atau sistem yang ingin Anda tingkatkan..."
                    : "Briefly describe the operational, HSE, energy, or software bottleneck you want to solve..."
                }
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-bold text-white hover:bg-slate-800 transition"
              >
                <Zap className="h-4 w-4 text-emerald-400" />
                {isId ? "Kirim Permintaan Konsultasi" : "Submit Consultation Request"}
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-10 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-6">
          <div className="font-bold text-slate-800">
            PT NestLens Digital Inteligensi - <span className="text-emerald-600">nestlens.co.id</span>
          </div>
          <div className="mt-1">
            {isId
              ? "Konsultasi Efisiensi Biaya, Sistem AI, Pengembangan Web Modern & SaaS Kustom"
              : "Cost-Saving Consultation, Enterprise AI, Modern Web Engineering & Custom SaaS"}
          </div>
        </div>
      </footer>
    </div>
  );
}
