// ─── Demo Scenario Builder Data ──────────────────────────────────────────────

export interface Industry {
  id: string;
  name: string;
  description: string;
}

export interface PainPoint {
  id: string;
  industryIds: string[];
  label: string;
  description: string;
}

export interface DemoScene {
  id: string;
  title: string;
  description: string;
  products: string[];
  talkingPoints: string[];
  painPointIds: string[];
  /** Industries where this scene is most relevant. Empty array = relevant to all industries. */
  industryIds: string[];
  /** Sort weight for flow sequencing — lower numbers appear earlier. */
  order: number;
}

// ─── Industries ───────────────────────────────────────────────────────────────

export const INDUSTRIES: Industry[] = [
  {
    id: "manufacturing",
    name: "Manufacturing",
    description: "Discrete and process manufacturing — assembly lines, robotics, PLCs",
  },
  {
    id: "energy",
    name: "Energy & Utilities",
    description: "Power generation, transmission, and distribution — SCADA-heavy, NERC CIP regulated",
  },
  {
    id: "automotive",
    name: "Automotive",
    description: "Vehicle assembly and parts — high-speed production, just-in-time supply chains",
  },
  {
    id: "pharma",
    name: "Pharma & Life Sciences",
    description: "Drug manufacturing and medical devices — FDA-regulated, GMP-controlled environments",
  },
  {
    id: "oilandgas",
    name: "Oil & Gas",
    description: "Upstream/downstream operations, pipelines, refineries — HSE-critical, highly distributed OT",
  },
  {
    id: "chemical",
    name: "Chemical",
    description: "Process industries with hazardous materials — IEC 62443, OSHA PSM, and EPA RMP compliance",
  },
];

// ─── Pain Points ──────────────────────────────────────────────────────────────

