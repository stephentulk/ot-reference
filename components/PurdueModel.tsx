"use client";

import { PURDUE_LEVELS, PurdueLevel } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ZONE_COLORS: Record<PurdueLevel["zone"], string> = {
  enterprise: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  dmz: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  operations: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  control: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  field: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};

// Hex values used for both the badge bg and the diagram bars
const LEVEL_HEX: Record<number, string> = {
  0: "#16a34a",
  1: "#f97316",
  2: "#fb923c",
  3: "#9333ea",
  4: "#2563eb",
  5: "#3b82f6",
};

const LEVEL_BG_CLASS: Record<number, string> = {
  0: "bg-green-600",
  1: "bg-orange-500",
  2: "bg-orange-400",
  3: "bg-purple-600",
  4: "bg-blue-600",
  5: "bg-blue-500",
};

function matches(level: PurdueLevel, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    level.name.toLowerCase().includes(q) ||
    level.description.toLowerCase().includes(q) ||
    level.examples.some((e) => e.toLowerCase().includes(q)) ||
    level.zone.toLowerCase().includes(q) ||
    `level ${level.level}`.includes(q) ||
    String(level.level) === q
  );
}

// ─── Stacked diagram ─────────────────────────────────────────────────────────

function PurdueDiagram({ matchedLevels }: { matchedLevels: Set<number> }) {
  const isFiltering = matchedLevels.size < PURDUE_LEVELS.length;

  return (
    <div className="rounded-lg border bg-card p-4 mb-6">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
        Architecture Overview
      </p>

      {/* Render levels 5 → 0 (top of stack = enterprise, bottom = field) */}
      <div className="flex flex-col gap-1">
        {[...PURDUE_LEVELS].reverse().map((level, idx, arr) => {
          const isMatch = !isFiltering || matchedLevels.has(level.level);
          const showBoundary = level.level === 3; // boundary sits below L4, above L3

          return (
            <div key={level.level}>
              {/* IT/OT boundary line between level 4 and level 3 */}
              {showBoundary && (
                <div className="flex items-center gap-2 my-1.5">
                  <div className="flex-1 border-t-2 border-dashed border-muted-foreground/40" />
                  <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap px-1">
                    IT / OT Boundary
                  </span>
                  <div className="flex-1 border-t-2 border-dashed border-muted-foreground/40" />
                </div>
              )}

              <div
                className="flex items-center gap-3 rounded-md px-3 py-2 transition-opacity"
                style={{
                  backgroundColor: isMatch
                    ? `${LEVEL_HEX[level.level]}18`
                    : undefined,
                  borderLeft: `4px solid ${isMatch ? LEVEL_HEX[level.level] : "#e5e7eb"}`,
                  opacity: isMatch ? 1 : 0.35,
                }}
              >
                {/* Level badge */}
                <span
                  className={`shrink-0 inline-flex h-6 w-6 items-center justify-center rounded-full text-white text-xs font-bold ${
                    isMatch ? LEVEL_BG_CLASS[level.level] : "bg-muted-foreground/30"
                  }`}
                >
                  {level.level}
                </span>

                {/* Name + zone */}
                <div className="flex flex-1 items-center gap-2 min-w-0">
                  <span className="text-sm font-medium truncate">{level.name}</span>
                  <Badge
                    variant="secondary"
                    className={`hidden sm:inline-flex shrink-0 text-xs ${
                      isMatch ? ZONE_COLORS[level.zone] : ""
                    }`}
                  >
                    {level.zone}
                  </Badge>
                </div>

                {/* Key examples — show first 3, truncate */}
                <div className="hidden md:flex gap-1 shrink-0">
                  {level.examples.slice(0, 3).map((ex) => (
                    <Badge
                      key={ex}
                      variant="outline"
                      className="text-xs font-normal"
                    >
                      {ex.replace(/ \(.*?\)/, "")}
                    </Badge>
                  ))}
                  {level.examples.length > 3 && (
                    <span className="text-xs text-muted-foreground self-center">
                      +{level.examples.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main section ─────────────────────────────────────────────────────────────

interface Props {
  query: string;
  onResultCount?: (n: number) => void;
}

export function PurdueModel({ query, onResultCount }: Props) {
  const filtered = PURDUE_LEVELS.filter((l) => matches(l, query));
  if (onResultCount) onResultCount(filtered.length);

  const matchedLevels = new Set(filtered.map((l) => l.level));

  return (
    <section id="purdue" className="scroll-mt-20">
      <h2 className="text-2xl font-bold mb-1">Purdue Model</h2>
      <p className="text-muted-foreground text-sm mb-4">
        Reference architecture for industrial control system network segmentation (ISA-95 / IEC 62443).
      </p>

      <PurdueDiagram matchedLevels={matchedLevels} />

      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground italic">No matching levels.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((level) => (
            <Card
              key={level.level}
              className="border-l-4"
              style={{ borderLeftColor: LEVEL_HEX[level.level] }}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-white text-sm font-bold ${LEVEL_BG_CLASS[level.level]}`}
                  >
                    {level.level}
                  </span>
                  <CardTitle className="text-base">{level.name}</CardTitle>
                </div>
                <Badge
                  variant="secondary"
                  className={`w-fit text-xs ${ZONE_COLORS[level.zone]}`}
                >
                  {level.zone}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground">{level.description}</p>
                <div className="flex flex-wrap gap-1">
                  {level.examples.map((ex) => (
                    <Badge key={ex} variant="outline" className="text-xs font-normal">
                      {ex}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
