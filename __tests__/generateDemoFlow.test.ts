import { generateDemoFlow, DemoFlowScene } from "@/lib/generateDemoFlow";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function totalDuration(scenes: DemoFlowScene[]): number {
  return scenes.reduce((sum, s) => sum + s.duration_minutes, 0);
}

function hasItOtCollaborationScene(scenes: DemoFlowScene[]): boolean {
  return scenes.some((s) => s.showsItOtCollaboration === true);
}

// ─── Return shape ─────────────────────────────────────────────────────────────

describe("return shape", () => {
  it("returns an array", () => {
    const result = generateDemoFlow("manufacturing", ["OT visibility gap"]);
    expect(Array.isArray(result)).toBe(true);
  });

  it("each scene has all required fields", () => {
    const result = generateDemoFlow("manufacturing", ["OT visibility gap"]);
    expect(result.length).toBeGreaterThan(0);
    for (const scene of result) {
      expect(typeof scene.title).toBe("string");
      expect(typeof scene.persona).toBe("string");
      expect(Array.isArray(scene.products)).toBe(true);
      expect(Array.isArray(scene.talking_points)).toBe(true);
      expect(typeof scene.duration_minutes).toBe("number");
      expect(scene.duration_minutes).toBeGreaterThan(0);
      expect(scene.talking_points.length).toBeGreaterThan(0);
      expect(scene.products.length).toBeGreaterThan(0);
    }
  });

  it("returns scenes in ascending order by order weight", () => {
    const result = generateDemoFlow("energy", ["compliance pressure", "threat detection"]);
    for (let i = 1; i < result.length; i++) {
      expect(result[i].order).toBeGreaterThanOrEqual(result[i - 1].order);
    }
  });
});

// ─── Industry + pain point routing ───────────────────────────────────────────

describe("scene routing rules", () => {
  it("Manufacturing + 'OT visibility gap' includes an OT Discovery scene", () => {
    const result = generateDemoFlow("manufacturing", ["OT visibility gap"]);
    const hasDiscovery = result.some((s) =>
      s.title.toLowerCase().includes("discovery") ||
      s.title.toLowerCase().includes("asset")
    );
    expect(hasDiscovery).toBe(true);
  });

  it("Energy + 'compliance pressure' includes an IRM/GRC scene", () => {
    const result = generateDemoFlow("energy", ["compliance pressure"]);
    const hasIrm = result.some(
      (s) =>
        s.title.toLowerCase().includes("compliance") ||
        s.title.toLowerCase().includes("risk management") ||
        s.products.some((p) =>
          p.toLowerCase().includes("grc") ||
          p.toLowerCase().includes("risk management") ||
          p.toLowerCase().includes("integrated risk")
        )
    );
    expect(hasIrm).toBe(true);
  });
});

// ─── Duration constraint ──────────────────────────────────────────────────────

describe("duration constraint", () => {
  it("total duration does not exceed 45 minutes for a single pain point", () => {
    const result = generateDemoFlow("manufacturing", ["OT visibility gap"]);
    expect(totalDuration(result)).toBeLessThanOrEqual(45);
  });

  it("total duration does not exceed 45 minutes for multiple pain points", () => {
    const result = generateDemoFlow("energy", [
      "compliance pressure",
      "threat detection",
      "incident response",
    ]);
    expect(totalDuration(result)).toBeLessThanOrEqual(45);
  });

  it("total duration does not exceed 45 minutes for oil & gas", () => {
    const result = generateDemoFlow("oilandgas", [
      "OT visibility gap",
      "safety system integrity",
    ]);
    expect(totalDuration(result)).toBeLessThanOrEqual(45);
  });
});

// ─── IT/OT collaboration ──────────────────────────────────────────────────────

describe("IT/OT collaboration", () => {
  it("at least one scene shows IT/OT collaboration for manufacturing", () => {
    const result = generateDemoFlow("manufacturing", ["OT visibility gap"]);
    expect(hasItOtCollaborationScene(result)).toBe(true);
  });

  it("at least one scene shows IT/OT collaboration for energy", () => {
    const result = generateDemoFlow("energy", ["compliance pressure"]);
    expect(hasItOtCollaborationScene(result)).toBe(true);
  });

  it("at least one scene shows IT/OT collaboration for chemical", () => {
    const result = generateDemoFlow("chemical", ["OT visibility gap", "safety system integrity"]);
    expect(hasItOtCollaborationScene(result)).toBe(true);
  });
});

// ─── Edge cases ───────────────────────────────────────────────────────────────

describe("edge cases", () => {
  it("returns empty array for unknown industry", () => {
    const result = generateDemoFlow("unknown-industry", ["OT visibility gap"]);
    expect(result).toEqual([]);
  });

  it("returns empty array for empty pain points", () => {
    const result = generateDemoFlow("manufacturing", []);
    expect(result).toEqual([]);
  });

  it("handles unknown pain points gracefully without throwing", () => {
    expect(() =>
      generateDemoFlow("manufacturing", ["nonexistent pain point"])
    ).not.toThrow();
  });
});
