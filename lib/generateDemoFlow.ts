// ─── generateDemoFlow ─────────────────────────────────────────────────────────
// Pure function: given an industry ID and an array of pain point labels,
// returns an ordered array of demo scenes capped at 45 minutes total.

export interface DemoFlowScene {
  id: string;
  title: string;
  persona: string;
  products: string[];
  talking_points: string[];
  duration_minutes: number;
  order: number;
  /** True when this scene explicitly demonstrates IT/OT team collaboration. */
  showsItOtCollaboration: boolean;
  /** Industry IDs this scene is relevant to. Empty = all industries. */
  industryIds: string[];
  /** Pain point labels (lowercase) this scene addresses. */
  painPointLabels: string[];
}

// ─── Scene catalogue ──────────────────────────────────────────────────────────

const SCENES: DemoFlowScene[] = [
  {
    id: "asset-discovery",
    title: "OT Asset Discovery & CMDB Population",
    persona: "OT Security Manager",
    products: ["OT Management (Nuvolo)", "CMDB"],
    talking_points: [
      "Passive discovery doesn't risk disrupting live OT processes",
      "Assets auto-classified by Purdue level and network zone",
      "Relationship mapping shows which PLC controls which process segment",
      "CMDB becomes the single source of truth for all OT risk decisions",
    ],
    duration_minutes: 10,
    order: 10,
    showsItOtCollaboration: true,
    industryIds: [],
    painPointLabels: ["ot visibility gap", "asset visibility", "it/ot convergence"],
  },
  {
    id: "remote-access-governance",
    title: "Secure Remote Access Governance",
    persona: "OT Operations Manager",
    products: ["Governance, Risk & Compliance (GRC)", "Change Management"],
    talking_points: [
      "Vendor access request with automated approval routing",
      "Time-limited, role-scoped grants — no standing privileges",
      "Full audit trail: every session logged with who, what, and when",
      "Maps directly to IEC 62443 FR-2 Use Control",
    ],
    duration_minutes: 8,
    order: 15,
    showsItOtCollaboration: true,
    industryIds: ["manufacturing", "energy", "automotive", "oilandgas", "chemical"],
    painPointLabels: ["remote access risk", "insecure remote access", "it/ot convergence"],
  },
  {
    id: "vulnerability-triage",
    title: "OT Vulnerability Triage & Prioritization",
    persona: "OT Security Analyst",
    products: ["Vulnerability Response"],
    talking_points: [
      "CVE ingestion from ICS-CERT advisories — no active scanning needed",
      "Asset-matching surfaces exactly which PLCs in the environment are affected",
      "Risk-based prioritization factors in exploitability and process criticality",
      "Remediation workflow assigns ownership with OT-appropriate SLA targets",
    ],
    duration_minutes: 10,
    order: 20,
    showsItOtCollaboration: false,
    industryIds: [],
    painPointLabels: [
      "vulnerability exposure",
      "unmanaged ot vulnerability",
      "patch lifecycle",
      "ot visibility gap",
    ],
  },
  {
    id: "change-management",
    title: "OT Change Management Workflow",
    persona: "Plant Engineer",
    products: ["Change Management"],
    talking_points: [
      "OT change request captures affected assets, change window, and rollback plan",
      "CAB routing includes OT operations and safety stakeholders as mandatory reviewers",
      "Conflict detection flags changes that overlap with production schedules",
      "Post-change verification task auto-created and linked to the change record",
    ],
    duration_minutes: 8,
    order: 25,
    showsItOtCollaboration: true,
    industryIds: ["manufacturing", "energy", "pharma", "oilandgas", "chemical"],
    painPointLabels: [
      "change control",
      "uncontrolled ot change",
      "compliance pressure",
      "safety system integrity",
    ],
  },
  {
    id: "threat-detection",
    title: "OT Threat Detection & SOC Integration",
    persona: "IT Security Operations Lead",
    products: ["Security Operations", "SIEM integrations"],
    talking_points: [
      "Alert flow from Claroty/Dragos/Nozomi ingested directly into Security Incident Response",
      "Automatic asset enrichment links each alert to the CMDB OT asset record",
      "OT-aware triage adjusts severity for process criticality and zone",
      "Escalation path bridges IT SOC analysts with OT operations staff",
    ],
    duration_minutes: 10,
    order: 35,
    showsItOtCollaboration: true,
    industryIds: [],
    painPointLabels: [
      "threat detection",
      "insufficient ot threat detection",
      "incident response",
      "it/ot convergence",
    ],
  },
  {
    id: "incident-response",
    title: "OT Security Incident Response",
    persona: "IT/OT Incident Commander",
    products: ["Security Incident Response"],
    talking_points: [
      "OT anomaly alert auto-populates the incident record with enriched context",
      "OT-specific playbook: containment steps that avoid disrupting production",
      "Cross-team tasks assign IT SecOps, OT engineering, and plant management",
      "Post-incident review captures lessons learned and updates the CMDB",
    ],
    duration_minutes: 10,
    order: 40,
    showsItOtCollaboration: true,
    industryIds: [],
    painPointLabels: [
      "incident response",
      "slow or siloed incident response",
      "threat detection",
      "safety system integrity",
    ],
  },
  {
    id: "it-ot-visibility",
    title: "IT/OT Convergence Visibility",
    persona: "IT Operations Manager",
    products: ["ITOM Health / Event Management"],
    talking_points: [
      "Unified topology map spans IT infrastructure and OT network segments",
      "Event correlation flags IT network events impacting OT process availability",
      "Service impact analysis shows which production line is at risk",
      "Alert noise reduction: 500 raw events reduced to 3 actionable situations",
    ],
    duration_minutes: 8,
    order: 45,
    showsItOtCollaboration: true,
    industryIds: [],
    painPointLabels: [
      "it/ot convergence",
      "it/ot network convergence",
      "threat detection",
      "ot visibility gap",
    ],
  },
  {
    id: "compliance-tracking",
    title: "IEC 62443 / NERC CIP Compliance Tracking",
    persona: "Compliance Officer",
    products: ["Governance, Risk & Compliance (GRC)"],
    talking_points: [
      "Control framework mapped to IEC 62443 FR 1–7 with live compliance status",
      "Evidence collection links controls to CMDB records and change tickets",
      "Gap assessment auto-generates remediation tasks for unmet controls",
      "Audit report export ready for internal auditors or external assessors",
    ],
    duration_minutes: 10,
    order: 50,
    showsItOtCollaboration: false,
    industryIds: ["energy", "pharma", "oilandgas", "chemical"],
    painPointLabels: [
      "compliance pressure",
      "regulatory compliance",
      "compliance gaps",
      "audit evidence",
    ],
  },
  {
    id: "risk-quantification",
    title: "OT Risk Quantification & Business Impact",
    persona: "CISO / VP of Operations",
    products: ["Risk Management (Integrated Risk)"],
    talking_points: [
      "Risk scoring beyond CVSS — factors in process criticality and zone",
      "Financial impact modeling quantifies the cost of a process shutdown",
      "Risk register with heat map view gives an executive-ready posture snapshot",
      "Remediation decisions justified by risk reduction value",
    ],
    duration_minutes: 8,
    order: 55,
    showsItOtCollaboration: false,
    industryIds: ["energy", "pharma", "oilandgas", "chemical"],
    painPointLabels: [
      "compliance pressure",
      "regulatory compliance",
      "safety system integrity",
      "hse risk",
    ],
  },
];

