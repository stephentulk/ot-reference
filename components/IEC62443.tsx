"use client";

import { IEC_REQUIREMENTS, IECRequirement } from "@/lib/data";
import { Highlight } from "@/lib/highlight";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const FR_COLORS: Record<number, string> = {
  1: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  2: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  3: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  4: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  5: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200",
  6: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  7: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
};

function matches(req: IECRequirement, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    req.name.toLowerCase().includes(q) ||
    req.code.toLowerCase().includes(q) ||
    req.description.toLowerCase().includes(q) ||
    req.snRelevance.toLowerCase().includes(q) ||
    `fr ${req.fr}`.includes(q) ||
    `fr${req.fr}`.includes(q)
  );
}

interface Props {
  query: string;
  onResultCount?: (n: number) => void;
}

export function IEC62443({ query, onResultCount }: Props) {
  const filtered = IEC_REQUIREMENTS.filter((r) => matches(r, query));
  if (onResultCount) onResultCount(filtered.length);

  return (
    <section id="iec62443" className="scroll-mt-20">
      <h2 className="text-2xl font-bold mb-1">IEC 62443 Foundational Requirements</h2>
      <p className="text-muted-foreground text-sm mb-4">
        The 7 FRs define the security requirements for Industrial Automation and Control Systems (IACS).
      </p>

      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground italic">No matching requirements.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((req) => (
            <Card key={req.fr}>
              <CardHeader className="pb-2">
                <div className="flex items-start gap-3">
                  <span
                    className={`shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${FR_COLORS[req.fr]}`}
                  >
                    FR{req.fr}
                  </span>
                  <div>
                    <Badge variant="outline" className="mb-1 text-xs">
                      <Highlight text={req.code} query={query} />
                    </Badge>
                    <CardTitle className="text-base leading-tight">
                      <Highlight text={req.name} query={query} />
                    </CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  <Highlight text={req.description} query={query} />
                </p>
                <div className="rounded-md bg-muted px-3 py-2 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">SN relevance: </span>
                  <Highlight text={req.snRelevance} query={query} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
