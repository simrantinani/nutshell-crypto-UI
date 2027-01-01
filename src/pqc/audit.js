// Each control links to the rationale in the reference. IDs persist in CSV exports.
export const controls = [
  ["A01", "migration", "Scope and ownership", "Every in-scope operation has a system, environment, peer, owner, data class and retention period.", "Inventory export reconciled to a deployment diagram"],
  ["A02", "policy", "Applicable rule", "The assessment identifies the authority, edition, effective date, operation and approved exceptions.", "Dated policy extract and applicability decision"],
  ["A03", "scope", "Boundaries", "Each hop, recipient and trust anchor is assessed separately for confidentiality and authenticity.", "Flow diagram with termination points and recovery paths"],
  ["A04", "pipeline", "Specification", "Each enabled profile has a version, identifier and parameter set. Draft variants have a documented disposition.", "Configuration and standards register with errata review"],
  ["A05", "implementation", "Provider", "The runtime uses the intended library, firmware, service and configuration on primary and failover hosts.", "Build record and redacted runtime provider report"],
  ["A06", "verification", "Assurance", "Any validation claim covers the actual version, environment, operating mode and service.", "Module certificate, security policy and service mapping"],
  ["A07", "kem", "Key establishment", "The protocol binds the exchange to the intended identity and applies the required confirmation and input checks.", "Interoperability report and protocol test results"],
  ["A08", "hybrid", "Combination rules", "Both required components participate. Unsupported peers cannot trigger an unapproved alternative.", "Policy plus outcomes for each peer capability class"],
  ["A09", "transport", "Live negotiation", "Full and resumed sessions, early data and inner connections satisfy their applicable policies.", "Dated, redacted handshake summaries per path"],
  ["A10", "signatures", "Signing semantics", "Signer and verifier agree on the exact bytes, context, parameter set and signing mode.", "Versioned fixtures and independent verification results"],
  ["A11", "pki", "Trust chain", "Issuance, proof of possession, path validation, renewal and revocation work on supported clients.", "Representative chains, trust stores and lifecycle test records"],
  ["A12", "formats", "Wire format", "Object identifiers, encodings, size limits and recipient semantics match the agreed profile.", "Independent format round trips and rejection results"],
  ["A13", "implementation", "Key custody", "Randomness, access control, separation, backup, rotation and destruction cover all private representations.", "Key policy, role assignments and lifecycle audit events"],
  ["A14", "signatures", "Stateful signing", "Concurrent signing, interruption and recovery preserve state uniqueness and capacity limits.", "Hardware policy, state accounting and continuity test"],
  ["A15", "examples", "Stored objects", "All recipients and retained envelopes have a migration decision. Historical evidence remains verifiable.", "Restore samples, renewal plan and exception register"],
  ["A16", "examples", "Boot and update", "Trust updates precede signer changes. The oldest supported verifier can update and recover under policy.", "Device matrix and signed release acceptance report"],
  ["A17", "verification", "Conformance", "Final-standard test data and independent implementations agree on supported and unsupported cases.", "Versioned vectors, test logs and peer versions"],
  ["A18", "verification", "Capacity", "Worst supported chains and realistic load stay within service and device limits.", "Measured bytes, memory, latency, retry rate and throughput"],
  ["A19", "migration", "Operations", "Telemetry identifies the actual profile, policy failures and remaining legacy use without retaining secrets.", "Coverage report with denominator, thresholds and alert owner"],
  ["A20", "migration", "Exit criteria", "Recovery preserves minimum policy. Legacy retirement and retesting have accountable owners and dates.", "Recovery exercise, exception expiry and closure evidence"],
];

export const states = ["Unreviewed", "Evidence accepted", "Gap", "Not applicable"];

function cell(value) {
  const text = String(value ?? "");
  // Keep user-supplied identifiers inert when opened in a spreadsheet.
  const safe = /^[\s\uFEFF]*[=+@-]|^[\t\r\n]/.test(text) ? "'" + text : text;
  return '"' + safe.replaceAll('"', '""') + '"';
}

export function worksheetCsv(scope, records, edition, url) {
  const header = ["Reference edition", "Scope", "ID", "Control", "Criterion", "Suggested evidence", "Status", "Evidence ID or reason", "Owner", "Due date", "Reference"];
  const rows = controls.map(([id, section, label, criterion, evidence]) => {
    const entry = records[id] ?? {};
    return [edition, scope, id, label, criterion, evidence, entry.status ?? states[0], entry.evidence, "", "", url + "#" + section];
  });
  return [header, ...rows].map(row => row.map(cell).join(",")).join("\r\n") + "\r\n";
}
