// Use versioned links for Internet-Drafts so the evidence survives later revisions.
function rfc(number, subject, date, status = "Standards Track") {
  return {
    title: "RFC " + number + " · " + subject,
    url: "https://www.rfc-editor.org/rfc/rfc" + number + ".html",
    stage: status + " · " + date,
  };
}

function draft(name, date) {
  const id = "draft-ietf-" + name;
  return {
    title: id,
    url: "https://datatracker.ietf.org/doc/html/" + id,
    stage: "Internet-Draft · " + date,
  };
}

export const protocolsSources = {
  pTerms: rfc(9794, "PQ/T hybrid terminology", "June 2025", "Informational"),
  pTls: rfc(9846, "TLS 1.3", "July 2026"),
  pDesign: rfc(9954, "Hybrid key exchange in TLS 1.3", "July 2026", "Informational"),
  pGroups: rfc(10024, "Hybrid key agreement with ML-KEM in TLS 1.3", "August 2026"),
  pTlsKem: draft("tls-mlkem-11", "September 2026"),
  pTlsSig: draft("tls-mldsa-06", "September 2026"),
  pSsh: rfc(10042, "Hybrid key exchange with ML-KEM in SSH", "August 2026", "Informational"),
  pSntrup: rfc(9941, "Streamlined NTRU Prime and X25519 for SSH", "April 2026", "Informational"),
  pIke: rfc(9370, "Multiple key exchanges in IKEv2", "May 2023"),
  pIkeKem: draft("ipsecme-ikev2-mlkem-09", "July 2026"),
  pIkeSig: draft("ipsecme-ikev2-pqc-auth-12", "August 2026"),
  pCert: rfc(5280, "X.509 certificate and CRL profile", "May 2008"),
  pCmp: rfc(9810, "Certificate Management Protocol", "July 2025"),
  pDsa: rfc(9881, "ML-DSA in X.509", "October 2025"),
  pSlh: rfc(9909, "SLH-DSA in X.509", "December 2025"),
  pKem: rfc(9935, "ML-KEM in X.509", "March 2026"),
  pComposite: rfc(10073, "Composite ML-DSA in X.509", "November 2026"),
  pCompositeKem: draft("lamps-pq-composite-kem-24", "December 2026"),
  pCmsKem: rfc(9629, "CMS KEMRecipientInfo", "August 2024"),
  pCmsMlKem: rfc(9936, "ML-KEM in CMS", "March 2026"),
  pCmsCompositeKem: draft("lamps-cms-composite-kem-04", "October 2026"),
  pCmsDsa: rfc(9882, "ML-DSA in CMS", "October 2025"),
  pCmsSlh: rfc(9814, "SLH-DSA in CMS", "July 2025"),
  pCmsComposite: rfc(10082, "Composite ML-DSA in CMS", "November 2026"),
  pAkp: rfc(9964, "ML-DSA for JOSE and COSE", "May 2026"),
  pSlhAkp: draft("cose-sphincs-plus-13", "December 2026"),
  pSigAkp: draft("jose-pq-composite-sigs-07", "November 2026"),
  pCoseKem: draft("cose-pqc-kem-01", "November 2026"),
  pHpke: draft("hpke-pq-05", "July 2026"),
  pJoseHpke: draft("jose-hpke-pq-pqt-02", "October 2026"),
  pPgp: rfc(9980, "Post-quantum cryptography in OpenPGP", "June 2026"),
};

