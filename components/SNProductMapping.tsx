"use client";

import { SN_MAPPINGS, SNMapping } from "@/lib/data";
import { Highlight } from "@/lib/highlight";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function matches(mapping: SNMapping, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    mapping.challenge.toLowerCase().includes(q) ||
    mapping.description.toLowerCase().includes(q) ||
    mapping.snProduct.toLowerCase().includes(q) ||
    mapping.snModule.toLowerCase().includes(q) ||
    mapping.tags.some((t) => t.toLowerCase().includes(q))
  );
}

interface Props {
  query: string;
  onResultCount?: (n: number) => void;
}

export function SNProductMapping({ query, onResultCount }: Props) {
  const filtered = SN_MAPPINGS.filter((m) => matches(m, query));
  if (onResultCount) onResultCount(filtered.length);

  return (
    <section id="servicenow" className="scroll-mt-20">
      <h2 className="text-2xl font-bold mb-1">ServiceNow OT Product Mapping</h2>
      <p className="text-muted-foreground text-sm mb-4">
        Which ServiceNow capability addresses which OT operational challenge.
      </p>

      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground italic">No matching mappings.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((mapping) => (
            <Card key={mapping.challenge} className="border-l-4 border-l-[#81b5a1]">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">
                  <Highlight text={mapping.challenge} query={query} />
                </CardTitle>
                <div className="flex flex-wrap gap-1 mt-1">
                  <Badge className="text-xs bg-[#293e40] text-white hover:bg-[#293e40]/90">
                    <Highlight text={mapping.snProduct} query={query} />
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    <Highlight text={mapping.snModule} query={query} />
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  <Highlight text={mapping.description} query={query} />
                </p>
                <div className="flex flex-wrap gap-1">
                  {mapping.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs font-normal">
                      <Highlight text={tag} query={query} />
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
