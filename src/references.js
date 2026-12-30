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
export const tls13 = {
  ...rfc("tls13", "TLS 1.3", "The current TLS 1.3 specification replaces RFC 8446 and also updates TLS 1.2 requirements.", 9846, "Proposed Standard"),
  supersedes: ["RFC 8446"],
};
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

// The same records feed the catalogue, maps and lessons. A document may
// describe multiple formats, each with its own bookmark in the guide.
export const docs = {
  tlsUse: rfc("tls_use", "TLS and DTLS deployment", "Guidance for deployments that support TLS 1.2 alongside TLS 1.3.", 9325, "Best Current Practice"),
  oldTls: rfc("old_tls", "TLS 1.0 and 1.1", "Deprecates these versions and their use in IETF protocols.", 8996, "Best Current Practice"),
  ssl: rfc("old_ssl", "SSL 3.0", "Prohibits negotiation of SSL version 3.0.", 7568, "Proposed Standard"),
  dtls: rfc("dtls", "DTLS 1.3", "Protects datagrams while allowing for loss and reordering.", 9147, "Proposed Standard"),
  quic: rfc("quic", "QUIC and TLS", "QUIC uses the TLS handshake for keys and authentication. QUIC protects its own packets instead of using TLS records.", 9001, "Proposed Standard"),
  ssh: rfc("ssh2", "SSH-2", "SSH separates the secure transport, user authentication and multiplexed connections.", 4251, "Proposed Standard"),
  sshTransport: rfc("ssh_packets", "SSH transport and binary packets", "The SSH transport layer authenticates the server host and protects packets.", 4253, "Proposed Standard"),
  sshAuth: rfc("ssh_auth", "SSH user authentication", "The server authenticates the user over the protected SSH transport.", 4252, "Proposed Standard"),
  sshKey: publication("ssh_pub", "OpenSSH public key format", "An authorized_keys entry contains a key type and Base64 key data. Options and a comment may also appear.", "OpenSSH sshd(8)", "https://man.openbsd.org/sshd.8#AUTHORIZED_KEYS_FILE_FORMAT", "Manual"),
  ike: rfc("ikev2", "IKEv2", "Authenticates peers and sets up security associations for IPsec.", 7296, "Internet Standard"),
  oldIke: rfc("ikev1", "IKEv1", "Moves the earlier Internet Key Exchange specification to Historic status.", 9395, "Proposed Standard"),
  pgp: rfc("openpgp", "OpenPGP", "Specifies messages, keys, signatures and packet formats. Replaces RFC 4880.", 9580, "Proposed Standard"),
  smime: rfc("s_mime", "S/MIME 4.0", "Uses CMS to sign or encrypt MIME messages.", 8551, "Proposed Standard"),
  mls: rfc("mls", "Messaging Layer Security (MLS)", "Manages shared cryptographic state as members join or leave an encrypted group.", 9420, "Proposed Standard"),
  signal: publication("signal", "Signal Protocol", "The Signal specifications describe session setup, message key updates and multiple devices.", "Signal specifications", "https://signal.org/docs/", "Documentation"),
  dane: rfc("dane", "DANE and TLSA", "Uses DNSSEC-authenticated TLSA records to associate a service with a certificate or public key.", 6698, "Proposed Standard"),
  dnssec: rfc("dnssec_format", "DNSSEC resource records", "Defines the DNSKEY, RRSIG, NSEC and DS record formats.", 4034, "Proposed Standard"),
  oauth: rfc("oauth2", "OAuth 2.0", "A framework for authorizing a client to access protected resources. See RFC 9700 for current security guidance.", 6749, "Proposed Standard"),
  oauthGuidance: rfc("oauth_security", "OAuth 2.0 security", "Updates the security guidance for OAuth deployments and client applications.", 9700, "Best Current Practice"),
  oidc: publication("openid_connect", "OpenID Connect", "Adds an identity layer to OAuth 2.0. An ID token carries claims about the authenticated user.", "OpenID Connect Core 1.0", "https://openid.net/specs/openid-connect-core-1_0.html", "Final"),
  webauthn: publication("webauthn", "WebAuthn Level 2", "A web API for creating and using public-key credentials scoped to a relying party.", "W3C WebAuthn 2", "https://www.w3.org/TR/webauthn-2/", "Recommendation"),
  identity: rfc("service_identity", "Service identity in TLS", "How a client checks an expected service identity against the identifiers in a certificate.", 9525, "Proposed Standard"),
  certificate: rfc("rfc5280", "X.509 certificates", "The Internet certificate profile defines public key information, validity, extensions and certificate path validation.", 5280, "Proposed Standard"),
  asn: publication("asn1", "ASN.1 (Abstract Syntax Notation One)", "A notation for specifying types and values independently of the encoding used to transmit them.", "ITU-T X.680", "https://www.itu.int/rec/T-REC-X.680", "Recommendation"),
  encoding: publication("x690", "ASN.1 encoding rules", "BER, CER and DER specify how to turn ASN.1 values into bytes.", "ITU-T X.690", "https://www.itu.int/rec/T-REC-X.690", "Recommendation"),
  pem: rfc("pem", "PEM textual encoding", "Labels and Base64 text carry certificates, public keys or private key structures. The label identifies the expected object.", 7468, "Proposed Standard"),
  base64: rfc("base64", "Base64, Base64url and Base16", "Reversible text representations of bytes. The enclosing format specifies the alphabet and padding rules.", 4648, "Proposed Standard"),
  pkcs8: rfc("pkcs8", "PKCS #8 and asymmetric key packages", "Defines OneAsymmetricKey and describes the relationship to PrivateKeyInfo. Handle private key material as confidential.", 5958, "Proposed Standard"),
  cbor: rfc("cbor", "CBOR", "A compact binary representation for structured values such as maps, arrays and byte strings.", 8949, "Internet Standard"),
  cose: rfc("cose", "COSE", "Defines CBOR structures for signed, encrypted and MAC-protected content.", 9052, "Internet Standard"),
  jwt: rfc("jwt", "JSON Web Token (JWT)", "A claims format carried in a JWS or JWE. Its contents may be readable even when signed.", 7519, "Proposed Standard"),
  jws: rfc("rfc7515", "JSON Web Signature (JWS)", "Represents signed or MAC-protected content.", 7515, "Proposed Standard"),
  jwe: rfc("rfc7516", "JSON Web Encryption (JWE)", "Represents encrypted content using JSON-based structures.", 7516, "Proposed Standard"),
  jwk: rfc("rfc7517", "JSON Web Key (JWK)", "Represents cryptographic keys in JSON. A JWK may include private or symmetric key material.", 7517, "Proposed Standard"),
  jwtGuidance: rfc("jwt_security", "JWT validation", "Guidance on validating algorithms, issuers, recipients and token types in context.", 8725, "Best Current Practice"),
  noise: publication("noise", "Noise Protocol Framework", "A framework for describing secure-channel handshakes with different peer authentication properties.", "Noise specification", "https://noiseprotocol.org/noise.html", "Specification"),
  srtp: rfc("srtp", "Secure RTP (SRTP)", "Protects real-time media traffic, including audio and video carried by RTP.", 3711, "Proposed Standard"),
  openvpn: publication("openvpn", "OpenVPN", "A VPN protocol with separate control and data channels.", "OpenVPN protocol", "https://openvpn.net/community-docs/openvpn-protocol.html", "Documentation"),
  wireguard: publication("wireguard", "WireGuard", "A VPN protocol that carries IP packets inside a protected UDP tunnel between peers.", "WireGuard protocol", "https://www.wireguard.com/protocol/", "Documentation"),
  l2tp_ipsec: rfc("l2tp_ipsec", "L2TP/IPsec", "L2TP carries tunnelled traffic. IPsec provides protection for the tunnel.", 3193, "Proposed Standard"),
  sslvpn: publication("sslvpn", "SSL VPN terminology", "Historical name for remote access VPNs using browser or client connections. The name alone does not identify the protocol version.", "NIST SP 800-113", "https://csrc.nist.gov/pubs/sp/800/113/final", "2008 guide"),
  pptp: rfc("pptp", "PPTP", "Historical protocol for tunnelling PPP sessions over an IP network.", 2637, "Informational"),
  softether: publication("softether", "SoftEther VPN", "VPN software supporting several protocols, including its own tunnelling protocol.", "SoftEther features", "https://www.softether.org/1-features/1._Ultimate_Powerful_VPN_Connectivity", "Documentation"),
  otr: publication("otr", "Off-the-Record Messaging (OTR)", "The version 3 specification describes encrypted conversations with authentication and deniability.", "OTR v3", "https://otr.cypherpunks.ca/Protocol-v3-4.1.1.html", "Specification"),
  matrix: publication("matrix", "Matrix messaging", "Matrix distinguishes device-to-device Olm sessions from Megolm group messaging.", "Matrix encryption guide", "https://matrix.org/docs/matrix-concepts/end-to-end-encryption/", "Documentation"),
  briar: publication("briar", "Briar", "Messaging application that can synchronize directly between devices over local connections or via Tor.", "How Briar works", "https://briarproject.org/how-it-works/", "Documentation"),
  autocrypt: publication("autocrypt", "Autocrypt", "Uses email headers to distribute OpenPGP public keys and communicate encryption preferences.", "Autocrypt Level 1", "https://docs.autocrypt.org/level1.html", "Specification"),
  kerberos: rfc("kerberos", "Kerberos V5", "Uses tickets issued by a trusted key distribution service for network authentication.", 4120, "Proposed Standard"),
  saml: publication("saml", "SAML 2.0", "Defines XML assertions about subjects, including authentication statements and attributes.", "SAML Core 2.0", "https://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf", "OASIS Standard"),
  bitcoin: publication("bitcoin", "Bitcoin", "The original proposal describes a peer-to-peer electronic cash system with a proof-of-work ledger.", "Bitcoin paper", "https://bitcoin.org/bitcoin.pdf", "White paper"),
  ethereum: publication("ethereum", "Ethereum", "A distributed platform where transactions can transfer assets or invoke smart contracts.", "Ethereum developer guide", "https://ethereum.org/en/developers/docs/", "Documentation"),
  lightning: publication("lightning", "Lightning Network", "Payment channels let participants update balances off-chain and route payments across channels.", "Lightning BOLTs", "https://github.com/lightning/bolts", "Specifications"),
  tendermint: publication("tendermint", "Tendermint Core", "A consensus and networking engine for replicating an application across multiple machines.", "Tendermint overview", "https://docs.tendermint.com/master/introduction/what-is-tendermint.html", "Documentation"),
  libp2p: publication("libp2p", "libp2p", "A modular peer-to-peer networking stack. Applications can use it independently of any ledger.", "libp2p project", "https://libp2p.io/", "Documentation"),
  pq_noise: publication("pq_noise", "Hybrid Noise proposals", "An early proposal for combining key agreements in Noise. Consult the exact extension and version for interoperability.", "Noise HFS proposal", "https://git.zx2c4.com/noise/tree/extensions/ext_hybrid_forward_secrecy.md?h=v32&id=5c59b26ab27e0d882ab21ecf255cbf1d7b765475", "Historical proposal"),
  ssh1: publication("ssh1", "SSH-1", "An earlier generation of Secure Shell. Use the SSH-2 entries for the standardized architecture.", "OpenSSH release notes", "https://www.openssh.org/releasenotes.html", "Release notes"),
  wpa1: publication("wpa1", "WPA and TKIP", "An earlier generation of Wi-Fi security using the Temporal Key Integrity Protocol.", "NIST SP 800-48 Rev. 1", "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-48r1.pdf", "Historical guide"),
  eap_md5: rfc("eap_md5", "EAP and the MD5-Challenge method", "EAP is an authentication framework. Its historical MD5-Challenge method authenticates only one side.", 3748, "Proposed Standard"),
  mschapv2: rfc("mschapv2", "MS-CHAPv2", "A Microsoft challenge-response authentication method originally specified for PPP.", 2759, "Informational"),
  macaroons: publication("macaroons", "Macaroons", "Authorization tokens whose caveats restrict when or where a delegated permission applies.", "Macaroons paper", "https://research.google/pubs/macaroons-cookies-with-contextual-caveats-for-decentralized-authorization-in-the-cloud/", "Research paper"),
  asn1_per: publication("asn1_per", "ASN.1 PER", "Packed Encoding Rules use information from the ASN.1 type definition for compact representations.", "ITU-T X.691", "https://www.itu.int/rec/T-REC-X.691", "Recommendation"),
  asn1_xer: publication("asn1_xer", "ASN.1 XER", "XML Encoding Rules represent ASN.1 values using XML.", "ITU-T X.693", "https://www.itu.int/rec/T-REC-X.693", "Recommendation"),
  xdr: rfc("xdr", "XDR", "External Data Representation specifies a portable binary format used in remote procedure calls.", 4506, "Internet Standard"),
  bencode: publication("bencode", "Bencode", "BitTorrent uses byte strings, integers, lists and dictionaries to encode metadata.", "BitTorrent BEP 3", "https://www.bittorrent.org/beps/bep_0003.html", "Specification"),
  capnp: publication("capnp", "Cap’n Proto", "A binary serialization format organized into segments and words for direct access to structured messages.", "Cap’n Proto encoding", "https://capnproto.org/encoding.html", "Specification"),
};

