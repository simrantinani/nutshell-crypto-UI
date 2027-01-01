export const overviewSources = {
  intro: {title: "NIST · Post-quantum cryptography", stage: "Project overview", url: "https://csrc.nist.gov/projects/post-quantum-cryptography"},
  keys: {title: "NIST SP 800-57 Part 1 Rev. 5 · Key management", stage: "Final", url: "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final"},
};

export const overview = {
  id: "scope",
  title: "What changes in a system?",
  intro: "Post-quantum cryptography (PQC) comprises algorithms designed to protect information even in the presence of a large, fault-tolerant quantum computer. They run on conventional hardware. Quantum key distribution uses a physical quantum channel and is a separate technology.",
  blocks: [
    {
      heading: "Separate confidentiality from authenticity",
      paragraphs: [
        "The transition concerns the public-key operations on which systems depend. A service may use RSA or elliptic-curve signatures for identity, ephemeral Diffie–Hellman for key agreement and AES for records. Replacing one of these operations changes only part of the security claim.",
        "Confidentiality has a retrospective dimension. Someone who retains encrypted traffic today may be able to read it later. Compare the period of secrecy required for the data with the time needed to replace every relevant key-establishment path. For signatures, ask how long a verifier will trust a key or an update mechanism. A device may still accept firmware through a root embedded at manufacture years after its vendor has switched signing services.",
      ],
      refs: ["intro", "mProject", "mTimeline"],
    },
    {
      heading: "Map the operation to its replacement",
      paragraphs: [
        "The unit of review is an operation at a particular boundary. An algorithm name in a product inventory rarely identifies the key owner, the remote peer, the policy in force or the data protected.",
      ],
      table: {
        headers: ["Current use", "Transition decision", "Evidence to request"],
        rows: [
          ["DH or ECDH in a session", "Select an approved protocol group with a PQ component where required.", "Actual group at each termination point, including resumed sessions where applicable."],
          ["RSA key transport or ECDH for a stored envelope", "Use a specified KEM recipient profile and its key derivation and wrapping rules.", "Recipient metadata, retention period and a restore result from a migrated object."],
          ["RSA, ECDSA or EdDSA signatures", "Choose a signature and a profile understood by every verifier, including offline ones.", "Signer, verifier, trust anchors, chain and policy for older artifacts."],
          ["Symmetric encryption, MACs, hashing and derivation", "Assess each use against the profile’s key, digest, tag and nonce requirements. Keep approved symmetric primitives in their defined roles.", "Key origin and protection, usage limits, rotation and the public-key layer protecting any data keys."],
          ["Specialized public-key services", "Review threshold services, blind signatures, proofs and identity protocols individually. A plain signature replacement may lose essential functionality.", "Required properties, supported profile and an owner for any gap."],
        ],
      },
      refs: ["n203", "n204", "n205", "n227", "keys"],
    },
    {
      heading: "How to read a conformance claim",
      paragraphs: [
        "An algorithm standard defines operations on inputs and outputs. A protocol profile specifies how peers identify and combine them, encode keys and authenticate messages. A deployment policy decides where and when that profile is acceptable. A validation certificate covers a particular implementation and scope. Evidence for one layer cannot establish the others.",
        "For example, a connection can use post-quantum hybrid key establishment with a conventional certificate and handshake signature. Report those results separately. An application that terminates TLS at a gateway also needs evidence for the connection from the gateway to the origin.",
        "This reference distinguishes standards and published guidance from suggested review procedures. It covers general-purpose software, communications, PKI, storage and signing systems. Check live registries, errata, vendor support and local rules before relying on a profile. Document the edition and review date used for a decision.",
      ],
      refs: ["mAgility", "cavp", "cmvp", "pGroups"],
    },
  ],
};
