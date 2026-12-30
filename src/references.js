// Dates belong to this review batch. Override reviewed on individual records
// when rechecking them, without changing the date on unrelated documents.
const initialReview = "2026-12-30";

function publication(id, name, description, reference, source, stage, reviewed = initialReview) {
  return { id, name, description, reference, source, stage, reviewed, nodes: [] };
}

function nist(id, name, description, reference, path) {
  return publication(id, name, description, reference, "https://csrc.nist.gov/pubs/" + path + "/final", "Final");
}

function iso(id, name, description, edition, number) {
  return publication(id, name, description, "ISO/IEC " + edition, "https://www.iso.org/standard/" + number + ".html", "Published");
}

function rfc(id, name, description, number, stage) {
  return publication(id, name, description, "RFC " + number, "https://www.rfc-editor.org/info/rfc" + number, stage);
}

function draft(id, name, description, slug) {
  return publication(id, name, description, slug, "https://datatracker.ietf.org/doc/" + slug + "/", "Internet-Draft");
}

export const entropy = nist("entropy_source", "Entropy sources", "How random bit generators obtain and assess unpredictable inputs.", "SP 800-90B", "sp/800/90/b");
export const randomBits = nist("random_bits", "Random bit generators", "How entropy sources and deterministic generators work together.", "SP 800-90C", "sp/800/90/c");
export const wrapping = nist("key_wrap", "Key wrapping", "AES-KW and AES-KWP protect the confidentiality and integrity of key material.", "SP 800-38F", "sp/800/38/f");
export const lifecycle = nist("key_lifecycle", "Key management", "Guidance on how keys are used, protected, retired and recovered.", "SP 800-57 Part 1 Rev. 5", "sp/800/57/pt1/r5");
export const cms = rfc("cms", "Cryptographic Message Syntax", "Section 6.3 defines the byte padding used with block-oriented encryption in CMS.", 5652, "Internet Standard");
export const aead = rfc("aead", "Authenticated encryption with associated data", "An interface for encrypting a message while authenticating both the message and additional visible data.", 5116, "Proposed Standard");
export const sha256 = nist("sha256", "SHA-256", "A SHA-2 hash function that produces a 256-bit digest.", "FIPS 180-4", "fips/180-4/upd1");
export const hmac = rfc("hmac", "HMAC", "A message authentication code built from a hash function and a shared secret key.", 2104, "Informational");
export const gcm = nist("nist800_38d", "GCM and GMAC", "GCM provides authenticated encryption with associated data. GMAC provides authentication only.", "SP 800-38D", "sp/800/38/d");
export const aes = nist("aes", "AES", "Block cipher with a 128-bit block size. The 2023 editorial update preserves the algorithm.", "FIPS 197", "fips/197");
export const mlkem = nist("mlkem", "ML-KEM", "NIST’s key encapsulation standard derived from Kyber.", "FIPS 203", "fips/203");
export const mldsa = nist("mldsa", "ML-DSA", "NIST’s lattice-based signature standard derived from Dilithium.", "FIPS 204", "fips/204");
export const slhdsa = nist("slhdsa", "SLH-DSA", "NIST’s stateless hash-based signature standard derived from SPHINCS+.", "FIPS 205", "fips/205");
export const ascon = nist("ascon_aead128", "Ascon-AEAD128", "Lightweight authenticated encryption for constrained devices. Ascon-128a is an earlier version.", "SP 800-232", "sp/800/232");
export const argon2 = rfc("argon2", "Argon2", "Memory-hard password hashing, including Argon2id.", 9106, "Informational");
export const hkdf = rfc("hkdf", "HKDF", "Key derivation using HMAC in extract and expand steps.", 5869, "Informational");
export const tls13 = rfc("tls13", "TLS 1.3", "The core handshake and record protocol for Transport Layer Security version 1.3.", 8446, "Proposed Standard");
export const hybridTls = rfc("pq_tls", "Hybrid key agreement for TLS 1.3", "Combines an elliptic-curve exchange with ML-KEM in the TLS handshake.", 10024, "Proposed Standard");
export const mlkemTls = draft("mlkem_tls", "Standalone ML-KEM for TLS 1.3", "Proposes ML-KEM groups without a traditional exchange. See RFC 10024 for hybrid groups.", "draft-ietf-tls-mlkem");
export const mlkemIke = draft("pq_ikev2", "ML-KEM for IKEv2", "Proposes ML-KEM key exchange for Internet Key Exchange version 2.", "draft-ietf-ipsecme-ikev2-mlkem");

