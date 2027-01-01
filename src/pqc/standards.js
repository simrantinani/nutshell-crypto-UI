// Raw octet lengths from FIPS 203 Table 3, FIPS 204 Table 2 and RFC 9909 Table 1.
// Container sizes belong to the profile that encodes each object.
export const standardsSources = {
  n203: { title: "FIPS 203 · ML-KEM", stage: "Final", url: "https://csrc.nist.gov/pubs/fips/203/final" },
  n204: { title: "FIPS 204 · ML-DSA", stage: "Final", url: "https://csrc.nist.gov/pubs/fips/204/final" },
  n205: { title: "FIPS 205 · SLH-DSA", stage: "Final", url: "https://csrc.nist.gov/pubs/fips/205/final" },
  n227: { title: "NIST SP 800-227 · Key encapsulation", stage: "Final", url: "https://csrc.nist.gov/pubs/sp/800/227/final" },
  n208: { title: "NIST SP 800-208 · Stateful hash-based signatures", stage: "Final", url: "https://csrc.nist.gov/pubs/sp/800/208/final" },
  nErrata: { title: "RFC 9958 · Corrected tables, erratum 9039", stage: "Informational", url: "https://www.rfc-editor.org/rfc/inline-errata/rfc9958.html" },
  nFAQ: { title: "NIST · PQC implementation FAQs", stage: "Guidance", url: "https://csrc.nist.gov/projects/post-quantum-cryptography/faqs" },
  nProject: { title: "NIST · PQC standardization process", stage: "Project status", url: "https://csrc.nist.gov/Projects/post-quantum-cryptography/post-quantum-cryptography-standardization" },
  nRound: { title: "NIST · Third round of additional signatures", stage: "Under evaluation", url: "https://csrc.nist.gov/news/2026/nist-advances-9-candidates-to-the-3rd-round-of-pqc" },
};

