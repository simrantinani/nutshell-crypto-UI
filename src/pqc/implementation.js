export const implementationSources = {
  osslKem: {title: "OpenSSL 3.5 · EVP_PKEY-ML-KEM", stage: "Provider manual", url: "https://docs.openssl.org/3.5/man7/EVP_PKEY-ML-KEM/"},
  osslSig: {title: "OpenSSL 3.5 · EVP_SIGNATURE-ML-DSA", stage: "Provider manual", url: "https://docs.openssl.org/3.5/man7/EVP_SIGNATURE-ML-DSA/"},
  goKem: {title: "Go · crypto/mlkem", stage: "API documentation", url: "https://pkg.go.dev/crypto/mlkem"},
  goTls: {title: "Go · crypto/tls", stage: "API documentation", url: "https://pkg.go.dev/crypto/tls"},
  jdk: {title: "Oracle JDK 25 · Security providers", stage: "Provider manual", url: "https://docs.oracle.com/en/java/javase/25/security/oracle-providers.html"},
  cavp: {title: "NIST · Cryptographic Algorithm Validation Program", stage: "Validation program", url: "https://csrc.nist.gov/projects/cryptographic-algorithm-validation-program"},
  cmvp: {title: "NIST · Validated modules", stage: "Live registry", url: "https://csrc.nist.gov/projects/cryptographic-module-validation-program/validated-modules"},
  acKem: {title: "NIST ACVP · ML-KEM test specification", stage: "Test protocol", url: "https://pages.nist.gov/ACVP/draft-celi-acvp-ml-kem.html"},
  acSig: {title: "NIST ACVP · ML-DSA test specification", stage: "Test protocol", url: "https://pages.nist.gov/ACVP/draft-celi-acvp-ml-dsa.html"},
  archive: {title: "RFC 4998 · Evidence Record Syntax", stage: "RFC", url: "https://www.rfc-editor.org/rfc/rfc4998.html"},
  firmware: {title: "NIST SP 800-193 · Platform firmware resiliency", stage: "Final", url: "https://csrc.nist.gov/pubs/sp/800/193/final"},
  manifest: {title: "RFC 9124 · Firmware update manifests", stage: "Informational", url: "https://www.rfc-editor.org/rfc/rfc9124.html"},
};