export const PAIN_POINTS: PainPoint[] = [
  {
    id: "asset-visibility",
    industryIds: ["manufacturing", "energy", "automotive", "pharma", "oilandgas", "chemical"],
    label: "Lack of OT Asset Visibility",
    description: "No complete, accurate inventory of OT devices — PLCs, RTUs, HMIs, switches — making risk assessment impossible.",
  },
  {
    id: "vulnerability-exposure",
    industryIds: ["manufacturing", "energy", "automotive", "pharma", "oilandgas", "chemical"],
    label: "Unmanaged OT Vulnerability Exposure",
    description: "CVEs affecting OT firmware and software are known but untracked, with no clear ownership or remediation path.",
  },
  {
    id: "incident-response",
    industryIds: ["manufacturing", "energy", "automotive", "pharma", "oilandgas", "chemical"],
    label: "Slow or Siloed Incident Response",
    description: "OT security alerts are handled separately from IT SecOps, causing delayed response and poor coordination during incidents.",
  },
  {
    id: "it-ot-convergence",
    industryIds: ["manufacturing", "energy", "automotive", "pharma", "oilandgas", "chemical"],
    label: "IT/OT Network Convergence Risks",
    description: "As IT and OT networks connect, new attack paths open with limited visibility into cross-environment dependencies.",
  },
  {
    id: "threat-detection",
    industryIds: ["manufacturing", "energy", "automotive", "pharma", "oilandgas", "chemical"],
    label: "Insufficient OT Threat Detection",
    description: "OT-specific threat intel from Claroty, Dragos, or Nozomi is not integrated into a unified SOC workflow.",
  },
  {
    id: "production-downtime",
    industryIds: ["manufacturing", "automotive", "oilandgas", "chemical"],
    label: "Unplanned Production Downtime",
    description: "Reactive maintenance and poor asset health visibility lead to costly unplanned line or process stoppages.",
  },
  {
    id: "compliance-gaps",
    industryIds: ["energy", "pharma", "oilandgas", "chemical"],
    label: "Regulatory Compliance Gaps",
    description: "Difficulty tracking and evidencing compliance against NERC CIP, IEC 62443, FDA 21 CFR Part 11, OSHA PSM, or EPA RMP.",
  },
  {
    id: "safety-system-integrity",
    industryIds: ["energy", "pharma", "oilandgas", "chemical"],
    label: "Safety System Integrity Concerns",
    description: "Uncertainty about whether Safety Instrumented Systems (SIS) and BPCS remain properly segregated and uncompromised.",
  },
  {
    id: "remote-access-risk",
    industryIds: ["manufacturing", "energy", "automotive", "oilandgas", "chemical"],
    label: "Insecure Remote Access to OT",
    description: "Vendor and contractor remote sessions into OT environments lack proper controls, logging, or governance.",
  },
  {
    id: "change-control",
    industryIds: ["manufacturing", "energy", "pharma", "oilandgas", "chemical"],
    label: "Uncontrolled OT Change Management",
    description: "Firmware updates, logic changes, and network reconfigurations happen ad hoc with no formal approval workflow.",
  },
  {
    id: "patch-lifecycle",
    industryIds: ["manufacturing", "energy", "automotive", "oilandgas"],
    label: "OT Patch Lifecycle Management",
    description: "Vendor advisories pile up with no structured process to assess risk, schedule maintenance windows, and verify remediation.",
  },
  {
    id: "audit-evidence",
    industryIds: ["pharma", "energy", "chemical"],
    label: "Manual Audit Evidence Collection",
    description: "Compliance audits require gathering evidence manually from siloed systems, consuming weeks of engineering time.",
  },
  {
    id: "maintenance-efficiency",
    industryIds: ["manufacturing", "automotive", "pharma", "oilandgas", "chemical"],
    label: "Inefficient Maintenance Operations",
    description: "Work orders, parts requests, and PM schedules managed in spreadsheets or disconnected systems, slowing response times.",
  },
  {
    id: "supply-chain-risk",
    industryIds: ["manufacturing", "automotive", "pharma", "oilandgas", "chemical"],
    label: "OT Supply Chain & Vendor Risk",
    description: "Third-party hardware and software components in OT systems carry unassessed vendor risk and dependency on foreign supply chains.",
  },
  {
    id: "hse-risk",
    industryIds: ["oilandgas", "chemical", "energy"],
    label: "HSE & Process Safety Risk",
    description: "Cyber incidents impacting OT systems can trigger physical consequences — fires, spills, or uncontrolled releases — with HSE and regulatory implications.",
  },
  {
    id: "distributed-sites",
    industryIds: ["oilandgas", "energy", "chemical"],
    label: "Visibility Across Distributed Remote Sites",
    description: "Assets spread across pipelines, wellheads, substations, or remote plants have inconsistent security posture with no centralized visibility.",
  },
];

// ─── Demo Scenes ──────────────────────────────────────────────────────────────

