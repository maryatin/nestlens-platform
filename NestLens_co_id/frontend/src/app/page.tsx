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
  Leaf,
  CheckCircle2,
  Building2,
  Factory,
  Cpu,
  Languages,
} from "lucide-react";
import { GenerativeUiCanvas } from "@/components/GenerativeUiCanvas";

export default function NestLensFrontierHome() {
  const [lang, setLang] = useState<"en" | "id">("en");
  const [activeTab, setActiveTab] = useState<"mfg" | "gen">("mfg");
  const [submitted, setSubmitted] = useState(false);

  const isId = lang === "id";

  async function handleConsultationSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      await fetch("/api/py/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      // Graceful fallback
    }
    form.reset();
    setSubmitted(true);
  }

  const sectorCards = {
    mfg: isId
      ? [
          {
            icon: BarChart3,
            title: "Optimasi Produksi & OEE Mesin",
            desc: "Predictive maintenance dan deteksi cacat visual berbasis AI untuk mencegah line stop mendadak dan mengurangi scrap material.",
          },
          {
            icon: ShieldCheck,
            title: "Keselamatan HSE & Pencegahan Insiden",
            desc: "Computer vision real-time untuk kepatuhan APD (helm, rompi), peringatan area terlarang, serta audit keselamatan otomatis.",
          },
          {
            icon: Leaf,
            title: "Efisiensi Energi, Utilitas & ESG Lingkungan",
            desc: "Deteksi anomali pemakaian listrik, bahan bakar boiler, dan limbah—dilengkapi pelaporan otomatis ISO 14001 & PROPER.",
          },
          {
            icon: Layers,
            title: "Otomatisasi ERP Pabrik, Web & Spreadsheet",
            desc: "Satukan log shift, stok gudang, dan data kualitas ke dalam dashboard komando web berkecepatan tinggi tanpa Excel manual.",
          },
        ]
      : [
          {
            icon: BarChart3,
            title: "Production & Machine OEE Optimization",
            desc: "Predictive maintenance and computer-vision defect detection that prevent unplanned line stops and reduce material scrap.",
          },
          {
            icon: ShieldCheck,
            title: "HSE Safety & Incident Prevention",
            desc: "Real-time AI vision for PPE compliance (helmets, vests), restricted-zone alerts, and automated safety audit reporting.",
          },
          {
            icon: Leaf,
            title: "Energy, Utilities & Environmental ESG",
            desc: "AI anomaly tracking for electricity, boiler fuel, and waste—paired with automated ISO 14001 & PROPER compliance dashboards.",
          },
          {
            icon: Layers,
            title: "Factory ERP, Web & Spreadsheet Automation",
            desc: "Unify shift logs, inventory, and quality data into high-speed web command centers that eliminate manual Excel bottlenecks.",
          },
        ],
    gen: isId
      ? [
          {
            icon: Zap,
            title: "Agen AI Back-Office & Otomatisasi Alur Kerja",
            desc: "Agen AI multi-langkah untuk pemrosesan dokumen, persetujuan pengadaan, dan rekonsiliasi keuangan secara otomatis.",
          },
          {
            icon: ShieldCheck,
            title: "Keselamatan Kerja, Risiko & Tata Kelola AI",
            desc: "Manajemen risiko AI perusahaan, pemantauan keselamatan fasilitas, dan kesiapan audit regulasi lintas cabang.",
          },
          {
            icon: Leaf,
            title: "Pemantauan Energi Gedung & Jejak Karbon",
            desc: "Optimalkan biaya listrik komersial dan otomatisasi laporan keberlanjutan ESG perusahaan dengan telemetri real-time.",
          },
          {
            icon: Globe,
            title: "Platform Web Kustom & Produk AI SaaS",
            desc: "Aplikasi web Generative UI, portal pelanggan, dan perangkat lunak AI SaaS siap pakai untuk skala bisnis Anda.",
          },
        ]
      : [
          {
            icon: Zap,
            title: "Agentic Back-Office & Workflow Copilots",
            desc: "Autonomous multi-step AI agents for document processing, procurement approvals, and financial reconciliation.",
          },
          {
            icon: ShieldCheck,
            title: "Workplace Safety, Risk & AI Governance",
            desc: "Enterprise AI risk management, facility safety monitoring, and regulatory audit readiness across multi-site operations.",
          },
          {
            icon: Leaf,
            title: "Smart Building Energy & Carbon Tracking",
            desc: "Cut commercial utility overhead and automate corporate sustainability disclosures with real-time telemetry.",
          },
          {
            icon: Globe,
            title: "Custom Web Platforms & AI SaaS Products",
            desc: "Generative UI web applications, client portals, and subscription-ready AI SaaS engineered for scale.",
          },
        ],
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <div className="pointer-events-none absolute top-[-140px] left-1/2 -translate-x-1/2 w-[960px] h-[460px] bg-emerald-500/15 blur-[140px] rounded-full" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-gray-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-gray-950 font-extrabold text-sm shadow-lg shadow-emerald-500/20">
              NL
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight block leading-none">
                Nest<span className="text-emerald-400">Lens</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400 tracking-wider uppercase">
                PT NestLens Digital Inteligensi
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-300">
            <a href="#lifecycle" className="hover:text-white transition">
              {isId ? "Cara Kerja" : "How We Work"}
            </a>
            <a href="#generative-ui" className="hover:text-white transition">
              {isId ? "Demo Generative UI" : "Generative UI Demo"}
            </a>
            <a href="#solutions" className="hover:text-white transition">
              {isId ? "Solusi" : "Solutions"}
            </a>
            <a href="#capabilities" className="hover:text-white transition">
              {isId ? "IT, Web & SaaS" : "IT, Web & SaaS"}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLang(isId ? "en" : "id")}
              aria-label="Switch Language"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-900/90 hover:border-emerald-500/40 px-3 py-2 text-xs font-mono font-bold text-slate-200 transition"
            >
              <Languages className="w-3.5 h-3.5 text-emerald-400" />
              <span className={lang === "en" ? "text-emerald-400" : "text-slate-400"}>EN</span>
              <span className="text-slate-600">/</span>
              <span className={lang === "id" ? "text-emerald-400" : "text-slate-400"}>ID</span>
            </button>

            <a
              href="#consult"
              className="bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold px-4 py-2 rounded-xl text-sm transition shadow-lg shadow-emerald-500/20"
            >
              {isId ? "Konsultasi" : "Book Consultation"}
            </a>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 pt-20 pb-20 text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs font-mono mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            {isId
              ? "MASALAH → KONSULTASI → REALISASI PROYEK PENUH"
              : "GENERATIVE UI • AGENTIC AI • FULL PROJECT REALIZATION"}
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08] mb-6 bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            {isId
              ? "Teknologi AI, Web & SaaS Generasi Baru untuk Menghemat Biaya Perusahaan"
              : "Next-Gen AI, Web & SaaS Systems That Cut Enterprise Costs"}
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            {isId ? (
              <>
                <strong className="text-slate-200">PT NestLens Digital Inteligensi</strong> memulai dari masalah nyata perusahaan Anda—di bidang{" "}
                <span className="text-slate-200 font-medium">Produksi, Keselamatan HSE, Keberlanjutan Lingkungan, dan IT</span>—memberikan solusi melalui konsultasi strategis, serta merealisasikan sistem AI &amp; Web hingga tuntas.
              </>
            ) : (
              <>
                <strong className="text-slate-200">PT NestLens Digital Inteligensi</strong> diagnoses operational bottlenecks across{" "}
                <span className="text-slate-200 font-medium">Production, HSE Safety, Sustainability, and IT</span>, advises through strategic consultation, and realizes autonomous AI &amp; Generative Web systems.
              </>
            )}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#consult"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold px-8 py-4 rounded-xl text-base transition shadow-xl shadow-emerald-500/25"
            >
              {isId ? "Mulai Dari Masalah Anda" : "Start With Your Problem"} <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#generative-ui"
              className="inline-flex items-center gap-2 border border-white/15 bg-slate-900/70 hover:border-emerald-500/40 px-8 py-4 rounded-xl text-base font-semibold text-slate-200 transition"
            >
              <Cpu className="w-4 h-4 text-emerald-400" />
              {isId ? "Coba Generative UI Langsung" : "Try Live Generative UI"}
            </a>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto mt-16">
          {(isId
            ? [
                { metric: "Generative UI", label: "Antarmuka Dinamis Vercel AI SDK + Zod", accent: "text-emerald-400" },
                { metric: "Agentic AI", label: "Otomatisasi Alur Kerja LangGraph & MCP", accent: "text-cyan-400" },
                { metric: "15%–35%", label: "Target Penghematan Biaya & Energi", accent: "text-white" },
                { metric: "End-to-End", label: "Masalah → Konsultasi → Realisasi", accent: "text-white" },
              ]
            : [
                { metric: "Generative UI", label: "Vercel AI SDK + Zod Dynamic Interfaces", accent: "text-emerald-400" },
                { metric: "Agentic AI", label: "LangGraph & MCP Enterprise Workflows", accent: "text-cyan-400" },
                { metric: "15%–35%", label: "Target Operational & Energy Savings", accent: "text-white" },
                { metric: "End-to-End", label: "Problem -> Consultation -> Realization", accent: "text-white" },
              ]
          ).map((item) => (
            <div key={item.label} className="rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur p-5 text-left">
              <div className={`text-xl sm:text-2xl font-extrabold ${item.accent}`}>{item.metric}</div>
              <div className="text-xs text-slate-400 mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="generative-ui" className="max-w-6xl mx-auto px-6 py-12">
        <GenerativeUiCanvas lang={lang} />
      </section>

      <section id="lifecycle" className="max-w-7xl mx-auto px-6 py-20 border-t border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl font-extrabold mb-3">
            {isId ? "Bagaimana NestLens Merealisasikan Proyek Anda" : "How NestLens Realizes Your Project"}
          </h2>
          <p className="text-slate-400 text-sm">
            {isId
              ? "Kami memulai dari masalah nyata perusahaan Anda—bukan sekadar menjual software—dan mendampingi hingga sistem berjalan dan menghemat biaya."
              : "We start with your company’s real problem—not generic software pitches—and stay with you until the system is live and saving money."}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {(isId
            ? [
                {
                  step: "TAHAP 01 // DIAGNOSA",
                  title: "Identifikasi Masalah Perusahaan",
                  desc: "Kami mengaudit alur produksi, kepatuhan HSE, tagihan energi/utilitas, atau hambatan IT lama untuk menemukan titik kebocoran biaya.",
                },
                {
                  step: "TAHAP 02 // KONSULTASI",
                  title: "Konsultasi Strategis & Cetak Biru",
                  desc: "Anda mendapatkan peta jalan ROI yang terukur, arsitektur teknis, serta prototipe Generative UI interaktif sebelum investasi penuh.",
                },
                {
                  step: "TAHAP 03 // REALISASI",
                  title: "Realisasi & Implementasi Penuh",
                  desc: "Tim engineer kami membangun, mengintegrasikan, dan meluncurkan sistem AI, Web Modern, atau SaaS kustom serta melatih tim Anda.",
                },
              ]
            : [
                {
                  step: "STEP 01 // DIAGNOSE",
                  title: "Company Problem Discovery",
                  desc: "We audit production workflows, HSE safety risks, utility/energy bills, or legacy IT bottlenecks to pinpoint exact financial leaks.",
                },
                {
                  step: "STEP 02 // ADVISE",
                  title: "Strategic Consultation & Blueprint",
                  desc: "You receive a prioritized ROI roadmap, technical architecture, and live Generative UI prototype before heavy capital commitment.",
                },
                {
                  step: "STEP 03 // REALIZE",
                  title: "Full Project Realization",
                  desc: "Our engineers build, integrate, and deploy your custom AI, Modern Web platform, or SaaS product—and train your internal team.",
                },
              ]
          ).map((card) => (
            <div key={card.step} className="rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900/80 to-gray-950 p-8 hover:border-emerald-500/40 transition">
              <div className="font-mono text-xs text-emerald-400 mb-3">{card.step}</div>
              <h3 className="text-xl font-bold mb-3">{card.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="solutions" className="max-w-7xl mx-auto px-6 py-20 border-t border-white/5">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-extrabold">
              {isId ? "Penghematan Biaya & Produktivitas di Semua Konteks" : "Solutions Across Every Business Context"}
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              {isId
                ? "Pilih sektor untuk melihat bagaimana PT NestLens Digital Inteligensi menjaga margin profit dan produktivitas Anda."
                : "Switch sectors to see how PT NestLens Digital Inteligensi protects profit margins and productivity."}
            </p>
          </div>
          <div className="inline-flex bg-slate-900 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setActiveTab("mfg")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition ${
                activeTab === "mfg" ? "bg-emerald-500 text-gray-950" : "text-slate-400 hover:text-white"
              }`}
            >
              <Factory className="w-3.5 h-3.5" />
              {isId ? "Manufaktur & Industri" : "Manufacturing & Industrial"}
            </button>
            <button
              onClick={() => setActiveTab("gen")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition ${
                activeTab === "gen" ? "bg-emerald-500 text-gray-950" : "text-slate-400 hover:text-white"
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              {isId ? "Perusahaan Umum & Jasa" : "General Enterprises"}
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {sectorCards[activeTab].map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="rounded-2xl border border-white/10 bg-slate-900/60 p-7 hover:border-emerald-500/40 transition">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg text-white mb-2">{card.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="capabilities" className="max-w-7xl mx-auto px-6 py-20 border-t border-white/5">
        <h2 className="text-3xl font-extrabold text-center mb-12">
          {isId ? "Pilar Utama Layanan Engineering & Konsultasi" : "Core Engineering & Consultation Pillars"}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {(isId
            ? [
                {
                  tag: "01 / KONSULTASI",
                  title: "Konsultasi Penghematan Biaya IT & AI",
                  desc: "Diagnostik operasional, tata kelola AI (AI Governance), studi kelayakan, dan peta jalan realisasi ROI.",
                },
                {
                  tag: "02 / KECERDASAN AI",
                  title: "Sistem Agentic AI & Computer Vision",
                  desc: "Predictive maintenance, deteksi APD HSE berbasis kamera, anomali energi, dan agen AI otonom.",
                },
                {
                  tag: "03 / WEB & IT",
                  title: "Modern Web Dev & Enterprise IT",
                  desc: "Next.js 15, React 19, Generative UI, integrasi MCP, serta modernisasi ERP dan sistem legacy.",
                },
                {
                  tag: "04 / PRODUK SAAS",
                  title: "Pengembangan AI SaaS Kustom",
                  desc: "Perangkat lunak cloud berskala luas untuk mengotomatisasi kepatuhan, pelaporan, dan alur kerja industri.",
                },
              ]
            : [
                {
                  tag: "01 / ADVISORY",
                  title: "IT & AI Cost-Saving Consultation",
                  desc: "Operational diagnostics, AI governance, feasibility studies, and ROI realization roadmaps.",
                },
                {
                  tag: "02 / INTELLIGENCE",
                  title: "Agentic AI & Vision Systems",
                  desc: "Predictive maintenance, HSE PPE computer vision, utility anomaly detection, and autonomous AI agents.",
                },
                {
                  tag: "03 / WEB & IT",
                  title: "Modern Web Dev & Enterprise IT",
                  desc: "Next.js 15, React 19, Generative UI, MCP tool integrations, and legacy ERP modernization.",
                },
                {
                  tag: "04 / SAAS",
                  title: "Custom AI SaaS Products",
                  desc: "Scalable cloud software tailored to automate compliance, reporting, and industry workflows.",
                },
              ]
          ).map((pillar) => (
            <div key={pillar.tag} className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 hover:border-cyan-500/40 transition">
              <div className="font-mono text-xs text-emerald-400 mb-2">{pillar.tag}</div>
              <h3 className="font-bold text-lg mb-2">{pillar.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="consult" className="max-w-2xl mx-auto px-6 py-20 border-t border-white/5">
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 backdrop-blur-xl p-8 sm:p-10 shadow-2xl">
          <div className="font-mono text-xs text-emerald-400 mb-2">
            {isId ? "ASESMEN AWAL MASALAH PERUSAHAAN" : "FREE INITIAL PROBLEM ASSESSMENT"}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">
            {isId ? "Ceritakan Kendala Perusahaan Anda" : "Tell Us Your Company’s Bottleneck"}
          </h2>
          <p className="text-slate-400 text-sm mb-6">
            {isId ? (
              <>
                Sampaikan tantangan yang ingin Anda selesaikan. Tim konsultan{" "}
                <strong className="text-slate-200">PT NestLens Digital Inteligensi</strong> akan menyiapkan solusi dan rencana realisasi proyek untuk Anda.
              </>
            ) : (
              <>
                Share the challenge you want to solve. Consultants at{" "}
                <strong className="text-slate-200">PT NestLens Digital Inteligensi</strong> will prepare a tailored solution and realization plan.
              </>
            )}
          </p>

          <form onSubmit={handleConsultationSubmit} className="space-y-4">
            <input
              name="name"
              required
              placeholder={isId ? "Nama Lengkap & Jabatan" : "Your Name & Title"}
              className="w-full rounded-xl bg-gray-950 border border-white/10 px-4 py-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
            />
            <input
              name="company"
              required
              placeholder={isId ? "Nama Perusahaan" : "Company Name"}
              className="w-full rounded-xl bg-gray-950 border border-white/10 px-4 py-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
            />
            <input
              name="email_or_wa"
              required
              placeholder={isId ? "Email Perusahaan atau Nomor WhatsApp" : "Business Email or WhatsApp Number"}
              className="w-full rounded-xl bg-gray-950 border border-white/10 px-4 py-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
            />
            <select name="sector" className="w-full rounded-xl bg-gray-950 border border-white/10 px-4 py-3 text-sm text-white focus:border-emerald-500 focus:outline-none">
              <option value="Manufacturing">{isId ? "Manufaktur & Industri" : "Manufacturing & Industrial"}</option>
              <option value="General Enterprise">{isId ? "Perusahaan Umum / Logistik / Jasa" : "General Business / Logistics / Services"}</option>
            </select>
            <select name="problem_area" className="w-full rounded-xl bg-gray-950 border border-white/10 px-4 py-3 text-sm text-white focus:border-emerald-500 focus:outline-none">
              <option value="Cost Reduction & Productivity">{isId ? "Penghematan Biaya Operasional & Produktivitas" : "Operational Cost Reduction & Productivity"}</option>
              <option value="HSE & Safety Prevention">{isId ? "Keselamatan HSE & Pencegahan Risiko" : "HSE Safety & Risk Prevention"}</option>
              <option value="Sustainability & Energy">{isId ? "Keberlanjutan Lingkungan, Energi & ESG" : "Sustainability, Energy & ESG"}</option>
              <option value="Custom AI, Web & SaaS">{isId ? "Modern Web Dev, Enterprise IT & AI SaaS" : "Modern Web Dev, Enterprise IT & AI SaaS"}</option>
            </select>
            <textarea
              name="details"
              rows={3}
              required
              placeholder={
                isId
                  ? "Jelaskan secara singkat kendala operasional, HSE, energi, atau IT yang ingin Anda selesaikan..."
                  : "Briefly describe the operational, HSE, energy, or IT bottleneck you want to solve..."
              }
              className="w-full rounded-xl bg-gray-950 border border-white/10 px-4 py-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
            />
            <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold py-3.5 rounded-xl text-sm transition shadow-lg shadow-emerald-500/20">
              {isId ? "Ajukan Konsultasi & Rencana Solusi" : "Request Consultation & Solution Roadmap"}
            </button>
          </form>

          {submitted && (
            <div className="mt-4 flex items-center gap-2 text-sm text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4" />
              {isId
                ? "Data kendala perusahaan Anda telah diterima oleh PT NestLens Digital Inteligensi! Tim kami akan segera menghubungi Anda."
                : "Problem brief received by PT NestLens Digital Inteligensi! Our team will contact you shortly."}
            </div>
          )}
        </div>
      </section>

      <footer className="border-t border-white/10 py-10 text-center text-xs text-slate-500">
        <p className="font-semibold text-slate-300 mb-1">PT NestLens Digital Inteligensi &bull; nestlens.co.id</p>
        <p>
          {isId
            ? "Generative UI • Agentic AI • Modern Web Engineering • Custom SaaS • Konsultasi Strategis"
            : "Generative UI • Agentic AI • Modern Web Engineering • Custom SaaS • Strategic Consultation"}
        </p>
      </footer>
    </div>
  );
}
