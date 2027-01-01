export const migrationSections = [
  {
    id: "policy",
    title: "Policy and transition dates",
    intro: "Which rule governs this operation? Identify the system owner, jurisdiction, sector, contract and assurance profile. An algorithm approval, a procurement condition and a recommended migration date answer different questions.",
    blocks: [
      {
        heading: "NIST approval by operation",
        paragraphs: [
          "NIST revised its transition schedule on 30 December 2026. The live tables supersede the transition dates and statuses in SP 800-131A and NIST IR 8547. For an assessment, retain the dated CSV or JSON and the conditions attached to each applicable row.",
          "A deprecated operation remains permitted under its stated conditions. Document the decision to accept its risks. Disallowed use must stop for the specified operation. Legacy use permits certain processing of data protected while the algorithm was acceptable or deprecated. A verifier may therefore have a different retirement date from a signer.",
        ],
        table: {
          headers: ["Selected use", "Status on 1 January 2027", "Scheduled change"],
          rows: [
            ["New finite-field DH or MQV key establishment with FIPS 186-type parameters", "Disallowed", "Distinguish these groups from the approved safe-prime groups."],
            ["P-256 signing or key agreement and Ed25519 signing", "Deprecated", "From 1 January 2028, disallowed for new protection. Legacy verification or key recomputation only where applicable."],
            ["RSA signing with at least 2,048 bits, P-384 or P-521 signing and key agreement, approved safe-prime DH groups of at least 2,048 bits", "Acceptable for the listed uses under their conditions", "Deprecated from 1 January 2029. NIST plans general disallowance for new protection from 1 January 2033."],
          ],
        },
        refs: ["mTimeline", "mUpdate"],
      },
      {
        heading: "Combinations and exceptions",
        paragraphs: [
          "Read the table notes before classifying a hybrid. For example, NIST permits a disallowed standalone ECDH scheme to contribute to an approved composite key establishment under the stated conditions, including an approved second input. A separate provision covers RSA in a dual signature with an approved signing algorithm. Record the exact combination and the authority permitting its use. A peer’s ability to negotiate either algorithm independently does not satisfy these conditions.",
        ],
        refs: ["mTimeline"],
      },
      {
        heading: "US federal programmes",
        paragraphs: [
          "Executive Order 14412 and OMB M-26-15 set migration priorities for covered federal agency systems. OMB’s final planning phase extends to 2035 for remaining systems. Individual algorithm restrictions can take effect earlier. National Security Systems (NSS) follow separate policy.",
        ],
        table: {
          headers: ["Scope", "Milestone", "Evidence to retain"],
          rows: [
            ["Federal High Value Assets and high impact systems outside NSS", "PQC key establishment by 31 December 2030 and digital signatures by 31 December 2031.", "System classification, accountable lead, agency plan and separate completion records for each function."],
            ["Commercial NSS acquisitions under CNSSP 15", "CNSA 2.0 compliance for new acquisitions from 1 January 2027, subject to applicable exceptions.", "Procurement clauses, applicable protection profile, product validation and any waiver."],
            ["Existing NSS equipment and services", "Phase out unsupported equipment and services by 31 December 2030. Use CNSA 2.0 by 31 December 2031, subject to profile exceptions.", "Replacement orders, deployed versions, configuration evidence and approved exceptions."],
          ],
        },
        refs: ["mOrder", "mMemo", "mNSA", "mCNSA"],
      },
      {
        heading: "Where the CNSA 2.0 profile applies",
        paragraphs: [
          "The NSA profile specifies ML-KEM-1024 for key establishment and ML-DSA-87 for general signatures. It also allows specified LMS and XMSS configurations for software and firmware signing. Check the product category and approval path. For NSS mission systems, establish explicit NSA support for any hybrid solution. The Commercial Solutions for Classified programme publishes its own rollout schedule for capability packages.",
        ],
        refs: ["mCNSA", "mCSfC"],
      },
      {
        heading: "European and UK planning targets",
        paragraphs: [
          "Use the responsible authority’s current instructions to determine whether a recommendation has been incorporated into a binding sector rule, national profile or contract. Record the edition relied upon.",
        ],
        table: {
          headers: ["Authority", "Scope and milestones"],
          rows: [
            ["EU NIS Cooperation Group", "The June 2025 roadmap called for Member States to begin by the end of 2026 and to migrate high-risk uses as soon as possible, by the end of 2030 at the latest."],
            ["Germany · BSI", "TR-02102-1 (German edition 2026-01) recommends hybrid key agreement. It recommends moving beyond traditional-only key agreement by the end of 2031, or by the end of 2030 where protection needs are very high. It anticipates a signature transition by 2035."],
            ["UK · NCSC", "Complete discovery, assessment and an initial plan by 2028. The December 2026 statement emphasises completing the highest-priority work by 1 January 2031. Aim for full migration by 2035."],
          ],
        },
        refs: ["mEU", "mBSI26", "mBSI", "mUK", "mUKUpdate"],
      },
    ],
  },
  {
    id: "migration",
    title: "Migration and assurance",
    intro: "A useful inventory describes each cryptographic operation in its deployment context. A single service can negotiate one key exchange at its public endpoint, another on its internal connection and a third mechanism to protect stored keys.",
    blocks: [
      {
        heading: "Build a record for each use",
        paragraphs: [
          "Reconcile the asset register with application dependencies, configuration exports, certificate and key catalogues, release manifests and approved runtime telemetry. A cryptography bill of materials (CBOM) identifies components to investigate. Runtime evidence establishes which operations actually ran. Keep unknowns visible.",
        ],
        table: {
          headers: ["Record", "Fields to capture"],
          rows: [
            ["Scope", "Stable asset and flow identifiers, environment, region, owner, supplier, business function and affected peers."],
            ["Protection", "Data class, confidentiality period, required signature validity, retention, trust boundary and consequences of interruption."],
            ["Operation", "Key establishment, wrapping, signing or verification. Separate endpoint authentication, issuer signatures and update verification."],
            ["Implementation", "Protocol, profile revision, algorithm and parameters, identifiers, provider version, firmware, key location and applicable validation reference."],
            ["Actual use", "Supported, configured, negotiated and enforced choices. Record which observation supports each claim, its date and its coverage."],
            ["Decision", "Governing rule, target profile, dependency, accountable owner, deadline, exception expiry and link to the acceptance record."],
          ],
        },
        refs: ["mProject", "mAgility", "mMemo"],
      },
      {
        heading: "Order the work by exposure and lead time",
        paragraphs: [
          "Prioritise data that must remain confidential for years and flows whose earlier transmissions cannot be recalled. Replacing the transport later protects future sessions. For retained data, trace the full chain from the encrypted object to the keys protecting it, including replicas, exports and backups.",
          "For signatures, work backwards from the last date a verifier will accept an artefact. Identify embedded trust anchors, recovery images and devices whose boot verifier cannot be updated remotely. Schedule replacement hardware early. For signed archives, establish which timestamp, certificate and revocation evidence must survive migration.",
          "Obtain a supplier commitment tied to a product version, supported profiles, validation scope, delivery date and end-of-support date. A roadmap is evidence for planning. Acceptance requires a deployed configuration and a reproducible result.",
        ],
        refs: ["mUK", "mNSA", "mAgility"],
      },
      {
        heading: "Pilot, deploy and retire",
        paragraphs: [
          "Give each migration stage an owner and a measurable exit condition. Release changes in cohorts so that an incompatible client or device family remains identifiable. Agree on permitted recovery configurations in advance. A rollback must preserve the minimum protection required for that cohort.",
        ],
        table: {
          headers: ["Stage", "Decision and evidence"],
          rows: [
            ["Design", "Approve an algorithm and protocol profile for each operation. State which older formats may still be read, which peers may use exceptions and when those permissions end."],
            ["Pilot", "Record a client, server and intermediary compatibility matrix. Exercise issuance, renewal, key rotation, restore, failover and update recovery on representative versions."],
            ["Deployment", "Measure actual negotiated profiles, latency, errors and fallback by cohort. Compare against the agreed service limits. Retain the release identifier and redacted results."],
            ["Enforcement", "Demonstrate in a controlled test that a peer lacking the required profile cannot silently receive weaker protection. Verify monitoring and the authorised recovery procedure."],
            ["Retirement", "Disable obsolete options for new use. Test recovery of retained records before retiring keys. Preserve necessary verification material, then document revocation or destruction where applicable."],
          ],
        },
        refs: ["mAgility", "mProject", "mUK"],
      },
      {
        heading: "State what the evidence proves",
        paragraphs: [
          "Suppose 84 of 100 in-scope connections enforce the required key establishment profile, 10 have approved temporary exceptions and six lack current observations. Report 84% enforced coverage. Identify the ten exceptions and six unknowns separately. Report authentication and certificate migration against their own populations.",
          "For each exception, retain the affected records, rationale, residual exposure, interim controls, approving authority, expiry date and retest plan. Exclude private keys, seeds, shared secrets and unredacted customer data from the evidence bundle. Refresh the record after provider upgrades, certificate renewals and policy revisions.",
          "For a control-based assessment, map each claim to the applicable control, the test performed, the sampled population, the result and the reviewer. NIST CSWP 48 offers a draft mapping to CSF 2.0 and SP 800-53 Rev. 5. Treat it as a starting point for selecting controls.",
        ],
        refs: ["mControls", "mAgility"],
      },
    ],
  },
];

