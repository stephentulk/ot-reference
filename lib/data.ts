// ─── Purdue Model ────────────────────────────────────────────────────────────

export interface PurdueLevel {
  level: number;
  name: string;
  description: string;
  examples: string[];
  zone: "enterprise" | "dmz" | "operations" | "control" | "field";
}

export const PURDUE_LEVELS: PurdueLevel[] = [
  {
    level: 0,
    name: "Physical Process",
    description:
      "The actual physical equipment and processes being controlled — raw materials, production, and transformation steps.",
    examples: ["Sensors", "Actuators", "Valves", "Motors", "Pumps", "Drives"],
    zone: "field",
  },
  {
    level: 1,
    name: "Basic Control",
    description:
      "Devices that directly sense and manipulate Level 0 equipment in real time.",
    examples: [
      "PLCs (Programmable Logic Controllers)",
      "RTUs (Remote Terminal Units)",
      "DCS field controllers",
      "Intelligent Electronic Devices (IEDs)",
      "Safety Instrumented Systems (SIS)",
    ],
    zone: "control",
  },
  {
    level: 2,
    name: "Supervisory Control",
    description:
      "Monitoring and supervisory control of Level 1 devices; operator interfaces and alarm management.",
    examples: [
      "SCADA servers",
      "HMIs (Human-Machine Interfaces)",
      "DCS workstations",
      "Engineering workstations",
      "Alarm management servers",
    ],
    zone: "control",
  },
  {
    level: 3,
    name: "Manufacturing Operations",
    description:
      "Site-wide production management, scheduling, batch control, and operational data aggregation.",
    examples: [
      "MES (Manufacturing Execution Systems)",
      "Historians",
      "Batch management systems",
      "Laboratory information systems (LIMS)",
      "OPC servers",
    ],
    zone: "operations",
  },
  {
    level: 4,
    name: "Business Planning & Logistics",
    description:
      "Enterprise-level systems that interact with manufacturing to manage production schedules and resources.",
    examples: [
      "ERP systems (SAP, Oracle)",
      "Supply chain management",
      "Business intelligence",
      "Site-level IT infrastructure",
    ],
    zone: "enterprise",
  },
  {
    level: 5,
    name: "Enterprise Network",
    description:
      "Corporate IT network, external connections, and internet-facing services — highest exposure to cyber threats.",
    examples: [
      "Corporate LAN/WAN",
      "Active Directory",
      "Email servers",
      "Internet-facing services",
      "DMZ systems",
    ],
    zone: "enterprise",
  },
];

// ─── IEC 62443 Foundational Requirements ─────────────────────────────────────

export interface IECRequirement {
  fr: number;
  code: string;
  name: string;
  description: string;
  snRelevance: string;
}

export const IEC_REQUIREMENTS: IECRequirement[] = [
  {
    fr: 1,
    code: "IAC",
    name: "Identification & Authentication Control",
    description:
      "Identify and authenticate all users, software processes, and devices before allowing access to the IACS.",
    snRelevance: "Identity governance, CMDB device records, access management",
  },
  {
    fr: 2,
    code: "UC",
    name: "Use Control",
    description:
      "Enforce authorized access and privileges; audit and control how the IACS is used.",
    snRelevance: "GRC policy controls, change management, audit logging",
  },
  {
    fr: 3,
    code: "SI",
    name: "System Integrity",
    description:
      "Protect the IACS against unauthorized manipulation and ensure the integrity of transmitted data.",
    snRelevance: "Vulnerability Response, patch management, integrity monitoring",
  },
  {
    fr: 4,
    code: "DC",
    name: "Data Confidentiality",
    description:
      "Protect information from unauthorized disclosure on all IACS communication channels.",
    snRelevance: "GRC data classification, SecOps data protection controls",
  },
  {
    fr: 5,
    code: "RDF",
    name: "Restricted Data Flow",
    description:
      "Segment the IACS network and restrict data flow to authorized paths only.",
    snRelevance: "CMDB network topology, firewall policy management, SecOps",
  },
  {
    fr: 6,
    code: "TRE",
    name: "Timely Response to Events",
    description:
      "Detect, log, and respond to security events within the IACS in a timely manner.",
    snRelevance: "Security Incident Response, SIEM integrations, ITOM Event Mgmt",
  },
  {
    fr: 7,
    code: "RA",
    name: "Resource Availability",
    description:
      "Ensure the availability of the IACS under all operating conditions, including denial-of-service scenarios.",
    snRelevance: "ITOM availability monitoring, BCM, disaster recovery planning",
  },
];

// ─── OT Glossary ─────────────────────────────────────────────────────────────