export const implementationSections = [
  {
    id: "implementation",
    title: "Implementation and key management",
    intro: "Begin with the protocol and the relying party. Choose a maintained implementation of the agreed profile. Keep algorithm choice, minimum acceptable policy and the provider’s actual capabilities independently observable.",
    blocks: [
      {
        heading: "Specify a complete interface",
        paragraphs: [
          "Record the protocol and revision, parameter set, identifier on the wire, byte encoding, key purpose, permitted peers, key lifetime and error handling. For a signature, include the context and message representation. For a KEM, include the key schedule, identities and the point at which the application may accept the result.",
          "Use the protocol library’s implementation of the whole exchange where available. Implementing a protocol from the raw operations leaves decisions about transcript binding, key confirmation and failure handling to the application. Keep test-only deterministic interfaces out of production builds.",
        ],
        refs: ["n227", "nFAQ", "mAgility"],
      },
      {
        heading: "Provider interfaces and version boundaries",
        paragraphs: [
          "These examples identify specific interfaces to inspect. They are neither minimum supported patch levels nor statements of validation. Pin the deployed build, security updates, linked libraries, provider order, build flags and runtime settings in the assessment record.",
        ],
        table: {
          headers: ["Environment", "Interface", "Deployment check"],
          rows: [
            ["OpenSSL 3.5", "EVP_PKEY for ML-KEM and the ML-DSA signature interface", "Identify the provider selected at runtime. Test import and export of the intended seed or expanded representation. Check the signature context-string and message encoding."],
            ["Go", "crypto/mlkem and crypto/tls", "Go 1.24 added X25519MLKEM768 to the TLS defaults. Check CurvePreferences, build version and runtime settings, then observe the selected group. A crypto/mlkem key operation alone says nothing about TLS."],
            ["Oracle JDK 25", "SunJCE KEM for ML-KEM and SUN Signature for ML-DSA", "Record the provider and explicit parameter set. Verify imported keys, encoded signatures and cross-provider behavior. Check TLS support separately from JCA availability."],
            ["HSM or managed key service", "Key generation, decapsulation, signing and recovery mechanisms", "Verify firmware, service region, mechanism IDs, key attributes, export policy, quotas, backup format and support on the failover system."],
          ],
        },
        refs: ["osslKem", "osslSig", "goKem", "goTls", "jdk"],
      },
      {
        heading: "Control the complete life of a key",
        paragraphs: [
          "Generate keys with the provider’s production random source inside the intended trust boundary. Establish which service can create, use, wrap, export, rotate and destroy each key. Separate signing and decapsulation keys, test and production identities, and online and offline roles.",
          "A seed that regenerates a private key is private key material. Include seed copies, expanded caches, snapshots, replicas and disaster recovery media in the controls. For a non-exportable key, verify the backup and replication mechanism without exporting the key into application memory.",
          "Label each key with an immutable version and purpose. Publish new verification material before changing signers. Test decryption of retained objects before removing old keys. Keep a record of destruction or the approved reason for retaining a restricted recovery key.",
        ],
        refs: ["keys", "nFAQ", "n208"],
      },
      {
        heading: "Implementation assurance",
        paragraphs: [
          "Ask the supplier which implementations run on each processor, including fallback code paths. Request evidence of review for secret-dependent behavior, fault handling, randomness, memory lifetime and failure semantics. Establish which guarantees apply to the exact build and hardware in service.",
          "Check that the application enforces input bounds and required encodings before accepting an object. Errors should terminate the operation according to the profile. Keep diagnostic logs free of private keys, seeds, shared secrets and decrypted payloads. Track upstream advisories through a named owner and retain the ability to deploy a replacement provider.",
        ],
        refs: ["n203", "n204", "n205", "mAgility"],
      },
    ],
  },
  {
    id: "examples",
    title: "Three deployment reviews",
    intro: "The following examples illustrate how to turn a technical observation into a bounded finding. The conclusions depend on the evidence available for each system.",
    blocks: [
      {
        heading: "A TLS service behind a gateway",
        paragraphs: [
          "Suppose the external connection negotiates X25519MLKEM768 and the gateway presents an ECDSA certificate. The gateway then connects to the application using X25519. Record hybrid establishment on the external leg, conventional authentication there and conventional establishment on the internal leg. The application path as a whole does not meet a policy requiring hybrid establishment on every leg.",
          "In RFC 10024 the client share for this group contains 1,184 + 32 = 1,216 bytes and the server share contains 1,088 + 32 = 1,120 bytes. Relative to a single 32-byte X25519 share in each direction, the difference is 2,272 bytes. This calculation excludes framing, additional offers, certificates, retries and transport overhead.",
          "Measure full handshakes, session resumption and early data separately. Early data uses secrets derived before the new server share arrives. An observed hybrid exchange later in the handshake cannot by itself support the same confidentiality claim for earlier bytes.",
        ],
        refs: ["pGroups", "pTls"],
      },
      {
        heading: "An archive with multiple recipients",
        paragraphs: [
          "An encrypted object has one data-encryption key and two recipient entries. Adding a PQ recipient leaves the older route to the same key intact. Account for every recipient, recovery service, escrow copy and older copy of the envelope.",
          "Determine whether the format permits rewrapping without changing the authenticated content. Rewrapping changes how a data key is protected. If policy requires a fresh data key, re-encrypt the content using the approved format. Neither procedure changes copies already distributed. Record how residual exposure was assessed.",
          "Keep evidence of successful restores for each retained format and an explicit retirement plan for old recipients. For signed archives preserve the original bytes, timestamps, chain and historical validation data. Plan evidence renewal before the existing evidence loses validity. A new signature alone cannot establish when the original was made.",
        ],
        refs: ["keys", "n227", "archive"],
      },
      {
        heading: "A signed firmware release",
        paragraphs: [
          "Start with the verifier in the oldest supported device. Identify immutable code, replaceable trust stores, update and recovery partitions, signature capacity and the authority that can modify each component. Updating the build server does not update a verifier in ROM.",
          "Stage verifier and trust-anchor updates under the existing authorized process. Demonstrate acceptance of the new release, rejection of unauthorized versions and recovery after a failed installation. If two signatures are carried, document which signatures each device generation requires and how the transition rule expires.",
          "Distinguish a device that can update its application verifier from one that must continue to rely on a conventional boot root. Where replacement is necessary, record the affected models, owner, support period and compensating measures.",
        ],
        refs: ["firmware", "manifest", "n208"],
      },
    ],
  },
  {
    id: "verification",
    title: "Testing and validation",
    intro: "A successful round trip between two copies of the same implementation can reproduce a shared mistake. Use independent evidence at the primitive, format, protocol and operational layers.",
    blocks: [
      {
        heading: "Build a reproducible acceptance matrix",
        paragraphs: [
          "For each row, record the test build, independent peer, environment, fixture version, expected behavior, observed behavior and evidence location. Use isolated test keys and synthetic data. Repeat the relevant cases after an upgrade, configuration change or failover.",
        ],
        table: {
          headers: ["Layer", "Coverage", "Acceptance evidence"],
          rows: [
            ["Primitive", "Applicable final-standard vectors for each enabled parameter set, including key generation and validation operations.", "Vector edition and results. For randomized signatures use the specified test inputs or verify the signature instead of expecting identical bytes."],
            ["Encoding", "Cross-import keys and containers between independent providers. Exercise permitted forms and invalid lengths, identifiers or contexts.", "Successful interoperability for permitted combinations. Documented errors for unsupported formats and invalid signatures."],
            ["Protocol", "Required and optional profiles, peer without the required capability, certificate renewal, session resumption, middleboxes and backend connections.", "Actual negotiated identifiers and authorized identity. No unapproved fallback. Expected failure when a required profile is unavailable."],
            ["Resources", "Representative request sizes, loss, latency, concurrency, constrained devices and certificate chains.", "Handshake bytes, fragmentation, retries, peak memory, CPU, signing throughput, p50 and p99 latency against pre-agreed budgets."],
            ["Continuity", "Key rollover, backup recovery, lost region, provider outage and rollback to a permitted version.", "Service recovery time, retained-object readability, effective revocation, alert delivery and unchanged minimum policy."],
          ],
        },
        refs: ["acKem", "acSig", "mProject", "mAgility"],
      },
      {
        heading: "Read validation certificates narrowly",
        paragraphs: [
          "The NIST Cryptographic Algorithm Validation Program (CAVP) concerns algorithm implementations. The Automated Cryptographic Validation Protocol (ACVP) defines exchanges for testing them. Local use of published vectors does not confer a validation.",
          "Where FIPS 140-3 applies, look up the cryptographic module under the Cryptographic Module Validation Program (CMVP). Match the certificate status, module name and version, operational environment, security policy, approved services and any caveats. Trace the actual application call to the service inside that boundary. Check whether the specific PQ operation is covered.",
          "Retain the dated registry record and a redacted configuration extract with the conclusion. If only an algorithm certificate or a roadmap is available, state precisely which evidence is missing. Treat deployment authorization, protocol conformance and module validation as distinct findings.",
        ],
        refs: ["cavp", "cmvp"],
      },
    ],
  },
];