export const migrationSources = {
  mBSI26: { title: "BSI TR-02102-1 · pp. 30–31", stage: "2026-01 · German edition, mirrored PDF", url: "https://www.umwelt-online.de/regelwerk/t_regeln/bsi_tr/tr02102_1_2026.pdf#page=30" },
  mTimeline: {
    title: "NIST · Cryptographic algorithm transition tables",
    url: "https://csrc.nist.gov/projects/crypto-transitions/timelines",
    stage: "Live schedule · 30 Dec 2026",
  },
  mUpdate: {
    title: "NIST · Accelerated transition schedule",
    url: "https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition",
    stage: "Announcement · 30 Dec 2026",
  },
  mOrder: {
    title: "US Executive Order 14412 · §4",
    url: "https://www.whitehouse.gov/presidential-actions/2026/06/securing-the-nation-against-advanced-cryptographic-attacks/",
    stage: "Executive order · 22 Jun 2026",
  },
  mMemo: {
    title: "OMB M-26-15 · Federal migration plans",
    url: "https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf",
    stage: "Memorandum · 24 Jun 2026",
  },
  mNSA: {
    title: "NSA · Immediate transition for National Security Systems",
    url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/",
    stage: "Advisory · 2 Dec 2026",
  },
  mCNSA: {
    title: "NSA · CNSA 2.0 FAQ, pp. 3, 11–12 and 19–20",
    url: "https://www.nsa.gov/Portals/75/documents/CNSA%20Suite%20documents%2009-2026/CSI_CNSA_2.0_FAQ_.pdf",
    stage: "Guidance · v2.1",
  },
  mCSfC: {
    title: "NSA · CNSA 2.0 in Commercial Solutions for Classified",
    url: "https://www.nsa.gov/Resources/CNSA-Suite/",
    stage: "Programme schedule",
  },
  mEU: {
    title: "European Commission · Coordinated PQC roadmap",
    url: "https://digital-strategy.ec.europa.eu/en/policies/post-quantum-cryptography",
    stage: "Roadmap · Jun 2025",
  },
  mBSI: {
    title: "BSI TR-02102-1 · Key agreement, §§2.1–2.2",
    url: "https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/Publications/TechGuidelines/TG02102/BSI-TR-02102-1.pdf?__blob=publicationFile#page=29",
    stage: "Technical guideline · 2025-01",
  },
  mUK: {
    title: "UK NCSC · Timelines for PQC migration",
    url: "https://www.ncsc.gov.uk/guidance/pqc-migration-timelines",
    stage: "Guidance · 20 Mar 2025",
  },
  mUKUpdate: {
    title: "UK NCSC · Priority migration activities",
    url: "https://www.ncsc.gov.uk/news/statement-on-algorithms-requiring-post-quantum-cryptography-migration",
    stage: "Statement · 30 Dec 2026",
  },
  mProject: {
    title: "NIST NCCoE · Migration to PQC",
    url: "https://www.nccoe.nist.gov/applied-cryptography/migration-to-pqc",
    stage: "Practice project",
  },
  mAgility: {
    title: "NIST CSWP 39 Update 1 · Cryptographic agility",
    url: "https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final",
    stage: "Final · 29 Jun 2026",
  },
  mControls: {
    title: "NIST CSWP 48 · Mapping project capabilities to controls",
    url: "https://csrc.nist.gov/pubs/cswp/48/mapping-migration-to-pqc-project-capabilities-to-r/ipd",
    stage: "Initial public draft · 18 Sep 2025",
  },
};
