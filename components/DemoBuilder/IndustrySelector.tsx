import { INDUSTRIES, Industry } from "@/lib/demoData";
import { Card, CardContent } from "@/components/ui/card";

interface Props {
  selectedId: string | null;
  onSelect: (industryId: string) => void;
}

const INDUSTRY_ICONS: Record<string, string> = {
  manufacturing: "⚙️",
  energy: "⚡",
  automotive: "🚗",
  pharma: "🧪",
  oilandgas: "🛢️",
  chemical: "⚗️",
};

export function IndustrySelector({ selectedId, onSelect }: Props) {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-1" style={{ fontFamily: "var(--font-cabin)" }}>
        Select Customer Industry
      </h2>
      <p className="text-sm text-muted-foreground mb-5" style={{ fontFamily: "var(--font-lato)" }}>
        Choose the industry that best matches your customer. This tailors the pain points and demo scenes to the most relevant options.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {INDUSTRIES.map((industry: Industry) => {
          const isSelected = selectedId === industry.id;
          return (
            <Card
              key={industry.id}
              onClick={() => onSelect(industry.id)}
              className={`cursor-pointer transition-all duration-150 border-2 ${
                isSelected
                  ? "border-[#293E40] bg-[#293E40]/5 shadow-sm"
                  : "border-transparent hover:border-[#81B5A1] hover:shadow-sm"
              }`}
            >
              <CardContent className="pt-4 pb-4 flex items-start gap-3">
                <span className="text-2xl leading-none mt-0.5 shrink-0" aria-hidden="true">
                  {INDUSTRY_ICONS[industry.id]}
                </span>
                <div>
                  <p
                    className="font-semibold text-sm"
                    style={{ fontFamily: "var(--font-cabin)" }}
                  >
                    {industry.name}
                  </p>
                  <p
                    className="text-xs text-muted-foreground mt-0.5 leading-snug"
                    style={{ fontFamily: "var(--font-lato)" }}
                  >
                    {industry.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
