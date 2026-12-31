import { lookupLesson } from "./cheatsheets/lessons.js";
import { resolveTopic } from "./topicSearch.js";

// Share map descriptions and citations. Only supply extra copy for terms that
// need a simpler definition or whose map entry opens a lesson directly.
function term(name, expansion, location, definition) {
  const topic = resolveTopic("#topic/" + location);
  const { node } = topic;
  const entry = lookupLesson(node.id);
  const source = node.source ? node : entry.path.lessons[entry.index].source;
  return { name, expansion, topic, source, definition: definition ?? node.description };
}

export const glossary = [
  term("DLP", "Discrete logarithm problem", "HardnessAssumptions/dlog"),
  term("ECDLP", "Elliptic curve discrete logarithm problem", "HardnessAssumptions/ecdlp"),
  term("CDH", "Computational Diffie–Hellman", "HardnessAssumptions/cdh"),
  term("DDH", "Decisional Diffie–Hellman", "HardnessAssumptions/ddh"),
  term("SIS", "Short integer solution", "HardnessAssumptions/sis"),
  term("SVP", "Shortest vector problem", "HardnessAssumptions/svp"),
  term("SIVP", "Shortest independent vectors problem", "HardnessAssumptions/sivp"),
  term("CVP", "Closest vector problem", "HardnessAssumptions/cvp"),
  term("BDD", "Bounded distance decoding", "HardnessAssumptions/bdd"),
  term("LPN", "Learning parity with noise", "HardnessAssumptions/lpn"),
  term("HSP", "Hidden subgroup problem", "HardnessAssumptions/hsp"),
  term("PAKE", "Password-authenticated key exchange", "KeyExchange/spake2",
    "A protocol that uses a password to authenticate a session and establish a shared key. SPAKE2 is an example where both parties know the password."),
  term("SPAKE2", "Balanced password-authenticated key exchange", "KeyExchange/spake2"),
  term("SPAKE2+", "Augmented SPAKE2", "KeyExchange/spake2_plus"),
  term("OPAQUE", "Augmented password-authenticated key exchange", "KeyExchange/opaque"),
  term("PPT", "Probabilistic polynomial time", "AdversarialCapabilities/ppt"),
  term("QPT", "Quantum polynomial time", "AdversarialCapabilities/quantum"),
  term("Dolev–Yao", "Symbolic network model", "AdversarialCapabilities/dolev_yao"),
  term("Eavesdropper", "Passive network observer", "AdversarialCapabilities/eavesdropper"),
  term("Side channel", "Observable implementation behavior", "AdversarialCapabilities/physical",
    "A property of an implementation, such as execution time or power consumption, that may reveal information beyond the intended output."),

  term("Binary field", "Finite field with 2ⁿ elements", "MathematicalStructures/gf_2n"),
  term("Bilinear pairing", "Two source groups and a target group", "MathematicalStructures/bilinear_pairings"),
  term("Group action", "Transformations of a set", "MathematicalStructures/group_actions_functions"),
  term("LWE", "Learning with Errors", "MathematicalStructures/lwe_lattice"),
  term("QC-MDPC", "Quasi-cyclic moderate-density parity-check", "MathematicalStructures/qc_mdpc"),
  term("MQ", "Multivariate quadratic systems", "MathematicalStructures/mq_systems"),
  term("FRI", "Fast Reed–Solomon interactive oracle proof of proximity", "primitives/fri"),
  term("OT", "Oblivious transfer", "primitives/ot_1of2"),
  term("VDF", "Verifiable delay function", "primitives/vdf_rsa"),
  term("zk-SNARK", "Zero-knowledge succinct non-interactive argument of knowledge", "primitives/zk_snarks"),
  term("zk-STARK", "Zero-knowledge scalable transparent argument of knowledge", "primitives/zk_starks"),
  term("FROST", "Flexible Round-Optimized Schnorr Threshold", "signatures/frost"),
  term("KCI", "Key-compromise impersonation resistance", "SecurityGoalsAndProperties/kci_resistance"),
  term("VSS", "Verifiable secret sharing", "primitives/vss"),
  term("Unlinkability", "Privacy across actions", "SecurityGoalsAndProperties/unlinkability"),
  term("Shamir’s secret sharing", "Threshold recovery", "primitives/shamir"),
  term("Nonce", "Number used once", "AEAD/gcm",
    "An input used alongside the key and message. AES-GCM requires a different nonce for every encryption under the same key. The nonce can be public."),
  term("KEM", "Key encapsulation mechanism", "FormalSecurityModels/ind_cpa_kem",
    "A sender uses a public key to produce a shared secret and an encapsulation. The recipient uses a private key and the encapsulation to recover the secret."),
  term("Hash function", "Message digest", "primitives/sha256",
    "A function that maps a message to a digest. SHA-256, for example, produces 256 bits. Anyone can recompute it, so a digest alone cannot identify the sender."),
  term("Digital signature", "Signing and verification", "signatures/ed25519",
    "The signer uses a private key to sign a message. Someone with the corresponding public key can check the signature without learning the private key."),
  term("AEAD", "Authenticated encryption with associated data", "FormalSecurityModels/record_correctness",
    "Encrypts a message and authenticates both the ciphertext and any associated data. Associated data, such as a record identifier, remains unencrypted."),
  term("AES", "Advanced Encryption Standard", "primitives/aes",
    "A block cipher that transforms 128-bit blocks using a secret key. Applications use it in a mode such as GCM."),
  term("AES-GCM", "AES in Galois/Counter Mode", "AEAD/gcm",
    "Encrypts data and authenticates it together with optional visible information. Each encryption needs a unique nonce for its key."),
  term("AKE", "Authenticated key exchange", "FormalSecurityModels/ake_security"),
  term("Argon2", "Password hashing", "primitives/argon2"),
  term("ASN.1", "Abstract Syntax Notation One", "EncodingFormats/asn1"),
  term("Base64", "Binary-to-text encoding", "EncodingFormats/base64"),
  term("Blinding", "Randomizing an RSA operation", "SideChannelProtections/blinding"),
  term("CBOR", "Concise Binary Object Representation", "EncodingFormats/cbor"),
  term("Checksum", "Detecting accidental corruption", "SideChannelProtections/checksum_integrity"),
  term("Commitment", "Hiding and binding", "MathematicalStructures/commitment_schemes"),
  term("Confidentiality", "Message privacy", "FormalSecurityModels/record_privacy"),
  term("Constant-time comparison", "Comparing equal-length buffers", "SideChannelProtections/ct_memcmp"),
  term("Correctness", "Recovering the original message", "FormalSecurityModels/record_correctness"),
  term("CRS", "Common reference string", "ProofModelsAndTechniques/crs_model"),
  term("DER", "Distinguished Encoding Rules", "EncodingFormats/der"),
  term("DTLS", "Datagram Transport Layer Security", "Protocols/dtls"),
  term("ECDH", "Elliptic Curve Diffie-Hellman", "KeyExchange/ecdh"),
  term("ECIES", "Elliptic Curve Integrated Encryption Scheme", "asymmetric/ecies"),
  term("HPKE", "Hybrid Public Key Encryption", "asymmetric/hpke"),
  term("Ed25519", "Digital signatures", "signatures/ed25519",
    "A signature scheme in the EdDSA family. A signer uses a private key and verifiers use the matching public key."),
  term("Entropy", "Unpredictability", "KeyManagementEntropy/entropy_source",
    "A measure of uncertainty. A random bit generator needs a source of unpredictable input before it can produce secret keys."),
  term("Envelope encryption", "Data keys and wrapping keys", "DeploymentArchitectures/envelope_encryption"),
  term("EUF-CMA", "Existential unforgeability under chosen-message attack", "FormalSecurityModels/euf_cma"),
  term("HKDF", "HMAC-based extract-and-expand key derivation function", "primitives/hkdf",
    "Derives keys from input key material. Distinct context labels can separate keys for different jobs."),
  term("HMAC", "Keyed-hash message authentication code", "primitives/hmac"),
  term("HSM", "Hardware security module", "DeploymentArchitectures/hardware_module"),
  term("IND-CPA", "Indistinguishability under chosen-plaintext attack", "FormalSecurityModels/ind_cpa"),
  term("Integrity", "Ciphertext integrity (INT-CTXT)", "FormalSecurityModels/ae_ind_cpa_int_ctxt",
    "A receiver can detect unauthorized changes to protected data. Detecting a second use of an unchanged record requires a separate check."),
  term("JWE", "JSON Web Encryption", "EncodingFormats/jwe"),
  term("JWK", "JSON Web Key", "EncodingFormats/jwk"),
  term("JWS", "JSON Web Signature", "EncodingFormats/jws"),
  term("JWT", "JSON Web Token", "EncodingFormats/jwt"),
  term("Key rotation", "Changing keys", "DeploymentArchitectures/issuer_rotation"),
  term("KMS", "Key management service", "DeploymentArchitectures/managed_signer"),
  term("MAC", "Message authentication code", "FormalSecurityModels/uf_cma_mac",
    "A short tag computed with a shared secret. Anyone with that secret can check a tag and can also create one."),
  term("Masking", "Splitting sensitive values into shares", "SideChannelProtections/secret_sharing_masks"),
  term("ML-DSA", "Module-lattice-based digital signature algorithm", "primitives/mldsa"),
  term("ML-KEM", "Module-lattice-based key-encapsulation mechanism", "asymmetric/mlkem",
    "A NIST standard derived from Kyber. Two parties use it to establish shared key material."),
  term("OAuth 2.0", "Delegated authorization", "Protocols/oauth2"),
  term("OIDC", "OpenID Connect", "Protocols/openid_connect"),
  term("ORAM", "Oblivious RAM", "FormalSecurityModels/priv_oram"),
  term("PCBC", "Propagating cipher block chaining", "modes/pcbc"),
  term("PEM", "Privacy-Enhanced Mail textual encoding", "EncodingFormats/pem"),
  term("PIR", "Private information retrieval", "FormalSecurityModels/private_retrieval"),
  term("PRF", "Pseudorandom function", "FormalSecurityModels/prf_security"),
  term("PRG", "Pseudorandom generator", "FormalSecurityModels/prg_security"),
  term("PRP", "Pseudorandom permutation", "FormalSecurityModels/prp_security"),
  term("QUIC", "Transport protocol", "Protocols/quic"),
  term("Replay", "Repeated use of an authentic record", "FormalSecurityModels/record_replay"),
  term("ROM", "Random oracle model", "ProofModelsAndTechniques/random_oracle"),
  term("SAML", "Security Assertion Markup Language", "Protocols/saml"),
  term("SHA-256", "Secure Hash Algorithm, 256-bit output", "primitives/sha256"),
  term("SLH-DSA", "Stateless hash-based digital signature algorithm", "primitives/slhdsa"),
  term("Soundness", "Limits on accepting false claims", "FormalSecurityModels/zk_soundness"),
  term("SPKI", "SubjectPublicKeyInfo", "EncodingFormats/spki"),
  term("SSH", "Secure Shell", "Protocols/ssh2"),
  term("TLS", "Transport Layer Security", "Protocols/tls13",
    "A protocol that protects a connection between endpoints. A browser uses it to authenticate an HTTPS server and protect data in transit."),
  term("TOFU", "Trust on first use", "DesignTrustModels/tofu"),
  term("Trust anchor", "Starting point for verification", "DesignTrustModels/trust_anchor"),
  term("UC", "Universal composability", "FormalSecurityModels/uc_model"),
  term("X.509", "Public key certificates", "EncodingFormats/x509",
    "A certificate format that links a public key to a subject. A verifier checks the certificate path and whether the identity fits its purpose."),
  term("X25519", "Key agreement", "KeyExchange/x25519"),
  term("XEX", "XOR-encrypt-XOR", "modes/xex"),
  term("Zero knowledge", "ZK proofs and simulation", "ProofModelsAndTechniques/zero_knowledge_simulation"),
].sort((a, b) => a.name.localeCompare(b.name, "en"));

