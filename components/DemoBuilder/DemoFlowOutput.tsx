import { DemoScene, Industry, PainPoint } from "@/lib/demoData";
import { SceneCard } from "./SceneCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RotateCcw, ClipboardList } from "lucide-react";

interface Props {
  industry: Industry;
  painPoints: PainPoint[];
  scenes: DemoScene[];
  onStartOver: () => void;
}

export function DemoFlowOutput({ industry, painPoints, scenes, onStartOver }: Props) {
  return (
    <div>
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <ClipboardList className="w-5 h-5 text-[#81B5A1]" />
            <h2
              className="text-2xl font-semibold"
              style={{ fontFamily: "var(--font-cabin)" }}
            >
              Your Demo Flow
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              className="bg-[#293E40] text-white text-xs hover:bg-[#293E40]/90"
              style={{ fontFamily: "var(--font-lato)" }}
            >
              {industry.name}
            </Badge>
            {painPoints.map((p) => (
              <Badge
                key={p.id}
                variant="secondary"
                className="text-xs"
                style={{ fontFamily: "var(--font-lato)" }}
              >
                {p.label}
              </Badge>
            ))}
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onStartOver}
          className="shrink-0"
          style={{ fontFamily: "var(--font-cabin)" }}
        >
          <RotateCcw className="w-4 h-4 mr-1" />
          Start Over
        </Button>
      </div>

      {scenes.length === 0 ? (
        <p
          className="text-sm text-muted-foreground italic"
          style={{ fontFamily: "var(--font-lato)" }}
        >
          No scenes match the selected pain points. Try a different combination.
        </p>
      ) : (
        <>
          <p
            className="text-sm text-muted-foreground mb-4"
            style={{ fontFamily: "var(--font-lato)" }}
          >
            {scenes.length} scene{scenes.length !== 1 ? "s" : ""} recommended — run them in order for a cohesive story.
          </p>
          <div className="space-y-3">
            {scenes.map((scene, i) => (
              <SceneCard key={scene.id} scene={scene} index={i + 1} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
