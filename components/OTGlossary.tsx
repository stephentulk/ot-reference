"use client";

import { GLOSSARY_TERMS, GlossaryTerm } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const CATEGORY_COLORS: Record<GlossaryTerm["category"], string> = {
  device: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  protocol: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  system: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  concept: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
  standard: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};

const LEVEL_HEX: Record<number, string> = {
  0: "#16a34a",
  1: "#f97316",
  2: "#fb923c",
  3: "#9333ea",
  4: "#2563eb",
  5: "#3b82f6",
};

function formatLevel(level: number | number[]): string {
  if (Array.isArray(level)) return level.map((l) => `L${l}`).join(" / ");
  return `L${level}`;
}

function levelNumbers(level: number | number[]): number[] {
  return Array.isArray(level) ? level : [level];
}

function matches(term: GlossaryTerm, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  const levels = term.purdueLevel !== undefined ? levelNumbers(term.purdueLevel) : [];
  return (
    term.term.toLowerCase().includes(q) ||
    (term.fullName?.toLowerCase().includes(q) ?? false) ||
    term.definition.toLowerCase().includes(q) ||
    term.category.toLowerCase().includes(q) ||
    levels.some(
      (l) =>
        `level ${l}`.includes(q) ||
        `l${l}` === q ||
        String(l) === q
    )
  );
}

interface Props {
  query: string;
  onResultCount?: (n: number) => void;
}

export function OTGlossary({ query, onResultCount }: Props) {
  const sorted = [...GLOSSARY_TERMS].sort((a, b) => a.term.localeCompare(b.term));
  const filtered = sorted.filter((t) => matches(t, query));
  if (onResultCount) onResultCount(filtered.length);

  return (
    <section id="glossary" className="scroll-mt-20">
      <h2 className="text-2xl font-bold mb-1">OT Terminology Glossary</h2>
      <p className="text-muted-foreground text-sm mb-4">
        Key terms for OT solution consultants — devices, protocols, systems, and concepts.
      </p>

      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground italic">No matching terms.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((term) => {
            const levels =
              term.purdueLevel !== undefined
                ? levelNumbers(term.purdueLevel)
                : [];

            return (
              <Card key={term.term}>
                <CardHeader className="pb-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <CardTitle className="text-base">{term.term}</CardTitle>
                      {term.fullName && (
                        <p className="text-xs text-muted-foreground mt-0.5 truncate">
                          {term.fullName}
                        </p>
                      )}
                    </div>
                    <Badge
                      variant="secondary"
                      className={`shrink-0 text-xs ${CATEGORY_COLORS[term.category]}`}
                    >
                      {term.category}
                    </Badge>
                  </div>

                  {/* Purdue level badge(s) */}
                  {levels.length > 0 && (
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <span className="text-xs text-muted-foreground">Purdue:</span>
                      <div className="flex gap-1">
                        {levels.map((l) => (
                          <span
                            key={l}
                            className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold text-white"
                            style={{ backgroundColor: LEVEL_HEX[l] }}
                            title={`Purdue Level ${l}`}
                          >
                            L{l}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{term.definition}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
}