const compact = text => text.normalize("NFKC").toLowerCase().replace(/([a-z0-9])\+/g, "$1plus").replace(/[^a-z0-9]/g, "");

export function findTerms(query) {
  if (!query.trim()) return glossary;
  const key = compact(query);
  if (!key) return [];
  const words = query.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  const ranked = [[], [], [], []];
  for (const entry of glossary) {
    const name = compact(entry.name);
    const expansion = compact(entry.expansion);
    const full = name + " " + expansion + " " + compact(entry.definition);
    if (key === name || key === expansion) ranked[0].push(entry);
    else if (name.startsWith(key)) ranked[1].push(entry);
    else if (name.includes(key) || expansion.includes(key)) ranked[2].push(entry);
    else if (words.length && words.every(word => full.includes(word))) ranked[3].push(entry);
  }
  return ranked.flat();
}

function lesson(id) {
  const { path, index } = lookupLesson(id);
  return path.lessons[index];
}

function theoryStep(id, question, example, limit) {
  const { node } = resolveTopic("#topic/ProofModelsAndTechniques/" + id);
  return { id, title: node.name, source: node, question, answer: node.description, example, limit };
}

export const routes = [
  {
    id: "beginner", name: "Authentication",
    goal: "Server authentication in TLS, certificate validation and trust anchors.",
    lessons: ["protection", "tls13", "x509", "trust_anchor", "local_verification"].map(lesson),
  },
  {
    id: "developer", name: "Implementation",
    goal: "Authenticated encryption, associated data, key wrapping and rotation.",
    lessons: ["gcm", "tink_record", "tink_context", "aes_kw", "tink_storage", "tink_rotation"].map(lesson),
  },
  {
    id: "theory", name: "Security proofs",
    goal: "Correctness, confidentiality, integrity and the scope of a proof.",
    lessons: [
      ...["record_correctness", "record_privacy", "ae_ind_cpa_int_ctxt", "record_replay"].map(lesson),
      theoryStep("sequence_of_games", "What is the role of a sequence of games?",
        "The initial experiment models the protocol. Successive experiments replace individual components, with a justification for each transition.",
        "Check that the final experiment still measures the event the original claim was about."),
      theoryStep("concrete_bound", "Which parameters enter the bound?",
        "A bound expressed in terms of the number of records encrypted under one key applies to the aggregate across all processes sharing that key.",
        "Applying a single-key bound to a system with several independent keys requires a separate argument."),
    ],
  },
];