export const trustDocs = {
  federation: publication("federation_guidance", "Identity federation", "How a relying party evaluates assertions from an identity provider.", "SP 800-63C-4", "https://pages.nist.gov/800-63-4/sp800-63c.html", "Final"),
  hosts: publication("host_check", "SSH host keys", "How StrictHostKeyChecking handles new and changed keys.", "OpenSSH ssh_config(5)", "https://man.openbsd.org/ssh_config.5", "Manual"),
  web: publication("gnu_trust", "Web of trust", "Chapter 3 distinguishes key validity from trust in an introducer.", "GNU Privacy Handbook", "https://www.gnupg.org/gph/en/manual.pdf", "Handbook"),
  mpc: publication("mpc_models", "Participant models", "Assumptions about how participants behave in secure computation.", "NIST STPPA 2 · MPC", "https://csrc.nist.gov/CSRC/media/Projects/pec/documents/stppa-02-MPC-lu-ostrovsky.pdf", "Workshop slides"),
  threshold: nist("threshold_report", "Threshold schemes", "Distributed cryptographic operations and their implementation assumptions.", "NIST IR 8214", "ir/8214"),
  setup: publication("setup_notes", "Setup assumptions", "A discussion of reference strings and transparent setup.", "Arboretum", "https://arboretum.z.cash/pdf/arboretum-complete.pdf#page=200", "Background"),
  insider: publication("insider_definition", "Insider threat", "Risks involving someone with authorized access.", "NIST glossary · Insider threat", "https://csrc.nist.gov/glossary/term/insider_threat", "Glossary"),
  quantum: publication("quantum_definition", "Post-quantum terminology", "What it means to consider a quantum-capable adversary.", "NIST glossary · Post-quantum algorithm", "https://csrc.nist.gov/glossary/term/post_quantum_algorithm", "Glossary"),
  failure: publication("failure_definition", "Fail secure", "Preserving security properties during a failure.", "NIST glossary · Fail secure", "https://csrc.nist.gov/glossary/term/fail_secure", "Glossary"),
  clocks: rfc("time_ops", "Time synchronization", "Operational guidance for network time services.", 8633, "Best Current Practice"),
  storage: publication("key_storage", "Key storage", "Protection of key material throughout its lifetime.", "OWASP Key Management Cheat Sheet", "https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html", "Guidance"),
  signing: publication("aws_signing", "Asymmetric keys in a managed service", "How private key operations and public key use differ.", "AWS KMS · Key types", "https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html", "Product guide"),
  policy: publication("aws_policy", "Key policies", "Permissions for principals using a managed key.", "AWS KMS · Key policies", "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html", "Product guide"),
  audit: publication("aws_audit", "Key activity logs", "How CloudTrail records KMS API activity.", "AWS KMS · CloudTrail", "https://docs.aws.amazon.com/kms/latest/developerguide/logging-using-cloudtrail.html", "Product guide"),
  hardware: publication("cloud_hsm", "Hardware-backed keys", "How Cloud KMS integrates hardware security modules.", "Google Cloud HSM", "https://cloud.google.com/kms/docs/hsm", "Product guide"),
  envelope: publication("cloud_envelope", "Envelope encryption", "Using separate keys for data and for wrapping data keys.", "Google Cloud KMS · Envelope encryption", "https://cloud.google.com/kms/docs/envelope-encryption", "Product guide"),
  device: publication("android_keys", "Device keys", "Key use restrictions and hardware support on Android.", "Android Keystore", "https://developer.android.com/privacy-and-security/keystore", "Platform guide"),
  ct: rfc("ct_v2", "Certificate Transparency v2", "Public logs for observing certificate issuance.", 9162, "Experimental"),
  rats: rfc("rats_arch", "Remote attestation", "How a verifier appraises evidence for a relying party.", 9334, "Informational"),
  rekor: publication("rekor_log", "Software signing transparency", "How Rekor records software signing events.", "Sigstore · Rekor", "https://docs.sigstore.dev/logging/overview/", "Project guide"),
};