// ─── Valid industries ─────────────────────────────────────────────────────────

const VALID_INDUSTRIES = new Set([
  "manufacturing",
  "energy",
  "automotive",
  "pharma",
  "oilandgas",
  "chemical",
]);

// ─── Mandatory scene rules ────────────────────────────────────────────────────
// Each rule: if the industry matches AND any pain point label matches,
// ensure the given scene ID is always included in the output.

interface MandatoryRule {
  industryId: string;
  painPointMatch: string; // substring matched against lowercased pain point labels
  sceneId: string;
}

const MANDATORY_RULES: MandatoryRule[] = [
  {
    industryId: "manufacturing",
    painPointMatch: "ot visibility gap",
    sceneId: "asset-discovery",
  },
  {
    industryId: "energy",
    painPointMatch: "compliance pressure",
    sceneId: "compliance-tracking",
  },
];

// ─── Core function ────────────────────────────────────────────────────────────

const MAX_DURATION = 45;

export function generateDemoFlow(
  industry: string,
  painPoints: string[]
): DemoFlowScene[] {
  // Guard: unknown industry or no pain points
  if (!VALID_INDUSTRIES.has(industry) || painPoints.length === 0) {
    return [];
  }

  const normalizedPainPoints = painPoints.map((p) => p.toLowerCase());

  // Step 1: filter scenes relevant to this industry + pain points
  const relevant = SCENES.filter((scene) => {
    const industryMatch =
      scene.industryIds.length === 0 || scene.industryIds.includes(industry);
    const painPointMatch = scene.painPointLabels.some((label) =>
      normalizedPainPoints.some(
        (input) => input.includes(label) || label.includes(input)
      )
    );
    return industryMatch && painPointMatch;
  });

  // Step 2: apply mandatory rules — ensure required scenes are present
  const resultIds = new Set(relevant.map((s) => s.id));
  for (const rule of MANDATORY_RULES) {
    if (
      rule.industryId === industry &&
      normalizedPainPoints.some((p) => p.includes(rule.painPointMatch))
    ) {
      resultIds.add(rule.sceneId);
    }
  }

  // Step 3: ensure at least one IT/OT collaboration scene is included
  const candidateScenes = SCENES.filter((s) => resultIds.has(s.id));
  const hasCollaboration = candidateScenes.some((s) => s.showsItOtCollaboration);
  if (!hasCollaboration) {
    // Add the highest-priority collaboration scene valid for this industry
    const fallback = SCENES.find(
      (s) =>
        s.showsItOtCollaboration &&
        (s.industryIds.length === 0 || s.industryIds.includes(industry)) &&
        !resultIds.has(s.id)
    );
    if (fallback) resultIds.add(fallback.id);
  }

  // Step 4: sort by order weight
  let ordered = SCENES.filter((s) => resultIds.has(s.id)).sort(
    (a, b) => a.order - b.order
  );

  // Step 5: enforce 45-minute cap — drop lowest-priority scenes from the end
  // Always protect mandatory scenes and the IT/OT collaboration scene
  const mandatoryIds = new Set<string>();
  for (const rule of MANDATORY_RULES) {
    if (
      rule.industryId === industry &&
      normalizedPainPoints.some((p) => p.includes(rule.painPointMatch))
    ) {
      mandatoryIds.add(rule.sceneId);
    }
  }
  // Protect the first IT/OT collaboration scene
  const firstCollab = ordered.find((s) => s.showsItOtCollaboration);
  if (firstCollab) mandatoryIds.add(firstCollab.id);

  let total = ordered.reduce((sum, s) => sum + s.duration_minutes, 0);
  while (total > MAX_DURATION) {
    // Remove the last non-mandatory scene
    const dropIndex = [...ordered]
      .reverse()
      .findIndex((s) => !mandatoryIds.has(s.id));
    if (dropIndex === -1) break; // all remaining are mandatory — stop trimming
    const actualIndex = ordered.length - 1 - dropIndex;
    total -= ordered[actualIndex].duration_minutes;
    ordered = [
      ...ordered.slice(0, actualIndex),
      ...ordered.slice(actualIndex + 1),
    ];
  }

  return ordered;
}