export const standardsSections = [
  {
    id: "kem",
    title: "Key establishment with ML-KEM",
    intro: "A key-encapsulation mechanism (KEM) establishes a secret between two parties. The application supplies a public key to the encapsulation operation. It receives a fresh secret for local use and a ciphertext to send to the key owner.",
    blocks: [
      {
        heading: "From a key pair to traffic keys",
        paragraphs: [
          "The recipient generates an encapsulation key and a private decapsulation key. The sender obtains the encapsulation key through the protocol, encapsulates once and transmits the resulting ciphertext. For a correctly formed exchange, the recipient recovers the same secret by decapsulating with the matching private key.",
          "Anyone with the public key can encapsulate. The protocol must establish whose key it is and, where required, who sent the ciphertext. An authenticated handshake can bind both values to the identities and negotiated algorithms in its transcript. Its key schedule derives separate traffic keys for each direction.",
          "ML-KEM is the module-lattice construction derived from CRYSTALS-Kyber. The internal encryption primitive in FIPS 203 is a component of the KEM. Applications should use the provider’s public encapsulation and decapsulation operations. For stored data, use an envelope format that specifies how to protect the content key.",
        ],
        refs: ["n203", "n227"],
      },
      {
        heading: "What the encapsulation key contains",
        paragraphs: [
          "ML-KEM represents its data using vectors of polynomials. Each polynomial has 256 coefficients, with arithmetic modulo 3,329. The parameter sets use two, three or four polynomials per vector. A public seed allows the parties to reconstruct a much larger matrix locally.",
          "For ML-KEM-768 the encapsulation key contains three encoded polynomials and a 32-byte matrix seed. At 12 bits per coefficient this takes 3 × 256 × 12 ÷ 8 + 32 = 1,184 bytes. The ciphertext encodes a different pair of objects. Its three vector components use 10 bits per coefficient and the last polynomial uses 4, giving 1,088 bytes. This explains why a buffer sized for one object cannot define the format of the other.",
          "During encapsulation, fresh random input and the public key determine a secret and the randomness used by the internal encryption step. Decapsulation recovers a candidate input and checks it by reproducing the ciphertext. The agreement protocol consumes the resulting secret. Applications never receive the candidate input.",
        ],
        refs: ["n203"],
      },
      {
        heading: "ML-KEM parameter sets",
        paragraphs: [
          "NIST recommends ML-KEM-768 as the default. Check the applicable protocol and assurance profile before selecting a set. The category is NIST’s classification of the parameter set. All object lengths below are bytes, excluding protocol fields and key containers.",
          "For ML-KEM-768 the two public objects add 2,272 bytes across the exchange. The 32-byte shared secret stays local. For ML-KEM-1024 the ciphertext occupies 1,568 bytes, as confirmed by the correction to Table 4 of RFC 9958.",
        ],
        table: {
          headers: ["Set", "Category", "Public key", "Private key", "Ciphertext", "Secret"],
          rows: [
            ["ML-KEM-512", "1", "800", "1,632", "768", "32"],
            ["ML-KEM-768", "3", "1,184", "2,400", "1,088", "32"],
            ["ML-KEM-1024", "5", "1,568", "3,168", "1,568", "32"],
          ],
        },
        refs: ["n203", "mTimeline", "nErrata"],
      },
      {
        heading: "What a successful decapsulation establishes",
        paragraphs: [
          "FIPS 203 §§7.2–7.3 specify checks on the input lengths, the encoding of the encapsulation key and the hash embedded in the expanded decapsulation key. Identify where the provider performs each check. Preserve explicit errors on malformed inputs or key import failures.",
          "For a ciphertext of the right length that fails the internal consistency check, ML-KEM returns a substitute secret. This is implicit rejection. Keep the internal decision private. A returned 32-byte value alone gives no assurance that the parties share a key. Require the key confirmation or authenticated decryption specified by the protocol before accepting data.",
        ],
        refs: ["n203", "n227"],
      },
      {
        heading: "Key lifetime and recovery",
        paragraphs: [
          "A protocol that uses an ephemeral decapsulation key can erase it after the exchange. A service that keeps a long-lived recipient key to open stored envelopes must preserve access through the retention period or migrate the envelopes before retiring that key. Record the destruction policy separately for each use.",
          "The private-key lengths in the table refer to expanded keys. NIST also permits an ML-KEM provider to store a 64-byte seed consisting of two 32-byte components. The seed can regenerate the key. Apply the same access controls, backup restrictions and destruction procedures to both representations.",
        ],
        refs: ["nFAQ", "n203", "n227"],
      },
    ],
  },
  {
    id: "signatures",
    title: "Digital signatures",
    intro: "A verifier needs the signed bytes, signature, public key and precise verification profile. A valid signature establishes a relationship among these inputs. Trust in the signer also depends on key provenance and authorization for the specific operation.",
    blocks: [
      {
        heading: "ML-DSA",
        paragraphs: [
          "FIPS 204 specifies a module-lattice signature scheme derived from CRYSTALS-Dilithium. Each parameter set fixes the public key, expanded private key and signature lengths in bytes. The digits in the name denote two matrix dimensions. NIST recommends ML-DSA-65 as the default.",
          "A provider can keep a 32-byte seed instead of the expanded private key. Record which representation crosses each interface. For ML-DSA-44, NIST’s category 2 designation depends on an approved random bit generator with at least 192 bits of security. Its guidance assigns category 1 when the approved generator falls below this threshold.",
        ],
        table: {
          headers: ["Set", "Category", "Public key", "Private key", "Signature"],
          rows: [
            ["ML-DSA-44", "2", "1,312", "2,560", "2,420"],
            ["ML-DSA-65", "3", "1,952", "4,032", "3,309"],
            ["ML-DSA-87", "5", "2,592", "4,896", "4,627"],
          ],
        },
        refs: ["n204", "nFAQ", "mTimeline"],
      },
      {
        heading: "What an ML-DSA verifier checks",
        paragraphs: [
          "The signer forms a temporary commitment and hashes a representation of it with a value bound to the public key and the encoded message. This determines a challenge. The response combines a private signing value with temporary masking material. The signer retries internally until the response and auxiliary data meet the standard’s bounds.",
          "The signature contains the challenge digest, the response and a compact hint. Using the public key and the hint, the verifier reconstructs the relevant high bits of the commitment, recomputes the challenge digest and checks the required bounds and encoding. This is why both parties must agree on the exact bytes of the message and the context, even when two serializations represent the same application object.",
        ],
        refs: ["n204"],
      },
      {
        heading: "SLH-DSA",
        paragraphs: [
          "FIPS 205 specifies a stateless hash-based signature scheme derived from SPHINCS+. A signature includes the material needed to authenticate a path through a hierarchy of hash trees. This permits small public keys at the cost of much larger signatures.",
          "Part of a randomized message digest selects a key in a forest of small trees (FORS). The selected key signs another part of the digest. A hierarchy of trees, using Winternitz one-time signatures (WOTS+) and authentication paths, authenticates the resulting FORS public key up to the public root. Verification recomputes that root. There is no persistent next-leaf counter for the application to synchronize.",
          "Each row covers two distinct parameter sets, one using SHA2 and one using SHAKE. The full name includes the hash family, as in SLH-DSA-SHAKE-192s. The suffix s favours smaller signatures and f favours faster key generation and signing. Measure verification separately. The figures are bytes.",
        ],
        table: {
          headers: ["Suffix", "Category", "Public key", "Private key", "Signature"],
          rows: [
            ["128s", "1", "32", "64", "7,856"],
            ["128f", "1", "32", "64", "17,088"],
            ["192s", "3", "48", "96", "16,224"],
            ["192f", "3", "48", "96", "35,664"],
            ["256s", "5", "64", "128", "29,792"],
            ["256f", "5", "64", "128", "49,856"],
          ],
        },
        refs: ["n205", "pSlh"],
      },
      {
        heading: "Pure and pre-hash interfaces",
        paragraphs: [
          "Pure ML-DSA and SLH-DSA take the message as input. HashML-DSA and HashSLH-DSA bind a pre-hash identifier and digest into a distinct encoding. Passing a digest to the pure signing API produces a signature on those digest bytes. A verifier using the standardized pre-hash mode will expect a different encoding.",
          "Record the exact message serialization, mode, pre-hash function where applicable and context bytes. Both standards allow a context of up to 255 bytes, empty by default. Profiles can restrict this choice. For example, RFC 9909 specifies an empty context for its X.509 signatures.",
          "FIPS 204 uses fresh randomness by default for hedged signing and defines a deterministic option. A service configured for hedged signing must surface a random generator failure. Test repeated signatures by verifying each against the same public key and message. Byte equality is appropriate only when the signing inputs, including randomness, are fixed.",
        ],
        refs: ["n204", "n205", "pSlh"],
      },
      {
        heading: "Stateful signatures for controlled signing systems",
        paragraphs: [
          "NIST SP 800-208 profiles specific parameter sets of LMS, HSS, XMSS and XMSSᵐᵗ. A signer must never use the same one-time signing key twice. This constrains replication, failover and recovery. Under this profile, hardware modules generate keys and signatures and prohibit export of secret key material.",
          "For a firmware signer, document how the module commits each state advance before releasing a signature. Verify that interrupted operations, concurrent requests and restoration procedures preserve uniqueness. Track remaining capacity and provision the successor trust anchor while devices still accept the current signer.",
        ],
        refs: ["n208", "mTimeline"],
      },
    ],
  },
  {
    id: "pipeline",
    title: "Standardization in progress",
    intro: "NIST published FIPS 203, 204 and 205 on 13 August 2024. Selection, development of a specification and publication of a final standard are separate events. A product’s support for a submission name alone leaves the implemented version unresolved.",
    blocks: [
      {
        heading: "Selected algorithms and candidates",
        paragraphs: [
          "Keep experimental identifiers distinct from approved production profiles. Record the specification revision, test vectors and key encodings used in a trial. Treat any transition to a final standard as a separate interoperability decision.",
        ],
        table: {
          headers: ["Algorithm or process", "Purpose", "NIST status"],
          rows: [
            ["FN-DSA (FALCON)", "Lattice-based signatures", "Selected. FIPS 206 is in development."],
            ["HQC", "Code-based key encapsulation", "Selected on 11 March 2025 for standardization as an additional KEM."],
            ["Additional signatures", "Wider choice of signature schemes", "Nine candidates advanced to round three on 14 May 2026. Evaluation continues."],
          ],
        },
        refs: ["nProject", "nRound"],
      },
      {
        heading: "What to retain in the audit record",
        paragraphs: [
          "The third-round candidates are FAEST, HAWK, MAYO, MQOM, QR-UOV, SDitH, SNOVA, SQIsign and UOV. Identify any such implementation in the inventory by candidate and revision. A vendor roadmap can inform procurement, but only a tested release can establish interoperability.",
          "For final algorithms, archive the version of the standard, applicable errata, protocol profile and provider release used in the review. NIST lists potential corrections on the FIPS 203 and 204 publication pages. Check their disposition and record the supplier’s response when an implementation is affected.",
        ],
        refs: ["nRound", "n203", "n204"],
      },
    ],
  },
];