export interface GlossaryTerm {
  term: string;
  fullName?: string;
  definition: string;
  category: "device" | "protocol" | "system" | "concept" | "standard";
  /** Purdue level(s) where this device/system typically resides. Omitted for cross-cutting concepts. */
  purdueLevel?: number | number[];
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: "PLC",
    fullName: "Programmable Logic Controller",
    definition:
      "A ruggedized industrial computer that continuously monitors inputs and controls outputs based on a stored logic program. The workhorse of Level 1 control.",
    category: "device",
    purdueLevel: 1,
  },
  {
    term: "RTU",
    fullName: "Remote Terminal Unit",
    definition:
      "A microprocessor-controlled device that interfaces physical objects to a SCADA or DCS system. Typically used at remote, unmanned sites.",
    category: "device",
    purdueLevel: 1,
  },
  {
    term: "SCADA",
    fullName: "Supervisory Control and Data Acquisition",
    definition:
      "A system architecture for high-level supervisory management of industrial processes, typically across geographically distributed sites (pipelines, utilities, water).",
    category: "system",
    purdueLevel: 2,
  },
  {
    term: "HMI",
    fullName: "Human-Machine Interface",
    definition:
      "The operator dashboard for visualizing and interacting with an industrial process — displays alarms, setpoints, process values, and trends.",
    category: "device",
    purdueLevel: 2,
  },
  {
    term: "DCS",
    fullName: "Distributed Control System",
    definition:
      "A process control system where controllers are distributed throughout a plant rather than centralized. Common in continuous-process industries (oil & gas, chemical, power).",
    category: "system",
    purdueLevel: [1, 2],
  },
  {
    term: "Historian",
    fullName: "Process Historian / Data Historian",
    definition:
      "A time-series database purpose-built for storing high-frequency industrial process data. OSIsoft PI (now AVEVA PI) is the market leader.",
    category: "system",
    purdueLevel: 3,
  },
  {
    term: "OPC / OPC-UA",
    fullName: "OLE for Process Control / Unified Architecture",
    definition:
      "A platform-independent, service-oriented architecture that provides a secure and reliable mechanism for transferring data between OT systems. OPC-UA is the modern, vendor-neutral standard.",
    category: "protocol",
    purdueLevel: [2, 3],
  },
  {
    term: "Modbus",
    definition:
      "A serial communication protocol developed in 1979. The most widely used legacy protocol in OT environments; lacks built-in authentication or encryption.",
    category: "protocol",
    purdueLevel: 1,
  },
  {
    term: "DNP3",
    fullName: "Distributed Network Protocol 3",
    definition:
      "A set of communications protocols used between components in SCADA systems, particularly in utilities (electric, water). Supports data integrity and time-stamping.",
    category: "protocol",
    purdueLevel: [1, 2],
  },
  {
    term: "IED",
    fullName: "Intelligent Electronic Device",
    definition:
      "A microprocessor-based controller of power system equipment (breakers, transformers) that can receive commands and send data. Common in electric utility substations.",
    category: "device",
    purdueLevel: 1,
  },
  {
    term: "MTU",
    fullName: "Master Terminal Unit",
    definition:
      "The central host in a SCADA system that polls RTUs for data and sends commands. Often co-located with the SCADA server.",
    category: "device",
    purdueLevel: 2,
  },
  {
    term: "Engineering Workstation",
    definition:
      "A PC used by automation engineers to develop, download, and maintain PLC/DCS programs. Often highly privileged and a primary attack target.",
    category: "device",
    purdueLevel: 2,
  },
  {
    term: "DMZ",
    fullName: "Demilitarized Zone",
    definition:
      "A network segment that sits between the OT network and the enterprise IT network, used to safely share data (e.g., historian data) without creating a direct path between the two.",
    category: "concept",
  },
  {
    term: "Air Gap",
    definition:
      "A physical security measure where an OT network is completely isolated from other networks with no wired or wireless connectivity. True air gaps are rare in practice.",
    category: "concept",
  },
  {
    term: "SIS",
    fullName: "Safety Instrumented System",
    definition:
      "A system designed to bring a process to a safe state when predetermined conditions are violated. Governed by IEC 61511. Must remain independent from the BPCS.",
    category: "system",
    purdueLevel: 1,
  },
  {
    term: "BPCS",
    fullName: "Basic Process Control System",
    definition:
      "The primary control system responsible for normal process operations (typically DCS or PLC-based). Distinct from the SIS, which handles safety shutdowns.",
    category: "system",
    purdueLevel: [1, 2],
  },
  {
    term: "ICS",
    fullName: "Industrial Control System",
    definition:
      "Umbrella term for any system used to control industrial processes — encompasses SCADA, DCS, and PLC-based systems.",
    category: "concept",
  },
  {
    term: "IACS",
    fullName: "Industrial Automation and Control System",
    definition:
      "The IEC 62443 term for the collection of personnel, hardware, and software that can affect or influence the safe, secure, and reliable operation of an industrial process.",
    category: "concept",
  },
  {
    term: "CIP",
    fullName: "Common Industrial Protocol",
    definition:
      "An open industrial protocol managed by ODVA, used for EtherNet/IP, DeviceNet, and ControlNet. Widely used in manufacturing and discrete automation.",
    category: "protocol",
    purdueLevel: 1,
  },
  {
    term: "PROFINET",
    definition:
      "Siemens-developed industrial Ethernet standard for real-time automation. The dominant fieldbus protocol in European manufacturing environments.",
    category: "protocol",
    purdueLevel: 1,
  },
];

