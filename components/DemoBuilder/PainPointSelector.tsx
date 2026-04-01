import { PAIN_POINTS, PainPoint, Industry } from "@/lib/demoData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MIN_SELECTIONS = 2;
const MAX_SELECTIONS = 3;

interface Props {
  industry: Industry;
  selected: string[];
  onToggle: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function PainPointSelector({ industry, selected, onToggle, onNext, onBack }: Props) {
  const relevantPainPoints = PAIN_POINTS.filter((p: PainPoint) =>
    p.industryIds.includes(industry.id)
  );

  const canSelectMore = selected.length < MAX_SELECTIONS;
  const canProceed = selected.length >= MIN_SELECTIONS;

  return (
    <div>
      <h2
        className="text-2xl font-semibold mb-1"
        style={{ fontFamily: "var(--font-cabin)" }}
      >
        Select OT Pain Points
      </h2>
      <p
        className="text-sm text-muted-foreground mb-3"
        style={{ fontFamily: "var(--font-lato)" }}
      >
        Choose the 2–3 challenges most relevant to your {industry.name} customer.
      </p>

      <div className="flex items-center gap-2 mb-4">
        <Badge
          className={
            canProceed
              ? "bg-[#293E40] text-white hover:bg-[#293E40]/90"
              : "bg-muted text-muted-foreground"
          }
        >
          {selected.length} / {MAX_SELECTIONS} selected
        </Badge>
        {!canProceed && (
          <span className="text-xs text-muted-foreground" style={{ fontFamily: "var(--font-lato)" }}>
            Choose at least {MIN_SELECTIONS}
          </span>
        )}
      </div>

      <div className="space-y-2 mb-6">
        {relevantPainPoints.map((point: PainPoint) => {
          const isSelected = selected.includes(point.id);
          const isDisabled = !isSelected && !canSelectMore;

          return (
            <label
              key={point.id}
              className={`flex items-start gap-3 p-3 rounded-lg border transition-all duration-150 ${
                isSelected
                  ? "border-[#293E40] bg-[#293E40]/5"
                  : isDisabled
                  ? "border-border opacity-40 cursor-not-allowed"
                  : "border-border hover:border-[#81B5A1] cursor-pointer"
              }`}
            >
              <input
                type="checkbox"
                className="mt-0.5 shrink-0 accent-[#293E40]"
                checked={isSelected}
                disabled={isDisabled}
                onChange={() => onToggle(point.id)}
              />
              <div>
                <p
                  className="text-sm font-semibold leading-tight"
                  style={{ fontFamily: "var(--font-cabin)" }}
                >
                  {point.label}
                </p>
                <p
                  className="text-xs text-muted-foreground mt-0.5 leading-snug"
                  style={{ fontFamily: "var(--font-lato)" }}
                >
                  {point.description}
                </p>
              </div>
            </label>
          );
        })}
      </div>

      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onBack} size="sm">
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={!canProceed}
          size="sm"
          className="bg-[#293E40] text-white hover:bg-[#293E40]/90 disabled:opacity-40"
          style={{ fontFamily: "var(--font-cabin)" }}
        >
          Build Demo Flow
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