export const protocolsSections = [
  {
    id: "hybrid",
    title: "Hybrid constructions",
    intro: "In a post-quantum and traditional (PQ/T) hybrid, both components contribute to the same cryptographic operation. A connection can use hybrid key agreement while relying on a traditional signature for authentication.",
    blocks: [
      {
        heading: "What a deployment claim covers",
        paragraphs: [
          "Identify the operation, the combination rule and the evidence that both components participated. A server that supports two algorithms may select just one. A service that encrypts data with AES and encapsulates a key with ML-KEM uses two different operations.",
        ],
        table: {
          headers: ["Arrangement", "Example", "Evidence to retain"],
          rows: [
            ["Algorithm negotiation", "A peer offers X25519 and X25519MLKEM768.", "The selected group for each connection."],
            ["Hybrid key agreement", "One TLS group combines ECDHE and ML-KEM.", "The final group, protocol version and handshake result."],
            ["Composite signature", "A single algorithm identifier represents a pair of signatures.", "The composite identifier and a test showing both signatures are required."],
            ["Parallel signatures", "An artifact carries two independently verifiable signatures.", "The verifier’s acceptance policy, including whether either signature suffices."],
          ],
        },
        refs: ["pTerms", "pGroups", "pComposite"],
      },
      {
        heading: "The protocol defines the combination",
        paragraphs: [
          "A composite scheme exposes one interface to the caller. Other designs coordinate several exchanges within the protocol. Each specification fixes the component encodings, how the results enter the key schedule or verification procedure, and which negotiation data is authenticated.",
          "Use the library’s implementation of the agreed profile. Two profiles with identical component names can differ in byte order, transcript binding or key derivation. Record the exact identifier and revision used by each endpoint. Where policy requires hybrid operation, test that a peer offering only traditional methods cannot complete an ordinary connection.",
        ],
        refs: ["pTerms", "pDesign", "pIke"],
      },
    ],
  },
  {
    id: "transport",
    title: "TLS, SSH and IPsec",
    intro: "The negotiated exchange determines how peers establish session keys. Record how each peer authenticated separately. A proxy, load balancer or VPN gateway can terminate one protected connection and establish another under a different policy.",
    blocks: [
      {
        heading: "TLS 1.3 named groups",
        paragraphs: [
          "RFC 9846 supersedes RFC 8446. RFC 9954 describes hybrid exchange in TLS 1.3. RFC 10024 specifies three groups using the final FIPS 203 algorithms. The client supplies an ML-KEM encapsulation key and the server returns an ML-KEM ciphertext. Both peers also contribute ephemeral elliptic-curve shares.",
          "The sizes below count only the key_exchange field in each KeyShareEntry. They exclude framing, other shares, extensions, certificates and transport overhead. The component order also applies to the two shared secrets entering the TLS key schedule.",
        ],
        table: {
          headers: ["Named group", "Code", "First component", "Client bytes", "Server bytes"],
          rows: [
            ["X25519MLKEM768", "0x11EC", "ML-KEM", "1,216", "1,120"],
            ["SecP256r1MLKEM768", "0x11EB", "ECDHE", "1,249", "1,153"],
            ["SecP384r1MLKEM1024", "0x11ED", "ECDHE", "1,665", "1,665"],
          ],
        },
        refs: ["pTls", "pDesign", "pGroups"],
      },
      {
        heading: "Reading a TLS session record",
        paragraphs: [
          "A cipher suite such as TLS_AES_256_GCM_SHA384 identifies the traffic protection and hash functions. For a full certificate-authenticated handshake, also collect the group in ServerHello, the CertificateVerify algorithm from the endpoint, and the public key and issuer signature algorithms along the validated chain. The offered groups alone establish capability.",
          "Measure complete handshake flights across actual proxies and network paths. Include HelloRetryRequest, connections to older peers, mutual TLS and session resumption. Separate PSK-only resumption from resumption with a fresh key exchange. Early data (0-RTT) uses the pre-shared key before the current exchange contributes.",
          "Standalone ML-KEM groups and ML-DSA authentication have separate Internet-Drafts, tls-mlkem-11 and tls-mldsa-06. A hybrid group from RFC 10024 conveys no claim about either of these profiles.",
        ],
        refs: ["pTls", "pGroups", "pTlsKem", "pTlsSig"],
      },
      {
        heading: "SSH transport",
        paragraphs: [
          "RFC 10042 describes mlkem768x25519-sha256, mlkem768nistp256-sha256 and mlkem1024nistp384-sha384. RFC 9941 describes sntrup761x25519-sha512, a different hybrid using Streamlined NTRU Prime. Both RFCs are Informational.",
          "Record the selected key exchange at connection setup and rekey, the host key signature and the user authentication method. Check each jump host and each endpoint separately. A client’s list of supported algorithms cannot establish what a particular session used.",
        ],
        refs: ["pSsh", "pSntrup"],
      },
      {
        heading: "IKEv2 and IPsec",
        paragraphs: [
          "RFC 9370 specifies how to negotiate additional key exchanges. The ML-KEM mapping in draft-ietf-ipsecme-ikev2-mlkem-09 uses method IDs 35, 36 and 37 for ML-KEM-512, ML-KEM-768 and ML-KEM-1024 respectively. Signature authentication is addressed separately in draft-ietf-ipsecme-ikev2-pqc-auth-12.",
          "Record the initial exchange, every additional exchange, peer authentication and the policy used when renewing both IKE and Child security associations. Test tunnel establishment and rekey across the smallest supported path MTU. IKE fragmentation available for later protected exchanges cannot be assumed for IKE_SA_INIT.",
        ],
        refs: ["pIke", "pIkeKem", "pIkeSig"],
      },
    ],
  },
  {
    id: "pki",
    title: "Certificates and key management",
    intro: "An X.509 certificate describes the subject’s public key and bears a signature made by the issuer. These fields can identify different algorithms. An ML-KEM subject key, for example, can appear in a certificate signed with ML-DSA.",
    blocks: [
      {
        heading: "Object identifiers and permitted use",
        paragraphs: [
          "The table gives suffixes under the NIST object identifier (OID) prefix 2.16.840.1.101.3.4. For example, ML-DSA-65 uses 2.16.840.1.101.3.4.3.18. The AlgorithmIdentifier parameters field is absent for these profiles. An explicit ASN.1 NULL is a different encoding.",
        ],
        table: {
          headers: ["Algorithm", "OID suffix", "Profile check"],
          rows: [
            ["ML-KEM-512, 768, 1024", ".4.1, .4.2, .4.3", "If keyUsage is present, only keyEncipherment is permitted."],
            ["ML-DSA-44, 65, 87", ".3.17, .3.18, .3.19", "Check the signing role, such as digitalSignature, keyCertSign or cRLSign. Use the empty context for certificate signatures."],
            ["SLH-DSA", ".3.20 through .3.31", "Identify the parameter set and hash family. The certificate profile uses the empty context."],
            ["HashSLH-DSA", ".3.35 through .3.46", "Match the precise prehash function and parameter set in RFC 9909."],
          ],
        },
        refs: ["pDsa", "pSlh", "pKem"],
      },
      {
        heading: "Enrollment and storage",
        paragraphs: [
          "An ML-KEM key cannot sign a certificate request. Define how the issuing authority checks possession of the decapsulation key. The Certificate Management Protocol in RFC 9810 permits a direct challenge or an indirect procedure in which the applicant decrypts the certificate and confirms its hash.",
          "For ML-DSA and ML-KEM, the OneAsymmetricKey privateKey field carries a DER-encoded choice of seed, expanded key or both. Seed lengths are 32 and 64 bytes respectively, before encoding. Protect the seed as private key material. Agree on a representation for backup and recovery and verify that restored keys correspond to the certified public keys. For a non-exportable key, exercise the module’s supported recovery process.",
        ],
        refs: ["pCmp", "pDsa", "pKem"],
      },
      {
        heading: "Certification paths and composite signatures",
        paragraphs: [
          "Inventory the actual path selected by each relying party, including alternative intermediates and the configured trust anchor. Test issuance, path validation, revocation, renewal and trust-store updates with the longest expected chain. Record any legacy path that can still authorize the same identity.",
          "RFC 10073 defines Composite ML-DSA for X.509. Both component signatures must verify. Generate fresh component keys for each composite pair and keep them separate from standalone uses. Test that a verifier rejects an object if either component fails verification. Composite ML-KEM has a separate Internet-Draft.",
        ],
        refs: ["pCert", "pComposite", "pCompositeKem"],
      },
    ],
  },
  {
    id: "formats",
    title: "Signed and encrypted objects",
    intro: "The same primitive appears in several formats. Each format determines which bytes are signed, where key material is represented and how a recipient obtains a content key. Preserve a test object and the verification result from an independent implementation for every supported format.",
    blocks: [
      {
        heading: "CMS recipient encryption",
        paragraphs: [
          "In Cryptographic Message Syntax (CMS), a sender encrypts the content with a content-encryption key. For each ML-KEM recipient, KEMRecipientInfo carries the encapsulation ciphertext and a wrapped copy of this key. The KEM shared secret feeds a key derivation function that produces a key-encryption key for the wrap operation.",
          "RFC 9936 requires support for HKDF with SHA-256. Implementations supporting ML-KEM-512 must support AES-Wrap-128. Those supporting ML-KEM-768 or ML-KEM-1024 must support AES-Wrap-256. These are implementation requirements. Other permitted combinations may appear in actual objects.",
          "Review every recipient entry. If any recipient can recover the same content key by a traditional mechanism, that path remains relevant to the confidentiality of the whole object. Composite ML-KEM in CMS is covered by a separate draft.",
        ],
        refs: ["pCmsKem", "pCmsMlKem", "pCmsCompositeKem"],
      },
      {
        heading: "CMS signatures",
        paragraphs: [
          "RFCs 9882 and 9814 profile pure ML-DSA and pure SLH-DSA respectively with an empty context. In CMS with signed attributes, the signature covers the DER encoding of the signed attribute set. The message-digest attribute binds the content. Its presence does not imply the prehash variant of the signature scheme.",
          "Check content-type and message-digest verification as well as signature verification. Include detached content in interoperability tests. RFC 10082 specifies how to carry a Composite ML-DSA signature in CMS.",
        ],
        refs: ["pCmsDsa", "pCmsSlh", "pCmsComposite"],
      },
      {
        heading: "JOSE and COSE signatures",
        paragraphs: [
          "RFC 9964 defines the Algorithm Key Pair (AKP) key type. The algorithm and public key fields are required. A public key must omit priv. For an ML-DSA private key, priv holds the 32-byte seed. JSON Web Keys use base64url for binary fields. COSE keys carry CBOR byte strings directly.",
          "Require the algorithm permitted for the key and application, and check the protected headers against that policy. The signature context is empty. Measure the complete serialized token against header, cookie and gateway limits. The sizes below exclude headers, payload and separators.",
        ],
        table: {
          headers: ["JOSE alg", "COSE alg", "Signature bytes", "Unpadded JWS signature characters"],
          rows: [
            ["ML-DSA-44", "−48", "2,420", "3,227"],
            ["ML-DSA-65", "−49", "3,309", "4,412"],
            ["ML-DSA-87", "−50", "4,627", "6,170"],
          ],
        },
        refs: ["pAkp"],
      },
      {
        heading: "OpenPGP",
        paragraphs: [
          "RFC 9980 extends OpenPGP with ML-KEM-768+X25519 and ML-KEM-1024+X448 for encryption. It specifies ML-DSA-65+Ed25519 and ML-DSA-87+Ed448 signatures, as well as selected SLH-DSA-SHAKE variants. Check primary key certification, subkey bindings, recipient subkey selection and the signature on the message itself. Appendix A provides sample objects for interoperability checks.",
        ],
        refs: ["pPgp"],
      },
      {
        heading: "Profiles still in development",
        paragraphs: [
          "SLH-DSA and composite signatures for JOSE and COSE have separate Internet-Drafts. Work on COSE key encapsulation, post-quantum Hybrid Public Key Encryption (HPKE) suites and their JOSE registrations is also versioned independently. HPKE refers to public-key encryption coupled with symmetric encryption. A particular HPKE suite may additionally combine traditional and post-quantum key establishment.",
          "For a pilot, record each draft revision, algorithm identifier, accepted encoding and interoperability fixture. Recheck them against the published specification before designating the deployment as conformant.",
        ],
        refs: ["pSlhAkp", "pSigAkp", "pCoseKem", "pHpke", "pJoseHpke"],
      },
    ],
  },
];
