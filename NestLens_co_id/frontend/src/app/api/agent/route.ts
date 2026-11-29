import { openai } from "@ai-sdk/openai";
import { generateObject } from "ai";
import { z } from "zod";
import { NextResponse } from "next/server";

const GenerativeUiSchema = z.object({
  componentType: z.enum(["ROI_AUDIT_CARD", "HSE_COMPLIANCE_MATRIX", "ENERGY_ESG_SIMULATOR", "SAAS_ARCHITECTURE_BLUEPRINT"]),
  headline: z.string(),
  diagnosisSummary: z.string(),
  estimatedAnnualSavingsIdrMillion: z.number(),
  paybackMonths: z.number(),
  kpis: z.array(
    z.object({
      label: z.string(),
      beforeValue: z.string(),
      afterValue: z.string(),
      improvement: z.string(),
    })
  ),
  realizationRoadmap: z.array(
    z.object({
      phase: z.string(),
      deliverable: z.string(),
      timeline: z.string(),
    })
  ),
});

export async function POST(req: Request) {
  const { prompt, sector, lang = "en" } = await req.json();
  const isId = lang === "id";

  try {
    const { object } = await generateObject({
      model: openai("gpt-4o-mini"),
      schema: GenerativeUiSchema,
      system:
        "You are the Generative UI Orchestrator for PT NestLens Digital Inteligensi (https://nestlens.co.id). " +
        `Respond strictly in ${isId ? "Bahasa Indonesia" : "English"}. ` +
        "Analyze the client's problem and output structured telemetry to dynamically render an interactive UI card. " +
        "Follow NestLens's lifecycle: Diagnose Problem -> Strategic Consultation -> Full Project Realization.",
      prompt: `Language: ${lang}
Sector: ${sector}
Client Bottleneck / Goal: ${prompt}`,
    });

    return NextResponse.json({ uiPayload: object });
  } catch {
    return NextResponse.json(
      {
        uiPayload: isId
          ? {
              componentType: "ROI_AUDIT_CARD",
              headline: "Rencana Realisasi Efisiensi Operasional & Penghematan Biaya",
              diagnosisSummary:
                "Pelaporan manual antar-shift serta pemantauan utilitas dan keselamatan yang reaktif menimbulkan kebocoran margin dan risiko kepatuhan.",
              estimatedAnnualSavingsIdrMillion: 680,
              paybackMonths: 4,
              kpis: [
                { label: "Jam Kerja Admin & QA Manual", beforeValue: "140 jam/mgg", afterValue: "25 jam/mgg", improvement: "-82%" },
                { label: "Downtime & Pemborosan Energi", beforeValue: "14,5%", afterValue: "4,2%", improvement: "-71%" },
                { label: "Kesiapan Audit HSE & ESG", beforeValue: "Excel Manual", afterValue: "AI Real-Time", improvement: "100%" },
              ],
              realizationRoadmap: [
                { phase: "01. Diagnosa (Konsultasi)", deliverable: "Audit Bottleneck Lantai Produksi & IT + Peta Kebocoran Biaya", timeline: "Minggu 1" },
                { phase: "02. Arsitektur (Prototipe)", deliverable: "Proof-of-Concept AI & Web Interaktif", timeline: "Minggu 2–3" },
                { phase: "03. Realisasi (Implementasi)", deliverable: "Deployment Penuh AI, Web & SaaS + Pelatihan Tim", timeline: "Minggu 4–8" },
              ],
            }
          : {
              componentType: "ROI_AUDIT_CARD",
              headline: "Automated Operational & Cost-Leak Realization Plan",
              diagnosisSummary:
                "Manual cross-shift reporting and reactive equipment/utility monitoring create hidden margin loss and compliance exposure.",
              estimatedAnnualSavingsIdrMillion: 680,
              paybackMonths: 4,
              kpis: [
                { label: "Manual Admin & QA Hours", beforeValue: "140 hrs/wk", afterValue: "25 hrs/wk", improvement: "-82%" },
                { label: "Unplanned Downtime / Energy Waste", beforeValue: "14.5%", afterValue: "4.2%", improvement: "-71%" },
                { label: "HSE & ESG Audit Readiness", beforeValue: "Manual Excel", afterValue: "Real-Time AI", improvement: "100%" },
              ],
              realizationRoadmap: [
                { phase: "01. Diagnose (Consultation)", deliverable: "Floor & IT Bottleneck Audit + Financial Leak Map", timeline: "Week 1" },
                { phase: "02. Architect (Prototype)", deliverable: "Interactive AI & Web Proof-of-Concept", timeline: "Weeks 2–3" },
                { phase: "03. Realize (Deployment)", deliverable: "Full Production AI, Web & SaaS Integration + Training", timeline: "Weeks 4–8" },
              ],
            },
      },
      { status: 200 }
    );
  }
}