export const x25519 = rfc("x25519", "X25519", "An elliptic-curve Diffie–Hellman function for key agreement. RFC 7748 also defines X448.", 7748, "Informational");
export const ed25519 = rfc("ed25519", "Ed25519", "An EdDSA signature scheme. RFC 8032 also specifies Ed448.", 8032, "Informational");
export const rsaSchemes = rfc("pkcs1_schemes", "RSA schemes", "PKCS #1 specifies distinct schemes for encryption and signatures, including RSA-OAEP and RSA-PSS.", 8017, "Informational");
export const dss = nist("dss", "Digital Signature Standard", "Covers RSA, ECDSA and EdDSA. The standard retains DSA only for verifying existing signatures.", "FIPS 186-5", "fips/186-5");
export const stateful = nist("stateful_signatures", "Stateful hash-based signatures", "LMS and XMSS have different multi-tree variants, HSS and XMSSMT respectively.", "SP 800-208", "sp/800/208");
export const lms = rfc("lms_hss", "LMS and HSS", "LMS combines one-time signatures in a tree. HSS arranges multiple LMS trees in a hierarchy.", 8554, "Informational");
export const chacha = rfc("chacha20_poly1305", "ChaCha20-Poly1305", "Combines the ChaCha20 stream cipher with Poly1305 to authenticate the ciphertext and associated data.", 8439, "Informational");
export const gcmSiv = rfc("gcm_siv", "AES-GCM-SIV", "A distinct AEAD construction designed to limit the impact of accidental nonce reuse. Use a fresh nonce for each encryption.", 8452, "Informational");
export const rc4Policy = rfc("rc4_policy", "RC4 in TLS", "TLS clients and servers must not negotiate RC4 cipher suites.", 7465, "Proposed Standard");
export const hqcSelection = nist("hqc_selection", "HQC selection report", "NIST selected HQC for standardization in 2025. This report records the decision and does not specify an implementation.", "NIST IR 8545", "ir/8545");

