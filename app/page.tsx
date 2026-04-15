"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { SearchBar } from "@/components/SearchBar";
import { PurdueModel } from "@/components/PurdueModel";
import { IEC62443 } from "@/components/IEC62443";
import { OTGlossary } from "@/components/OTGlossary";
import { SNProductMapping } from "@/components/SNProductMapping";

const NAV_LINKS = [
  { href: "#purdue", label: "Purdue Model" },
  { href: "#iec62443", label: "IEC 62443" },
  { href: "#glossary", label: "Glossary" },
  { href: "#servicenow", label: "ServiceNow" },
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [counts, setCounts] = useState({ purdue: 6, iec: 7, glossary: 20, sn: 10 });

  const setPurdue = useCallback((n: number) => setCounts((c) => ({ ...c, purdue: n })), []);
  const setIec = useCallback((n: number) => setCounts((c) => ({ ...c, iec: n })), []);
  const setGlossary = useCallback((n: number) => setCounts((c) => ({ ...c, glossary: n })), []);
  const setSn = useCallback((n: number) => setCounts((c) => ({ ...c, sn: n })), []);

  const totalResults = counts.purdue + counts.iec + counts.glossary + counts.sn;

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky header */}
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#293e40] text-white text-sm font-bold">
              OT
            </div>
            <h1 className="text-lg font-semibold leading-none">OT Reference</h1>
          </div>
          <nav className="hidden sm:flex items-center gap-4 text-sm text-muted-foreground">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/demo-builder"
              className="hover:text-foreground transition-colors font-medium text-[#81B5A1]"
            >
              Demo Builder
            </Link>
          </nav>
          <div className="sm:ml-auto">
            <SearchBar query={query} onChange={setQuery} resultCount={totalResults} />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-12">
        <div className="text-center pb-4">
          <h2 className="text-3xl font-bold tracking-tight">OT Solution Consultant</h2>
          <p className="text-muted-foreground mt-2">
            Quick reference for Purdue Model, IEC 62443, OT terminology, and ServiceNow OT capabilities.
          </p>
        </div>

        <PurdueModel query={query} onResultCount={setPurdue} />
        <IEC62443 query={query} onResultCount={setIec} />
        <OTGlossary query={query} onResultCount={setGlossary} />
        <SNProductMapping query={query} onResultCount={setSn} />
      </main>

      <footer className="border-t mt-16 py-6 text-center text-xs text-muted-foreground">
        OT Reference · Internal tool for Solution Consultants
      </footer>
    </div>
  );
}
