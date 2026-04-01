"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  INDUSTRIES,
  PAIN_POINTS,
  DEMO_SCENES,
  Industry,
  PainPoint,
  DemoScene,
} from "@/lib/demoData";
import { IndustrySelector } from "@/components/DemoBuilder/IndustrySelector";
import { PainPointSelector } from "@/components/DemoBuilder/PainPointSelector";
import { DemoFlowOutput } from "@/components/DemoBuilder/DemoFlowOutput";

type Step = "industry" | "painpoints" | "flow";

function generateFlow(
  industryId: string,
  painPointIds: string[],
  scenes: DemoScene[]
): DemoScene[] {
  return scenes
    .filter(
      (scene) =>
        scene.painPointIds.some((id) => painPointIds.includes(id)) &&
        (scene.industryIds.length === 0 || scene.industryIds.includes(industryId))
    )
    .sort((a, b) => a.order - b.order);
}

const STEPS: { id: Step; label: string }[] = [
  { id: "industry", label: "Industry" },
  { id: "painpoints", label: "Pain Points" },
  { id: "flow", label: "Demo Flow" },
];

export default function DemoBuilderPage() {
  const [step, setStep] = useState<Step>("industry");
  const [industryId, setIndustryId] = useState<string | null>(null);
  const [selectedPainPoints, setSelectedPainPoints] = useState<string[]>([]);

  function handleSelectIndustry(id: string) {
    if (id !== industryId) setSelectedPainPoints([]);
    setIndustryId(id);
    setStep("painpoints");
  }

  function handleTogglePainPoint(id: string) {
    setSelectedPainPoints((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  }

  function handleStartOver() {
    setStep("industry");
    setIndustryId(null);
    setSelectedPainPoints([]);
  }

  const industry = industryId
    ? (INDUSTRIES.find((i: Industry) => i.id === industryId) ?? null)
    : null;

  const activePainPoints = PAIN_POINTS.filter((p: PainPoint) =>
    selectedPainPoints.includes(p.id)
  );

  const generatedScenes =
    industry && selectedPainPoints.length >= 2
      ? generateFlow(industry.id, selectedPainPoints, DEMO_SCENES)
      : [];

  const currentStepIndex = STEPS.findIndex((s) => s.id === step);

  return (
    <div className="min-h-screen bg-background" style={{ fontFamily: "var(--font-lato)" }}>
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            style={{ fontFamily: "var(--font-lato)" }}
          >
            <ArrowLeft className="w-4 h-4" />
            OT Reference
          </Link>
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#293E40] text-white text-sm font-bold">
              OT
            </div>
            <h1
              className="text-lg font-semibold leading-none"
              style={{ fontFamily: "var(--font-cabin)" }}
            >
              Demo Scenario Builder
            </h1>
          </div>
        </div>
      </header>

      {/* Step progress bar */}
      <div className="border-b bg-muted/30">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <div className="flex items-center gap-2">
            {STEPS.map((s, i) => (
              <div key={s.id} className="flex items-center gap-2">
                <div
                  className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${
                    i <= currentStepIndex ? "text-foreground" : "text-muted-foreground"
                  }`}
                  style={{ fontFamily: "var(--font-cabin)" }}
                >
                  <span
                    className={`flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold transition-colors ${
                      i < currentStepIndex
                        ? "bg-[#81B5A1] text-white"
                        : i === currentStepIndex
                        ? "bg-[#293E40] text-white"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {i < currentStepIndex ? "✓" : i + 1}
                  </span>
                  {s.label}
                </div>
                {i < STEPS.length - 1 && (
                  <span className="text-muted-foreground text-xs">›</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-3xl mx-auto px-4 py-8">
        {step === "industry" && (
          <IndustrySelector selectedId={industryId} onSelect={handleSelectIndustry} />
        )}

        {step === "painpoints" && industry && (
          <PainPointSelector
            industry={industry}
            selected={selectedPainPoints}
            onToggle={handleTogglePainPoint}
            onNext={() => setStep("flow")}
            onBack={() => setStep("industry")}
          />
        )}

        {step === "flow" && industry && (
          <DemoFlowOutput
            industry={industry}
            painPoints={activePainPoints}
            scenes={generatedScenes}
            onStartOver={handleStartOver}
          />
        )}
      </main>

      <footer className="border-t mt-16 py-6 text-center text-xs text-muted-foreground">
        OT Reference · Internal tool for Solution Consultants
      </footer>
    </div>
  );
}
