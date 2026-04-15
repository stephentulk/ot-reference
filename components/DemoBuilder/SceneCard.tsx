import { DemoScene } from "@/lib/demoData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Props {
  scene: DemoScene;
  index: number;
}

export function SceneCard({ scene, index }: Props) {
  return (
    <Card className="border-l-4 border-l-[#81B5A1] shadow-sm">
      <CardHeader className="pb-2">
        <div className="flex items-start gap-3">
          <span
            className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-[#293E40] text-white text-sm font-bold"
            style={{ fontFamily: "var(--font-cabin)" }}
          >
            {index}
          </span>
          <div className="flex-1 min-w-0">
            <CardTitle
              className="text-base leading-snug"
              style={{ fontFamily: "var(--font-cabin)" }}
            >
              {scene.title}
            </CardTitle>
            <p
              className="text-xs text-muted-foreground mt-1 leading-snug"
              style={{ fontFamily: "var(--font-lato)" }}
            >
              {scene.description}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2 ml-11">
          {scene.products.map((product) => (
            <Badge
              key={product}
              className="text-xs bg-[#293E40] text-white hover:bg-[#293E40]/90"
              style={{ fontFamily: "var(--font-lato)" }}
            >
              {product}
            </Badge>
          ))}
        </div>
      </CardHeader>
      <CardContent className="ml-11 pt-0">
        <p
          className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2"
          style={{ fontFamily: "var(--font-cabin)" }}
        >
          Talking Points
        </p>
        <ul className="space-y-1.5">
          {scene.talkingPoints.map((point, i) => (
            <li key={i} className="text-sm flex items-start gap-2">
              <span className="text-[#81B5A1] font-bold mt-0.5 shrink-0">›</span>
              <span style={{ fontFamily: "var(--font-lato)" }}>{point}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