export const StandardsByTopic = {
  id: "standards",
  name: "Standards & References",
  nodes: [
    {
      id: "modules", name: "Cryptographic modules and policy",
      nodes: [
        nist("fips140_3", "Module security", "US federal security requirements for cryptographic modules.", "FIPS 140-3", "fips/140-3"),
        iso("iso19790", "Module security requirements", "International requirements for cryptographic modules, 2025 edition.", "19790:2025", 82423),
        publication("bsi_tr_03116", "Communications in German federal projects", "German-language guidance on cryptographic requirements for communications, including TLS.", "BSI TR-03116-4", "https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Publikationen/TechnischeRichtlinien/TR03116/BSI-TR-03116-4.pdf?__blob=publicationFile&v=", "Technical guideline"),
      ],
    },
    {
      id: "encryption", name: "Encryption and storage",
      nodes: [
        aes, cms,
        nist("nist800_38a", "Block cipher modes", "Confidentiality modes including CBC and CTR. This link points to the final edition.", "SP 800-38A", "sp/800/38/a"),
        nist("nist800_38e", "XTS-AES", "Protects the confidentiality of data on storage devices. XTS does not authenticate the data or its source.", "SP 800-38E", "sp/800/38/e"),
        iso("iso18033", "Encryption terminology", "General concepts and definitions for the encryption algorithms series.", "18033-1:2021", 76156),
      ],
    },
    {
      id: "public-key", name: "Public keys and signatures",
      nodes: [
        x25519, ed25519, rsaSchemes, dss, stateful, lms,
        nist("nist800_56a", "Key establishment", "Pairwise schemes using finite fields and elliptic curves.", "SP 800-56A Rev. 3", "sp/800/56/a/r3"),
        nist("nist800_56b", "RSA key establishment", "Pairwise key agreement and key transport using RSA.", "SP 800-56B Rev. 2", "sp/800/56/b/r2"),
        iso("iso14888", "Digital signatures with appendix", "General framework for signatures where the verifier also receives the message.", "14888-1:2008", 44226),
        iso("iso18033_2", "Asymmetric ciphers", "Public-key encryption schemes. The catalogue lists amendments to this edition.", "18033-2:2006", 37971),
      ],
    },
    {
      id: "authenticated", name: "Authenticated encryption",
      nodes: [
        aead, gcm, chacha, gcmSiv,
        iso("iso19772", "Authenticated encryption mechanisms", "International specification covering mechanisms for confidentiality and authenticity.", "19772:2020", 81550),
        ascon,
      ],
    },
    {
      id: "keys", name: "Randomness and key management",
      nodes: [
        entropy, randomBits, wrapping, lifecycle,
        nist("nist800_90a", "Deterministic random bit generators", "DRBG mechanisms using cryptographic primitives.", "SP 800-90A Rev. 1", "sp/800/90/a/r1"),
      ],
    },
    {
      id: "derivation", name: "Hashing, authentication and key derivation",
      nodes: [
        nist("nist800_108", "Key derivation functions", "Deriving key material with pseudorandom functions, including HMAC, CMAC and KMAC.", "SP 800-108 Rev. 1", "sp/800/108/r1/upd1"),
        nist("nist800_133", "Key generation", "Guidance on generating cryptographic keys.", "SP 800-133 Rev. 2", "sp/800/133/r2"),
        sha256, hmac, hkdf,
        argon2,
      ],
    },
    {
      id: "protocols", name: "Protocols and encoding",
      nodes: [
        tls13, rc4Policy,
        rfc("rfc5280", "X.509 certificates", "Internet profile for certificates and certificate revocation lists.", 5280, "Proposed Standard"),
        rfc("rfc7515", "JSON Web Signature (JWS)", "Represents signed or MAC-protected content.", 7515, "Proposed Standard"),
        rfc("rfc7516", "JSON Web Encryption (JWE)", "Represents encrypted content using JSON-based structures.", 7516, "Proposed Standard"),
        rfc("rfc7517", "JSON Web Key (JWK)", "Represents cryptographic keys and key sets in JSON.", 7517, "Proposed Standard"),
        rfc("rfc9180", "Hybrid Public Key Encryption (HPKE)", "Combines key encapsulation, key derivation and authenticated encryption. Hybrid here refers to public-key and symmetric techniques.", 9180, "Informational"),
      ],
    },
    {
      id: "post-quantum", name: "Post-quantum cryptography",
      nodes: [
        mlkem, mldsa, slhdsa, hqcSelection, hybridTls, mlkemTls, mlkemIke,
        publication("etsi_qsc", "Quantum-safe migration", "ETSI’s 2020 report on planning a transition to quantum-safe systems.", "ETSI TR 103 619 V1.1.1", "https://www.etsi.org/deliver/etsi_tr/103600_103699/103619/01.01.01_60/tr_103619v010101p.pdf", "Technical report"),
      ],
    },
  ],
};

export function filterReferences(query) {
  const terms = query.toLowerCase().trim().split(/\s+/);
  return StandardsByTopic.nodes.map(group => ({
    ...group,
    nodes: group.nodes.filter(item => {
      const text = [group.name, item.name, item.reference, item.stage, item.description,
        item.source.includes("csrc.nist.gov") ? "NIST" : ""].join(" ").toLowerCase();
      return terms.every(term => (/^\d+$/.test(term) ? item.reference : text).includes(term));
    }),
  })).filter(group => group.nodes.length);
}