export const DEMO_SCENES: DemoScene[] = [
  {
    id: "asset-discovery",
    title: "OT Asset Discovery & CMDB Population",
    description: "Show how passive OT network scanning (via Claroty or Nozomi integration) auto-populates the CMDB with OT device records, relationships, and firmware versions.",
    products: ["OT Management (Nuvolo)", "CMDB"],
    talkingPoints: [
      "Demonstrate passive discovery that doesn't risk disrupting live OT processes",
      "Show auto-classification of discovered assets by Purdue level and zone",
      "Highlight relationship mapping — which PLC controls which process segment",
      "Point out how CMDB becomes the single source of truth for OT risk decisions",
    ],
    painPointIds: ["asset-visibility", "it-ot-convergence", "distributed-sites"],
    industryIds: [],
    order: 10,
  },
  {
    id: "remote-access-governance",
    title: "Secure Remote Access Governance",
    description: "Demonstrate how vendor and contractor sessions into OT systems are governed through a request/approval workflow with full session logging.",
    products: ["Governance, Risk & Compliance (GRC)", "Change Management"],
    talkingPoints: [
      "Show the vendor access request form and automated approval routing",
      "Highlight time-limited, role-scoped access grants — no standing privileges",
      "Demonstrate the audit trail: every remote session logged with who, what, and when",
      "Connect to IEC 62443 FR-2 (Use Control) — show the compliance linkage",
    ],
    painPointIds: ["remote-access-risk", "it-ot-convergence", "change-control"],
    industryIds: ["manufacturing", "energy", "automotive", "oilandgas", "chemical"],
    order: 15,
  },
  {
    id: "vulnerability-triage",
    title: "OT Vulnerability Triage & Prioritization",
    description: "Walk through how CVEs from ICS-CERT advisories are ingested, matched to CMDB asset records, and risk-prioritized without requiring active scanning.",
    products: ["Vulnerability Response"],
    talkingPoints: [
      "Show CVE ingestion from ICS-CERT and vendor advisories — no active scanning needed",
      "Demonstrate asset-matching: which specific PLCs in their environment are affected",
      "Highlight risk-based prioritization: exploitability + criticality of the controlled process",
      "Show the remediation assignment workflow with OT-appropriate SLA targets",
    ],
    painPointIds: ["vulnerability-exposure", "patch-lifecycle", "asset-visibility"],
    industryIds: [],
    order: 20,
  },
  {
    id: "change-management",
    title: "OT Change Management Workflow",
    description: "Show a structured change approval process for firmware updates and logic changes, including risk assessment, maintenance window scheduling, and post-change verification.",
    products: ["Change Management"],
    talkingPoints: [
      "Demonstrate the OT change request form — captures affected assets, change window, and rollback plan",
      "Show CAB approval routing with OT operations and safety stakeholders as mandatory reviewers",
      "Highlight conflict detection — flags changes that overlap with production schedules",
      "Show post-change verification task auto-created and linked to the change record",
    ],
    painPointIds: ["change-control", "safety-system-integrity", "compliance-gaps"],
    industryIds: ["manufacturing", "energy", "pharma", "oilandgas", "chemical"],
    order: 25,
  },
  {
    id: "patch-lifecycle",
    title: "Patch Lifecycle & Maintenance Window Management",
    description: "Demonstrate end-to-end patch tracking from advisory intake through risk acceptance, maintenance window scheduling, and post-remediation confirmation.",
    products: ["Vulnerability Response", "Patch Management"],
    talkingPoints: [
      "Show the patch advisory queue — vendor bulletins imported and linked to affected OT assets",
      "Demonstrate risk acceptance workflow for patches that can't be applied immediately",
      "Walk through maintenance window scheduling integrated with production shift calendars",
      "Show the remediation verification step and automatic closure of the vulnerability record",
    ],
    painPointIds: ["patch-lifecycle", "vulnerability-exposure", "change-control"],
    industryIds: ["manufacturing", "energy", "automotive", "oilandgas"],
    order: 30,
  },
  {
    id: "threat-detection-integration",
    title: "OT Threat Detection & SOC Integration",
    description: "Show how alerts from OT-specific security tools (Claroty, Dragos, Nozomi) are ingested and triaged within a unified SecOps workflow.",
    products: ["Security Operations", "SIEM integrations"],
    talkingPoints: [
      "Demonstrate the inbound alert flow from Claroty/Dragos/Nozomi into Security Incident Response",
      "Show automatic asset enrichment — alert is immediately linked to the CMDB OT asset record",
      "Highlight OT-aware triage: severity adjusted for process criticality and zone",
      "Show the escalation path that bridges IT SOC analysts with OT operations staff",
    ],
    painPointIds: ["threat-detection", "incident-response", "it-ot-convergence"],
    industryIds: [],
    order: 35,
  },
  {
    id: "incident-response",
    title: "OT Security Incident Response",
    description: "Walk through a coordinated OT incident response playbook — from initial alert through containment, investigation, and recovery — bridging IT and OT teams.",
    products: ["Security Incident Response"],
    talkingPoints: [
      "Trigger an incident from an OT anomaly alert and show the auto-populated incident record",
      "Walk through the OT-specific playbook: containment steps that avoid disrupting production",
      "Show the cross-team task assignment — IT SecOps, OT engineering, and plant management all in one workflow",
      "Demonstrate post-incident review with lessons-learned capture and CMDB update",
    ],
    painPointIds: ["incident-response", "threat-detection", "safety-system-integrity"],
    industryIds: [],
    order: 40,
  },
  {
    id: "it-ot-visibility",
    title: "IT/OT Convergence Visibility",
    description: "Demonstrate unified operational visibility across converged IT/OT environments using ITOM event correlation and service dependency mapping.",
    products: ["ITOM Health / Event Management"],
    talkingPoints: [
      "Show the unified topology map spanning IT infrastructure and OT network segments",
      "Demonstrate event correlation — IT network event flagged as impacting OT process availability",
      "Highlight service impact analysis: which production line is at risk from this IT outage",
      "Show the alert noise reduction: 500 raw events reduced to 3 actionable situations",
    ],
    painPointIds: ["it-ot-convergence", "threat-detection", "asset-visibility"],
    industryIds: [],
    order: 45,
  },
  {
    id: "compliance-tracking",
    title: "IEC 62443 / NERC CIP Compliance Tracking",
    description: "Show how GRC maps controls to IEC 62443 foundational requirements or NERC CIP standards, tracks evidence, and generates audit-ready reports.",
    products: ["Governance, Risk & Compliance (GRC)"],
    talkingPoints: [
      "Show the control framework mapped to IEC 62443 FR 1–7 with current compliance status",
      "Demonstrate evidence collection workflow — controls linked to CMDB records and change tickets",
      "Walk through a gap assessment: controls not yet met with remediation tasks auto-generated",
      "Show the audit report export — ready for internal auditors or external assessors",
    ],
    painPointIds: ["compliance-gaps", "audit-evidence", "change-control"],
    industryIds: ["energy", "pharma", "oilandgas", "chemical"],
    order: 50,
  },
  {
    id: "fda-compliance",
    title: "FDA 21 CFR Part 11 & GMP Change Control",
    description: "Demonstrate how regulated pharma environments enforce electronic record requirements, validated change control, and Part 11-compliant audit trails.",
    products: ["Governance, Risk & Compliance (GRC)", "Change Management"],
    talkingPoints: [
      "Show electronic signatures on change records that meet 21 CFR Part 11 requirements",
      "Demonstrate the validated change process with mandatory QA review and deviation tracking",
      "Walk through an audit trail report — who approved what, when, with reason for change",
      "Show how deviation events auto-trigger CAPA (Corrective and Preventive Action) workflows",
    ],
    painPointIds: ["compliance-gaps", "audit-evidence", "change-control", "safety-system-integrity"],
    industryIds: ["pharma"],
    order: 52,
  },
  {
    id: "risk-quantification",
    title: "OT Risk Quantification & Business Impact",
    description: "Show how risk is quantified in business terms — production impact, safety exposure, regulatory penalties — to help prioritize remediation investment.",
    products: ["Risk Management (Integrated Risk)"],
    talkingPoints: [
      "Demonstrate risk scoring that goes beyond CVSS — factors in process criticality and zone",
      "Show financial impact modeling: what does a 4-hour process shutdown cost this facility?",
      "Walk through the risk register with heat map view — executive-ready risk posture snapshot",
      "Show how remediation decisions are justified by risk reduction value, not just technical severity",
    ],
    painPointIds: ["compliance-gaps", "vulnerability-exposure", "safety-system-integrity", "hse-risk"],
    industryIds: ["energy", "pharma", "oilandgas", "chemical"],
    order: 55,
  },
  {
    id: "hse-process-safety",
    title: "HSE & Process Safety Risk Management",
    description: "Show how cyber risks to safety-critical OT systems are tracked alongside physical process safety obligations — connecting cybersecurity to HSE outcomes.",
    products: ["Risk Management (Integrated Risk)", "Governance, Risk & Compliance (GRC)"],
    talkingPoints: [
      "Show the safety-critical asset register — SIS and BPCS devices flagged with elevated risk tier",
      "Demonstrate how a cyber vulnerability on a SIS device auto-escalates to an HSE risk record",
      "Walk through the OSHA PSM / EPA RMP compliance control mapping",
      "Show the executive dashboard linking cyber posture to process safety KPIs",
    ],
    painPointIds: ["hse-risk", "safety-system-integrity", "compliance-gaps"],
    industryIds: ["oilandgas", "chemical", "energy"],
    order: 57,
  },
  {
    id: "supply-chain-risk",
    title: "OT Supply Chain & Vendor Risk Assessment",
    description: "Show how third-party OT hardware and software vendors are assessed for risk, tracked for advisories, and governed through the procurement lifecycle.",
    products: ["Vendor Risk Management", "Governance, Risk & Compliance (GRC)"],
    talkingPoints: [
      "Show the vendor registry linked to the CMDB — which OT assets run which vendor's software",
      "Demonstrate automated vendor advisory monitoring: when a vendor releases a security bulletin, affected assets are immediately surfaced",
      "Walk through the vendor risk assessment questionnaire and scoring workflow",
      "Show how high-risk vendors trigger a procurement review before the next renewal",
    ],
    painPointIds: ["supply-chain-risk", "vulnerability-exposure", "compliance-gaps"],
    industryIds: ["manufacturing", "automotive", "pharma", "oilandgas", "chemical"],
    order: 60,
  },
  {
    id: "distributed-site-visibility",
    title: "Centralized Visibility Across Remote & Distributed Sites",
    description: "Demonstrate how organizations with geographically dispersed OT assets (pipelines, wellheads, substations) achieve consistent security posture and visibility from a central platform.",
    products: ["OT Management (Nuvolo)", "ITOM Health / Event Management"],
    talkingPoints: [
      "Show the multi-site asset map — every remote site's OT inventory visible in one pane",
      "Demonstrate security posture scoring per site — quickly spot the outliers",
      "Walk through a remote site alert escalating to the central SOC without manual handoffs",
      "Highlight how standardized workflows enforce consistent security practices across all sites",
    ],
    painPointIds: ["distributed-sites", "asset-visibility", "incident-response"],
    industryIds: ["oilandgas", "energy", "chemical"],
    order: 62,
  },
  {
    id: "production-downtime",
    title: "Production Downtime Prevention",
    description: "Demonstrate how predictive asset health data and structured maintenance workflows reduce unplanned line or process stoppages.",
    products: ["Field Service Management", "OT Management (Nuvolo)"],
    talkingPoints: [
      "Show the asset health dashboard — condition monitoring data surfaced from historian/SCADA",
      "Demonstrate predictive maintenance alerts: anomaly detected on press line 3, PM work order auto-created",
      "Walk through the mobile technician experience — work order, asset history, and parts request in one app",
      "Show mean time to repair (MTTR) trending — demonstrating operational impact of the platform",
    ],
    painPointIds: ["production-downtime", "maintenance-efficiency", "asset-visibility"],
    industryIds: ["manufacturing", "automotive", "oilandgas", "chemical"],
    order: 65,
  },
  {
    id: "maintenance-operations",
    title: "Maintenance & Work Order Management",
    description: "Show how preventive and corrective maintenance is managed with structured work orders, parts logistics, and compliance documentation.",
    products: ["Field Service Management", "OT Management (Nuvolo)"],
    talkingPoints: [
      "Demonstrate the PM schedule linked to asset records in the CMDB — no spreadsheets",
      "Show work order creation with required safety procedures (LOTO steps) embedded in the task",
      "Walk through parts reservation and procurement integration — right part available at the right time",
      "Show maintenance history on the asset record — audit-ready for GMP or safety inspections",
    ],
    painPointIds: ["maintenance-efficiency", "production-downtime", "compliance-gaps"],
    industryIds: ["manufacturing", "automotive", "pharma", "oilandgas", "chemical"],
    order: 70,
  },
];