// ─── ServiceNow OT Product Mapping ───────────────────────────────────────────

export interface SNMapping {
  challenge: string;
  description: string;
  snProduct: string;
  snModule: string;
  tags: string[];
}

export const SN_MAPPINGS: SNMapping[] = [
  {
    challenge: "OT Asset Inventory & Discovery",
    description:
      "Discovering, classifying, and maintaining an accurate inventory of all OT assets — PLCs, RTUs, HMIs, switches — across the plant.",
    snProduct: "OT Management (Nuvolo) + CMDB",
    snModule: "IT Asset Management / CMDB",
    tags: ["asset", "inventory", "discovery", "CMDB"],
  },
  {
    challenge: "OT Vulnerability Management",
    description:
      "Identifying and prioritizing CVEs affecting OT devices (firmware, software) where traditional scanning tools can't be used without risking availability.",
    snProduct: "Vulnerability Response",
    snModule: "Security Operations",
    tags: ["vulnerability", "CVE", "patch", "risk"],
  },
  {
    challenge: "OT Incident Response",
    description:
      "Coordinating response to cybersecurity incidents in OT environments, bridging IT SecOps teams with OT operations and safety teams.",
    snProduct: "Security Incident Response",
    snModule: "Security Operations (SecOps)",
    tags: ["incident", "response", "SIEM", "alert"],
  },
  {
    challenge: "IEC 62443 / Regulatory Compliance",
    description:
      "Tracking compliance against IEC 62443, NERC CIP, NIST SP 800-82, and other OT-specific frameworks with evidence collection and gap assessments.",
    snProduct: "Governance, Risk & Compliance (GRC)",
    snModule: "Risk Management / Compliance",
    tags: ["compliance", "IEC 62443", "NERC CIP", "audit", "GRC"],
  },
  {
    challenge: "Change Management in OT",
    description:
      "Controlling and documenting changes to OT systems (firmware updates, logic changes, network reconfigurations) with proper approval workflows.",
    snProduct: "Change Management",
    snModule: "IT Service Management (ITSM)",
    tags: ["change", "ITSM", "workflow", "approval"],
  },
  {
    challenge: "OT Security Threat Detection",
    description:
      "Integrating alerts from OT-specific security tools (Claroty, Dragos, Nozomi) into a unified security operations workflow.",
    snProduct: "Security Operations + SIEM integrations",
    snModule: "Security Operations (SecOps)",
    tags: ["threat", "detection", "Claroty", "Dragos", "Nozomi", "SIEM"],
  },
  {
    challenge: "Patch & Remediation Tracking",
    description:
      "Managing the lifecycle of OT patch deployments — from vendor advisory through risk acceptance, maintenance window scheduling, and verification.",
    snProduct: "Vulnerability Response + Patch Management",
    snModule: "Security Operations / ITOM",
    tags: ["patch", "remediation", "maintenance window", "firmware"],
  },
  {
    challenge: "OT-IT Convergence Visibility",
    description:
      "Gaining unified operational visibility across converged IT/OT environments — network health, event correlation, and service dependency mapping.",
    snProduct: "ITOM Health / Event Management",
    snModule: "IT Operations Management (ITOM)",
    tags: ["IT/OT convergence", "visibility", "ITOM", "monitoring"],
  },
  {
    challenge: "OT Risk Quantification",
    description:
      "Quantifying cyber risk in OT environments in business terms — impact to production, safety, regulatory penalties — to prioritize remediation investment.",
    snProduct: "Risk Management (Integrated Risk)",
    snModule: "Governance, Risk & Compliance (GRC)",
    tags: ["risk", "quantification", "business impact", "GRC"],
  },
  {
    challenge: "Maintenance & Work Order Management",
    description:
      "Managing preventive and corrective maintenance for physical OT assets and equipment using mobile-enabled field service workflows.",
    snProduct: "Field Service Management + OT Management",
    snModule: "Field Service Management (FSM)",
    tags: ["maintenance", "work order", "FSM", "field service"],
  },
];
