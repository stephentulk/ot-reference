-- ============================================================
-- OT Asset Management Schema
-- Compatible with PostgreSQL / SQLite (minor dialect notes inline)
-- ============================================================

-- ── SCHEMA ───────────────────────────────────────────────────

CREATE TABLE assets (
    id               INTEGER PRIMARY KEY,
    name             TEXT NOT NULL,
    type             TEXT NOT NULL,          -- PLC, RTU, HMI, SCADA_Server, Sensor, etc.
    vendor           TEXT,
    model            TEXT,
    purdue_level     INTEGER NOT NULL        -- 0, 1, 2, or 3
                     CHECK (purdue_level BETWEEN 0 AND 5),
    location         TEXT,
    ip_address       TEXT,
    criticality      TEXT NOT NULL
                     CHECK (criticality IN ('critical', 'high', 'medium', 'low')),
    firmware_version TEXT,
    last_patched     DATE,
    created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE vulnerabilities (
    id             INTEGER PRIMARY KEY,
    cve_id         TEXT NOT NULL UNIQUE,    -- e.g. CVE-2022-12345
    cvss_score     REAL NOT NULL
                   CHECK (cvss_score BETWEEN 0.0 AND 10.0),
    severity       TEXT NOT NULL
                   CHECK (severity IN ('critical', 'high', 'medium', 'low', 'informational')),
    description    TEXT,
    discovered_date DATE,
    patch_available BOOLEAN DEFAULT FALSE
);

CREATE TABLE asset_vulnerabilities (
    id               INTEGER PRIMARY KEY,
    asset_id         INTEGER NOT NULL REFERENCES assets(id)         ON DELETE CASCADE,
    vulnerability_id INTEGER NOT NULL REFERENCES vulnerabilities(id) ON DELETE CASCADE,
    patched          BOOLEAN DEFAULT FALSE,
    patched_date     DATE,
    notes            TEXT,
    UNIQUE (asset_id, vulnerability_id)
);


-- ── ASSETS ───────────────────────────────────────────────────
-- 10 assets across Purdue Levels 0–3

INSERT INTO assets (id, name, type, vendor, model, purdue_level, location, ip_address, criticality, firmware_version, last_patched) VALUES
-- Level 0 — Field Devices (sensors, actuators — typically no IP; use field-bus address notation)
(1,  'Pressure Transmitter PT-101',   'Sensor',      'Emerson',    'Rosemount 3051',    0, 'Refinery Unit A – Line 1', NULL,           'low',      '3.1.2',  '2023-06-01'),
(2,  'Flow Controller FCV-204',       'RTU',         'Yokogawa',   'YS1700',            0, 'Refinery Unit A – Line 2', NULL,           'medium',   '2.4.0',  '2022-11-15'),

-- Level 1 — Basic Control (PLCs, RTUs — primary control loop devices)
(3,  'Main Turbine PLC',             'PLC',          'Siemens',    'SIMATIC S7-315',    1, 'Turbine Hall – Cabinet A', '10.1.1.10',   'critical', 'V3.3.17', '2021-04-20'),
(4,  'Pump Station RTU-1',           'RTU',          'Schneider',  'Modicon M340',      1, 'Pump Station North',       '10.1.1.20',   'critical', 'V3.20',   '2020-09-10'),
(5,  'Compressor PLC',               'PLC',          'Rockwell',   'ControlLogix 1756', 1, 'Compressor Building B',    '10.1.1.30',   'high',     '32.013',  '2022-08-05'),
(6,  'Emergency Shutdown RTU',       'RTU',          'Honeywell',  'HC900',             1, 'Safety Instrumented Room', '10.1.1.40',   'critical', '12.2.0',  '2021-12-01'),

-- Level 2 — Supervisory Control (HMIs, SCADA workstations)
(7,  'Operator HMI – Control Room',  'HMI',          'GE',         'iFIX 6.1',          2, 'Control Room – Desk 1',    '10.1.2.10',   'high',     '6.1.0',   '2023-01-18'),
(8,  'Engineering Workstation EWS-1','HMI',          'Siemens',    'WinCC V7.5',        2, 'Control Room – Desk 3',    '10.1.2.20',   'high',     'V7.5 SP2', '2022-03-30'),
(9,  'SCADA Workstation',            'SCADA_Server', 'AVEVA',      'InTouch 2020',      2, 'Control Room – Desk 5',    '10.1.2.30',   'high',     '20.1.0',   '2021-07-22'),

-- Level 3 — Manufacturing Operations (SCADA servers, historians)
(10, 'Plant Historian Server',       'SCADA_Server', 'OSIsoft',    'PI Server 2018 SP3',3, 'Server Room – Rack 2',     '10.1.3.10',   'critical', '3.4.430', '2022-06-14');


-- ── VULNERABILITIES ──────────────────────────────────────────
-- 5 real CVEs affecting common OT products

INSERT INTO vulnerabilities (id, cve_id, cvss_score, severity, description, discovered_date, patch_available) VALUES
(1, 'CVE-2019-13945',
    9.8, 'critical',
    'Siemens SIMATIC S7-1500/S7-300 — unauthenticated remote code execution via crafted packets to port 102/tcp (ISO-TSAP). Attacker can gain full PLC control.',
    '2019-11-12', TRUE),

(2, 'CVE-2022-29514',
    9.1, 'critical',
    'Schneider Electric Modicon M340/M580 — improper authentication on UMAS protocol allows unauthenticated write to arbitrary memory addresses, enabling logic manipulation.',
    '2022-05-10', TRUE),

(3, 'CVE-2021-37185',
    7.5, 'high',
    'Siemens WinCC V7.x — path traversal in the web server component allows remote unauthenticated attacker to read arbitrary files from the server filesystem.',
    '2021-09-14', TRUE),

(4, 'CVE-2020-12004',
    9.8, 'critical',
    'AVEVA InTouch (Wonderware) — stack-based buffer overflow in the SuiteLink service allows unauthenticated remote code execution with SYSTEM privileges.',
    '2020-05-14', FALSE),

(5, 'CVE-2019-6831',
    7.5, 'high',
    'Schneider Electric Modicon M340/Quantum — improper check for unusual/exceptional conditions in Modbus parsing; crafted request causes denial-of-service (CPU stop).',
    '2019-05-22', TRUE);


-- ── ASSET–VULNERABILITY LINKS ────────────────────────────────
-- patched = TRUE means the patch has been applied to that specific asset

INSERT INTO asset_vulnerabilities (asset_id, vulnerability_id, patched, patched_date, notes) VALUES
-- Main Turbine PLC (Siemens S7-315) — CVE-2019-13945, unpatched
(3, 1, FALSE, NULL,         'Patch deferred — production freeze; compensating control: firewall ACL on port 102'),
-- Pump Station RTU-1 (Modicon M340) — CVE-2022-29514, unpatched
(4, 2, FALSE, NULL,         'Vendor patch tested in lab, awaiting change window approval'),
-- Pump Station RTU-1 — CVE-2019-6831, unpatched
(4, 5, FALSE, NULL,         'Same device, second open vuln — DoS risk on Modbus port'),
-- Compressor PLC (ControlLogix) — CVE-2019-13945, patched (different vendor but similar exposure vector; treat as informational)
(5, 1, TRUE,  '2022-10-01', 'Applied Rockwell firmware update; originally flagged by ICS-CERT advisory cross-reference'),
-- Emergency Shutdown RTU (Honeywell HC900) — CVE-2019-6831, unpatched
(6, 5, FALSE, NULL,         'Safety system — vendor recommends out-of-band patch review; change management in progress'),
-- Engineering Workstation WinCC — CVE-2021-37185, patched
(8, 3, TRUE,  '2022-04-10', 'Applied Siemens Security Advisory patch SSA-434031'),
-- SCADA Workstation (AVEVA InTouch) — CVE-2020-12004, UNPATCHED (no patch available)
(9, 4, FALSE, NULL,         'No vendor patch available as of 2026-04-02; SuiteLink port blocked at host firewall as interim mitigation'),
-- Plant Historian Server — CVE-2021-37185, unpatched
(10, 3, FALSE, NULL,        'Patch evaluation pending; historian is read-only from Level 2; network segment isolation in place');


-- ── ANALYTICAL QUERY ─────────────────────────────────────────
-- Which CRITICAL assets at Purdue Level 1 or below
-- have at least one UNPATCHED CRITICAL vulnerability?

SELECT
    a.name                          AS asset_name,
    a.type                          AS asset_type,
    a.vendor,
    a.model,
    a.purdue_level,
    a.location,
    a.ip_address,
    a.firmware_version,
    a.last_patched,
    v.cve_id,
    v.cvss_score,
    v.severity                      AS vuln_severity,
    v.patch_available,
    av.notes                        AS remediation_notes
FROM assets a
JOIN asset_vulnerabilities av ON av.asset_id         = a.id
JOIN vulnerabilities       v  ON av.vulnerability_id = v.id
WHERE
    a.criticality    = 'critical'   -- only critical assets
    AND a.purdue_level <= 1         -- Level 0 or Level 1
    AND av.patched   = FALSE        -- vulnerability not yet patched on this asset
    AND v.severity   = 'critical'   -- only critical-severity CVEs
ORDER BY
    v.cvss_score DESC,
    a.purdue_level ASC;