export const StandardsByTopic = {
  id: "standards",
  name: "Standards & References",
  nodes: [
    { id: "trust_sources", name: "Trust and deployment", nodes: Object.values(trustDocs) },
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
      id: "protocols", name: "Transport and tunnelling",
      nodes: [
        tls13, docs.tlsUse, docs.oldTls, docs.ssl, rc4Policy, docs.dtls, docs.quic,
        docs.ssh, docs.sshTransport, docs.sshAuth, docs.noise, docs.srtp,
        docs.ike, docs.oldIke, docs.openvpn, docs.wireguard, docs.l2tp_ipsec, docs.softether,
      ],
    },
    {
      id: "historical", name: "Historical protocols and terminology",
      nodes: [docs.ssh1, docs.wpa1, docs.eap_md5, docs.mschapv2, docs.sslvpn, docs.pptp],
    },
    {
      id: "distributed", name: "Peer-to-peer networks and ledgers",
      nodes: [docs.bitcoin, docs.ethereum, docs.lightning, docs.tendermint, docs.libp2p],
    },
    {
      id: "serialization", name: "Other serialization formats",
      nodes: [
        docs.asn1_per, docs.asn1_xer, docs.xdr, docs.bencode, docs.capnp,
      ],
    },
    {
      id: "messaging", name: "Email and messaging",
      nodes: [docs.pgp, docs.smime, docs.mls, docs.signal, docs.otr, docs.matrix, docs.briar, docs.autocrypt],
    },
    {
      id: "identity", name: "Identity, authorization and tokens",
      nodes: [
        docs.oauth, docs.oauthGuidance, docs.oidc, docs.webauthn, docs.identity, docs.dane,
        docs.kerberos, docs.saml, docs.macaroons,
        docs.jwt, docs.jws, docs.jwe, docs.jwk, docs.jwtGuidance,
      ],
    },
    {
      id: "encodings", name: "Certificates, keys and serialization",
      nodes: [
        docs.certificate, docs.asn, docs.encoding, docs.pem, docs.base64, docs.pkcs8,
        docs.sshKey, docs.dnssec, docs.cbor, docs.cose,
        rfc("rfc9180", "Hybrid Public Key Encryption (HPKE)", "Combines key encapsulation, key derivation and authenticated encryption. Hybrid here refers to public-key and symmetric techniques.", 9180, "Informational"),
      ],
    },
    {
      id: "post-quantum", name: "Post-quantum cryptography",
      nodes: [
        mlkem, mldsa, slhdsa, hqcSelection, hybridTls, mlkemTls, mlkemIke, docs.pq_noise,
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
      const identifiers = [item.reference, ...(item.supersedes ?? [])].join(" ");
      const text = [group.name, item.name, identifiers, item.stage, item.description,
        item.source.includes("csrc.nist.gov") ? "NIST" : ""].join(" ").toLowerCase();
      return terms.every(term => (/^\d+$/.test(term) ? identifiers : text).includes(term));
    }),
  })).filter(group => group.nodes.length);
}
