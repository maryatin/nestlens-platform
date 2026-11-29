"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowUpRight, Cpu, Loader2, CheckCircle2 } from "lucide-react";

interface GenerativeUiPayload {
  componentType: "ROI_AUDIT_CARD" | "HSE_COMPLIANCE_MATRIX" | "ENERGY_ESG_SIMULATOR" | "SAAS_ARCHITECTURE_BLUEPRINT";
  headline: string;
  diagnosisSummary: string;
  estimatedAnnualSavingsIdrMillion: number;
  paybackMonths: number;
  kpis: { label: string; beforeValue: string; afterValue: string; improvement: string }[];
  realizationRoadmap: { phase: string; deliverable: string; timeline: string }[];
}

export function GenerativeUiCanvas({ lang }: { lang: "en" | "id" }) {
  const isId = lang === "id";
  const [sector, setSector] = useState<"Manufacturing" | "General Enterprise">("Manufacturing");
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [uiData, setUiData] = useState<GenerativeUiPayload | null>(null);

  const presets = isId
    ? [
        "Kurangi pemborosan listrik boiler shift malam & otomatisasi laporan ESG ISO 14001",
        "Cegah pelanggaran APD (PPE) HSE di area pengelasan & otomatisasi log insiden keselamatan",
        "Bangun AI SaaS & portal web kustom untuk menggantikan persetujuan Excel ERP manual",
      ]
    : [
        "Reduce night-shift boiler electricity waste & automate ISO 14001 ESG reporting",
        "Prevent HSE PPE violations in welding zones & automate safety incident logs",
        "Build a custom AI SaaS & web portal to replace manual ERP Excel approvals",
      ];

  async function synthesizeComponent(customPrompt?: string) {
    const query = customPrompt || prompt;
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: query, sector, lang }),
      });
      const json = await res.json();
      setUiData(json.uiPayload);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-b from-slate-900/95 via-gray-950 to-slate-900/95 p-6 sm:p-10 shadow-2xl backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400 uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            {isId ? "Mesin Generative UI (Vercel AI SDK + Skema Zod)" : "Generative UI Engine (Vercel AI SDK + Zod Schema)"}
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold mt-1">
            {isId
              ? "Jelaskan Masalah Perusahaan Anda — Lihat NestLens Menyusun UI Solusi Secara Langsung"
              : "Describe Your Bottleneck — Watch NestLens Synthesize Your Live Solution UI"}
          </h3>
        </div>
        <div className="inline-flex rounded-xl bg-gray-950 p-1 border border-white/10">
          {(["Manufacturing", "General Enterprise"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSector(item)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                sector === item ? "bg-emerald-500 text-gray-950" : "text-slate-400 hover:text-white"
              }`}
            >
              {isId ? (item === "Manufacturing" ? "Manufaktur & Industri" : "Perusahaan Umum") : item}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {presets.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => {
              setPrompt(p);
              synthesizeComponent(p);
            }}
            className="text-left text-xs bg-white/5 hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-500/40 text-slate-300 px-3 py-1.5 rounded-lg transition"
          >
            + {p}
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={
            isId
              ? "Ketik masalah operasional, HSE, energi, web dev, atau AI SaaS..."
              : "Type any operational, HSE, energy, web dev, or AI SaaS problem..."
          }
          className="flex-1 rounded-xl bg-gray-950 border border-white/15 px-4 py-3.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => synthesizeComponent()}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-gray-950 font-bold px-6 py-3.5 rounded-xl text-sm transition shadow-lg shadow-emerald-500/20"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Cpu className="w-4 h-4" />}
          {loading ? (isId ? "Menyusun UI..." : "Synthesizing UI...") : isId ? "Buat UI Langsung" : "Generate Live UI"}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {uiData && (
          <motion.div
            key={uiData.headline}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-2xl border border-cyan-500/30 bg-gray-950/90 p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap justify-between items-start gap-4 border-b border-white/10 pb-5">
              <div className="max-w-2xl">
                <span className="font-mono text-[11px] px-2.5 py-1 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                  {isId ? "KOMPONEN DINAMIS" : "DYNAMIC COMPONENT"}: {uiData.componentType}
                </span>
                <h4 className="text-xl sm:text-2xl font-extrabold text-white mt-3">{uiData.headline}</h4>
                <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">{uiData.diagnosisSummary}</p>
              </div>
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-4 text-right">
                <div className="text-[11px] font-mono text-emerald-300 uppercase">
                  {isId ? "Proyeksi Penghematan Tahunan" : "Projected Annual Savings"}
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">
                  Rp {uiData.estimatedAnnualSavingsIdrMillion.toLocaleString("id-ID")} {isId ? "Juta" : "Million"}
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  {isId ? `Estimasi Balik Modal (ROI): ${uiData.paybackMonths} Bulan` : `Est. ROI Payback: ${uiData.paybackMonths} Months`}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {uiData.kpis.map((kpi) => (
                <div key={kpi.label} className="rounded-xl border border-white/10 bg-slate-900/70 p-4">
                  <div className="text-xs text-slate-400 mb-2">{kpi.label}</div>
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-xs line-through text-slate-500 mr-2">{kpi.beforeValue}</span>
                      <span className="text-base font-extrabold text-white">{kpi.afterValue}</span>
                    </div>
                    <span className="font-mono text-xs font-bold text-emerald-400">{kpi.improvement}</span>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <div className="font-mono text-xs text-slate-400 uppercase mb-3">
                {isId ? "PT NestLens Digital Inteligensi — Tahapan Realisasi Proyek" : "PT NestLens Digital Inteligensi — Project Realization Path"}
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {uiData.realizationRoadmap.map((step) => (
                  <div key={step.phase} className="rounded-xl border border-white/10 bg-slate-900/50 p-4">
                    <div className="flex justify-between text-xs font-mono text-cyan-400 mb-1">
                      <span>{step.phase}</span>
                      <span>{step.timeline}</span>
                    </div>
                    <div className="text-sm font-semibold text-slate-200">{step.deliverable}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <a
                href="#consult"
                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold px-5 py-2.5 rounded-xl text-xs transition"
              >
                <CheckCircle2 className="w-4 h-4" />
                {isId ? "Realisasikan Rencana Ini Bersama NestLens" : "Realize This Blueprint With NestLens"}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
