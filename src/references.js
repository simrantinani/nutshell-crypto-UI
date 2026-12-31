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

function rfc(id, name, description, number, stage, reviewed) {
  return publication(id, name, description, "RFC " + number, "https://www.rfc-editor.org/info/rfc" + number, stage, reviewed);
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
  keychain: publication("apple_keychain", "Apple Keychain Services", "Apps store passwords, keys and other secrets as keychain items. Access rules determine when the app can retrieve an item.", "Apple · Keychain Services", "https://developer.apple.com/documentation/security/keychain-services", "Documentation", "2026-12-31"),
  dpapi: publication("windows_dpapi", "Windows Data Protection API (DPAPI)", "CryptProtectData returns an encrypted blob for the application to store. By default, recovery typically requires the same user credentials and computer.", "Microsoft · CryptProtectData", "https://learn.microsoft.com/en-us/windows/win32/api/dpapi/nf-dpapi-cryptprotectdata", "Documentation", "2026-12-31"),
  sgx: publication("intel_sgx", "Intel Software Guard Extensions (SGX)", "An application can isolate selected code and data in an enclave. This is an example of a trusted execution environment (TEE).", "Intel · SGX", "https://www.intel.com/content/www/us/en/developer/tools/software-guard-extensions/overview.html", "Documentation", "2026-12-31"),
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

export const toolDocs = {
  asn1crypto: publication("asn1crypto", "asn1crypto", "A Python library for parsing and serializing ASN.1 data. It includes definitions for common cryptographic formats such as X.509.", "wbond · asn1crypto", "https://github.com/wbond/asn1crypto", "Repository", "2026-12-31"),
  asn1js: publication("asn1js", "asn1.js", "The indutny/asn1.js package describes ASN.1 schemas in JavaScript and supports DER encoding and decoding.", "indutny · asn1.js", "https://github.com/indutny/asn1.js", "Repository", "2026-12-31"),
  eccRandomization: publication("ecc_randomization", "ECC blinding and randomization", "Mbed TLS documents randomization of intermediate values during elliptic curve multiplication. The cited API describes the 2.28 release.", "Mbed TLS 2.28 · ECP", "https://mbed-tls.readthedocs.io/projects/api/en/mbedtls-2.28/api/file/ecp_8h/", "Archive", "2026-12-31"),
  cryptoKit: publication("corecrypto", "Apple CryptoKit", "Use CryptoKit for Swift apps on Apple platforms. Older code may mention CommonCrypto or corecrypto, which are separate interfaces.", "Apple CryptoKit · documentation", "https://developer.apple.com/documentation/cryptokit", "Documentation"),
  swift: publication("swift_crypto", "Swift Crypto", "Apple’s Swift package brings much of the CryptoKit interface to other platforms. Check which APIs your target supports.", "Swift Crypto · project page", "https://github.com/apple/swift-crypto", "Documentation"),
  cng: publication("cng", "Windows CNG", "Windows Cryptography API Next Generation exposes algorithms and key storage providers. Here BCrypt names the Windows API, separate from the bcrypt password hash.", "Windows CNG · documentation", "https://learn.microsoft.com/en-us/windows/win32/seccng/cng-portal", "Documentation"),
  webcrypto: publication("webcrypto", "Web Crypto API", "Browser apps can use crypto.subtle in a secure context. It exposes individual operations, so your application still needs a defined data format and key policy.", "Web Crypto API · documentation", "https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API", "Documentation"),
  openssl: publication("openssl", "OpenSSL", "Check the actual branch your system uses. OpenSSL 3.5 has upstream LTS through 8 April 2030. Public support for 3.0 has ended. A vendor may maintain its own build.", "OpenSSL release policy", "https://openssl-library.org/policies/releasestrat/", "Documentation"),
  libressl: publication("libressl", "LibreSSL", "The OpenBSD project maintains this TLS and cryptography toolkit. Check API compatibility before switching from OpenSSL.", "LibreSSL · documentation", "https://www.libressl.org/", "Documentation"),
  wolfssl: publication("wolfssl", "wolfSSL", "A TLS library for embedded and resource-constrained devices. Check protocol and platform support for the selected build.", "wolfSSL · documentation", "https://www.wolfssl.com/products/wolfssl/", "Documentation"),
  mbedtls: publication("mbedtls", "Mbed TLS", "A portable TLS and X.509 library. In the 4.x architecture, TF-PSA-Crypto supplies the cryptographic operations.", "Mbed TLS · project page", "https://github.com/Mbed-TLS/mbedtls", "Documentation"),
  nss: publication("nss", "Mozilla NSS", "Network Security Services provides TLS, certificate and cryptographic services for Firefox and other applications.", "Mozilla NSS · documentation", "https://firefox-source-docs.mozilla.org/security/nss/index.html", "Documentation"),
  rustls: publication("rustls", "rustls", "A TLS implementation in Rust. The choice of cryptographic provider is separate from the protocol implementation.", "rustls · documentation", "https://rustls.dev/", "Documentation"),
  s2n: publication("s2n_tls", "s2n-tls", "AWS maintains this C implementation of TLS. It uses a separate cryptographic library for primitive operations.", "s2n-tls · project page", "https://github.com/aws/s2n-tls", "Documentation"),
  boringssl: { ...publication("boringssl", "BoringSSL", "Google discourages general third-party dependencies because API and binary compatibility can change. Check this constraint before choosing it.", "BoringSSL · documentation", "https://boringssl.googlesource.com/boringssl/", "Caution"), status: "caution" },
  psa: publication("tf_psa_crypto", "TF-PSA-Crypto", "The TrustedFirmware project implements the PSA Cryptography API. It provides cryptographic services for Mbed TLS.", "TF-PSA-Crypto · project page", "https://github.com/Mbed-TLS/TF-PSA-Crypto", "Documentation"),
  botan: publication("botan", "Botan", "C++ library with cryptographic algorithms, certificate processing and TLS support.", "Botan · documentation", "https://botan.randombit.net/", "Documentation"),
  crypto_pp: publication("crypto_pp", "Crypto++", "C++ classes for cryptographic primitives and data processing. A complete wire protocol still needs a specification.", "Crypto++ · project page", "https://github.com/weidai11/cryptopp", "Documentation"),
  libgcrypt: publication("libgcrypt", "Libgcrypt", "General-purpose cryptographic library from the GnuPG project. Its API is separate from the OpenPGP message format.", "Libgcrypt · documentation", "https://gnupg.org/software/libgcrypt/index.html", "Documentation"),
  nettle: publication("nettle", "Nettle", "Low-level C library providing building blocks for projects such as GnuTLS.", "Nettle · documentation", "https://www.lysator.liu.se/~nisse/nettle/", "Documentation"),
  rustcrypto: publication("rustcrypto", "RustCrypto", "A family of Rust crates organized around algorithms and shared traits. Review the particular crate and release you depend on.", "RustCrypto · project page", "https://github.com/RustCrypto", "Documentation"),
  ring: publication("ring", "ring", "Rust library with APIs for authenticated encryption, signatures, hashing and key agreement. Check the supported formats before choosing it.", "ring · documentation", "https://docs.rs/ring/latest/ring/", "Documentation"),
  awslc: publication("aws_lc_rs", "aws-lc-rs", "Rust bindings to AWS-LC. Review the supported API subset when moving from ring.", "aws-lc-rs · project page", "https://github.com/aws/aws-lc-rs", "Documentation"),
  liboqs: { ...publication("liboqs", "liboqs", "Open Quantum Safe provides this library for research and prototyping. The project advises against relying on it in production or to protect sensitive data.", "liboqs · project page", "https://github.com/open-quantum-safe/liboqs", "Research"), status: "research" },
  libsodium: publication("libsodium", "libsodium", "A portable library derived from NaCl with APIs for tasks such as authenticated encryption and password hashing.", "libsodium · documentation", "https://doc.libsodium.org/", "Documentation"),
  tink: publication("tink", "Google Tink", "A cross-language library organized by tasks such as authenticated encryption. Check language support for the specific primitive you need.", "Google Tink · documentation", "https://developers.google.com/tink", "Documentation"),
  bc: publication("bouncycastle", "Bouncy Castle", "Cryptographic APIs and protocol libraries for Java and C#. Check the release and provider for your runtime.", "Bouncy Castle · documentation", "https://www.bouncycastle.org/", "Documentation"),
  pyca: publication("pyca_cryptography", "Python cryptography", "PyCA provides high-level recipes and lower-level primitives. Begin with the recipes when their formats meet your requirements.", "Python cryptography · documentation", "https://cryptography.io/en/latest/", "Documentation"),
  pynacl: publication("pynacl", "PyNaCl", "Python bindings to libsodium. Useful when a peer already speaks a compatible NaCl format.", "PyNaCl · documentation", "https://pynacl.readthedocs.io/en/latest/", "Documentation"),
  fernet: publication("fernet", "Fernet", "A symmetric authenticated token format in Python cryptography. Tokens expose their creation time and require the whole message in memory.", "Fernet · documentation", "https://cryptography.io/en/latest/fernet/", "Documentation"),
  go: publication("go_crypto", "Go crypto packages", "The standard library organizes hashing, signatures, ciphers and TLS into separate packages under crypto.", "Go crypto packages · documentation", "https://pkg.go.dev/crypto", "Documentation"),
  node: publication("node_crypto", "Node.js crypto", "The built-in node:crypto module exposes cryptographic functions and Web Crypto. Check your supported Node.js release.", "Node.js crypto · documentation", "https://nodejs.org/api/crypto.html", "Documentation"),
  java: publication("java_jca", "Java Cryptography Architecture", "JCA defines interfaces for engines such as Signature. Providers supply implementations, so availability depends on runtime configuration.", "Java Cryptography Architecture · documentation", "https://docs.oracle.com/en/java/javase/25/security/java-cryptography-architecture-jca-reference-guide.html", "Documentation"),
  tinkjava: publication("tink_record", "Record encryption", "Choose an authenticated encryption API for a small private record.", "Tink · Encrypt data", "https://developers.google.com/tink/encrypt-data", "Documentation"),
  tinkaead: publication("tink_context", "Associated data in Tink", "Bind a record to its intended context. The same associated data is required for decryption and remains visible.", "Tink · AEAD", "https://developers.google.com/tink/aead", "Documentation"),
  tinkhandle: publication("tink_storage", "Protecting a keyset", "Use a separate key encryption key to protect the serialized keyset.", "Tink · Manage keys", "https://developers.google.com/tink/key-management-overview", "Documentation"),
  tinkrotate: publication("tink_rotation", "Rotating a keyset", "The primary key handles new encryption. Other enabled keys allow existing ciphertexts to remain readable.", "Tink · Keysets", "https://developers.google.com/tink/design/keysets", "Documentation"),
  jose: publication("jose", "jose for JavaScript", "Supports JOSE formats such as JWS, JWE and JWT. Decoding a token alone does not validate its signature or claims.", "jose for JavaScript · project page", "https://github.com/panva/jose", "Documentation"),
  asn: publication("asn1_parsers", "pyasn1", "Python tools for describing ASN.1 schemas and encoding or decoding values. A parser still needs the right schema.", "pyasn1 · project page", "https://github.com/pyasn1/pyasn1", "Documentation"),
  pem: publication("pem_tools", "PEM and DER key loaders", "Python cryptography provides separate loaders for public and private keys. Choose one that matches both the object and its encoding.", "PEM and DER key loaders · documentation", "https://cryptography.io/en/latest/hazmat/primitives/asymmetric/serialization/", "Documentation"),
  saml: publication("saml_toolkits", "OpenSAML", "Java libraries for handling SAML messages. Integrations still need trusted metadata and relying-party policy.", "OpenSAML · documentation", "https://shibboleth.atlassian.net/wiki/spaces/OSAML/overview?homepageId=1828356982", "Documentation"),
  acme: publication("acme_clients", "Certbot", "An ACME client for obtaining and renewing certificates. Check that the server loads renewed certificates.", "Certbot · documentation", "https://certbot.eff.org/", "Documentation"),
  pytls: publication("python_ssl", "Python ssl", "The standard library provides TLS sockets and contexts. create_default_context supplies defaults for common client connections.", "Python ssl · documentation", "https://docs.python.org/3/library/ssl.html", "Documentation"),
  pyopenssl: { ...publication("pyopenssl", "pyOpenSSL.crypto", "The project marks this module for future deprecation and directs new cryptographic code to PyCA cryptography. This notice is specific to the crypto module.", "pyOpenSSL.crypto · documentation", "https://www.pyopenssl.org/en/latest/api/crypto.html", "Caution"), status: "caution" },
  libsodiumjs: publication("sodium_js", "libsodium.js", "Bindings for JavaScript and WebAssembly. Wait for the library to finish initializing before use.", "libsodium.js · project page", "https://github.com/jedisct1/libsodium.js", "Documentation"),
  tweetnacl: publication("tweetnacl_js", "TweetNaCl.js", "A JavaScript port of TweetNaCl. Existing applications may depend on its exact NaCl message formats.", "TweetNaCl.js · project page", "https://github.com/dchest/tweetnacl-js", "Documentation"),
  gotls: publication("xcrypto_tls", "Go crypto/tls", "Import crypto/tls from the Go standard library for TLS connections. The old x/crypto/tls label was incorrect.", "Go crypto/tls · documentation", "https://pkg.go.dev/crypto/tls", "Documentation"),
  dotnet: publication("dotnet_crypto", "System.Security.Cryptography", "The .NET platform provides cryptographic operations through this namespace. Check support across your target operating systems.", "System.Security.Cryptography · documentation", "https://learn.microsoft.com/en-us/dotnet/standard/security/cryptography-model", "Documentation"),
  tinycrypt: { ...publication("tinycrypt", "TinyCrypt", "Intel archived the repository in March 2024. For embedded projects, check the supported crypto stack in the device SDK before migrating.", "TinyCrypt · project page", "https://github.com/intel/tinycrypt", "Legacy"), status: "legacy" },
  cryptojs: { ...publication("cryptojs", "CryptoJS", "Development has stopped. Consider Web Crypto in browsers or node:crypto on Node.js. Document the original key derivation and file format before migrating stored data.", "CryptoJS · project page", "https://github.com/brix/crypto-js", "Legacy"), status: "legacy" },
  sodiumoxide: { ...publication("sodiumoxide", "sodiumoxide", "These Rust bindings to libsodium were deprecated and archived in 2022. Check the exact NaCl operation and encoding before replacing them.", "sodiumoxide · project page", "https://github.com/sodiumoxide/sodiumoxide", "Legacy"), status: "legacy" },
  rocq: publication("coq", "Rocq (formerly Coq)", "An interactive proof assistant. Older papers and packages may use the name Coq.", "Rocq (formerly Coq) · documentation", "https://rocq-prover.org/", "Documentation"),
  isabelle: publication("isabelle_hol", "Isabelle/HOL", "A proof assistant with higher-order logic and libraries for formalizing mathematical statements.", "Isabelle/HOL · documentation", "https://isabelle.in.tum.de/", "Documentation"),
  pvs: publication("pvs", "PVS", "The Prototype Verification System combines a specification language and a theorem prover. SPARK is a separate project.", "PVS · documentation", "https://pvs.csl.sri.com/", "Documentation"),
  lean: publication("lean", "Lean", "A programming language and proof assistant with a community mathematical library called Mathlib.", "Lean · documentation", "https://lean-lang.org/", "Documentation"),
  why3: publication("why3", "Why3 and WhyML", "Why3 generates proof obligations from annotated programs and connects them to different provers.", "Why3 and WhyML · documentation", "https://www.why3.org/", "Documentation"),
  easycrypt: publication("easycrypt", "EasyCrypt", "A framework for machine-checked computational security proofs. The conclusion depends on the assumptions and games in the proof.", "EasyCrypt · project page", "https://github.com/EasyCrypt/easycrypt", "Documentation"),
  cryptoverif: publication("cryptoverif", "CryptoVerif", "A tool for computational proofs of protocol properties under stated assumptions.", "CryptoVerif · documentation", "https://bblanche.gitlabpages.inria.fr/cryptoverif/", "Documentation"),
  fstar: publication("fstar", "F*", "A language for specifying and verifying program properties with dependent types and automated proof support.", "F* · documentation", "https://fstar-lang.org/", "Documentation"),
  fiat: publication("fiat_cryptography", "Fiat Cryptography", "Generates arithmetic implementations with machine-checked correctness proofs. The proof scope matters when integrating the generated code.", "Fiat Cryptography · project page", "https://github.com/mit-plv/fiat-crypto", "Documentation"),
  proverif: publication("proverif", "ProVerif", "Models protocols using symbolic messages and checks properties such as secrecy and authentication.", "ProVerif · documentation", "https://bblanche.gitlabpages.inria.fr/proverif/", "Documentation"),
  tamarin: publication("tamarin", "Tamarin Prover", "Represents protocol state and events with rules. A proof applies to the modeled traces and assumptions.", "Tamarin Prover · documentation", "https://tamarin-prover.com/", "Documentation"),
  scyther: { ...publication("scyther", "Scyther", "A teaching and research tool for checking claims in symbolic protocol descriptions.", "Scyther · documentation", "https://people.cispa.io/cas.cremers/downloads/scyther-exercises.pdf", "Research"), status: "research" },
  avispa: { ...publication("avispa", "AVISPA", "Historical European research project on automated validation of security protocols. Useful for reading older papers.", "AVISPA · documentation", "https://cordis.europa.eu/project/id/IST-2001-39252", "Legacy"), status: "legacy" },
  maude: publication("maude_npa", "Maude-NPA", "A protocol analysis tool based on rewriting logic. Its model specifies how symbolic messages behave.", "Maude-NPA · documentation", "https://maude.cs.illinois.edu/tools/maude-npa", "Documentation"),
  karamel: publication("kremlin", "KaRaMeL (formerly KReMLin)", "Extracts a low-level subset of F* to readable C. The extraction step connects a verified program to its build.", "KaRaMeL (formerly KReMLin) · project page", "https://github.com/FStarLang/karamel", "Documentation"),
  hacl: publication("hacl_star", "HACL*", "A collection of verified cryptographic implementations written in a subset of F*. Check which properties cover the routine in use.", "HACL* · project page", "https://github.com/hacl-star/hacl-star", "Documentation"),
  vale: publication("vale", "Vale", "A framework for writing and verifying assembly code against specifications.", "Vale · project page", "https://github.com/project-everest/vale", "Documentation"),
  ctverif: { ...publication("ct_verif", "ct-verif", "Research tool for checking a program’s constant-time property under a specified leakage model.", "ct-verif · project page", "https://github.com/michael-emmi/ctverif", "Research"), status: "research" },
  mask: { ...publication("maskverif", "maskVerif", "Research tool for formal verification of masking countermeasures under a specified model.", "maskVerif · documentation", "https://cryptoexperts.com/maskverif/", "Research"), status: "research" },
  klee: publication("klee", "KLEE", "Symbolic execution engine for LLVM programs. Coverage of explored paths is a different claim from a proof of all executions.", "KLEE · documentation", "https://klee-se.org/", "Documentation"),
  wycheproof: publication("wycheproof", "Project Wycheproof (C2SP)", "Published test vectors with expected outcomes for cryptographic implementations. The C2SP project maintains the corpus originally created at Google.", "Project Wycheproof (C2SP) · project page", "https://github.com/C2SP/wycheproof", "Documentation"),
  testvectors: publication("test_vectors", "NIST example vectors", "Compare results against published block cipher examples. Passing local tests does not confer formal validation.", "NIST · Block ciphers", "https://csrc.nist.gov/projects/cryptographic-algorithm-validation-program/block-ciphers", "Documentation"),
  nist: publication("cavp", "NIST CAVP", "The Cryptographic Algorithm Validation Program covers approved algorithms. Algorithm validation and module validation have different scopes.", "NIST CAVP · documentation", "https://csrc.nist.gov/projects/cryptographic-algorithm-validation-program", "Documentation"),
  lint: { ...publication("cryptolint", "CryptoLint", "A 2013 study used this research tool to examine Android applications for cryptographic API misuse.", "Egele et al. (2013)", "https://seclab.bu.edu/papers/cryptolint-ccs2013.pdf", "Research"), status: "research" },
  guard: { ...publication("cryptoguard", "CryptoGuard", "Research tool for static analysis of cryptographic API usage in Java applications.", "CryptoGuard · project page", "https://github.com/CryptoGuardOSS/cryptoguard", "Research"), status: "research" },
  semgrep: publication("semgrep_crypto", "Semgrep", "A general static analysis platform. Check which rules apply to the language, library and version in your project.", "Semgrep · documentation", "https://semgrep.dev/docs/", "Documentation"),
  crylogger: { ...publication("crylogger", "CRYLOGGER", "Research prototype for observing cryptographic API use in Android apps. It can only observe the executions that run.", "CRYLOGGER · project page", "https://github.com/lucapiccolboni/crylogger", "Research"), status: "research" },
  tlsfuzzer: publication("tls_fuzzer", "tlsfuzzer", "A TLS protocol test suite. Its scope is protocol behavior, distinct from primitive test vectors.", "tlsfuzzer · project page", "https://github.com/tlsfuzzer/tlsfuzzer", "Documentation"),
  libfuzzer: { ...publication("libfuzzer", "LLVM libFuzzer", "An in-process testing engine. Its original authors have stopped active feature development and describe a bug-fix focus.", "LLVM libFuzzer · documentation", "https://llvm.org/docs/LibFuzzer.html", "Caution"), status: "caution" },
  afl: { ...publication("afl", "Original AFL", "Google archived the original repository in March 2024. AFL++ is a separate successor project.", "Original AFL · project page", "https://github.com/google/AFL", "Legacy"), status: "legacy" },
  aflplus: publication("aflplusplus", "AFL++", "A successor project to AFL with a separate release history.", "AFL++ · project page", "https://github.com/AFLplusplus/AFLplusplus", "Documentation"),
  fuzz: publication("honggfuzz", "honggfuzz", "A general software testing engine. Test results depend on the code exercised.", "honggfuzz · project page", "https://github.com/google/honggfuzz", "Documentation"),
  oss: publication("oss_fuzz", "OSS-Fuzz", "Continuous testing infrastructure for participating open-source projects.", "OSS-Fuzz · documentation", "https://google.github.io/oss-fuzz/", "Documentation"),
  cifuzz: publication("cifuzz", "CI Fuzz CLI", "Code Intelligence provides example projects for integrating its testing tools into development workflows.", "CI Fuzz CLI · project page", "https://github.com/CodeIntelligenceTesting/ci-fuzz-cli-getting-started", "Documentation"),
  stsrev: { ...publication("nist_sts", "NIST STS", "SP 800-22 describes statistical tests for sequences of bits. Passing a suite cannot establish unpredictability or validate an entropy source.", "NIST SP 800-22 Rev. 1a", "https://csrc.nist.gov/pubs/sp/800/22/r1/upd1/final", "Caution"), status: "caution" },
  diehard: publication("dieharder", "Dieharder", "A battery of statistical tests for random number generators. Interpret results in the context of the sample and test settings.", "Dieharder · documentation", "https://webhome.phy.duke.edu/~rgb/General/dieharder.php", "Documentation"),
  pract: publication("practrand", "PractRand", "A suite for statistical testing of pseudorandom number generators across different sample sizes.", "PractRand · documentation", "https://pracrand.sourceforge.net/", "Documentation"),
  ent: publication("ent", "ENT", "A small utility reporting statistics about a byte stream. Its entropy estimate does not certify a cryptographic random source.", "ENT · documentation", "https://www.fourmilab.ch/random/index.html", "Documentation"),
  ctgrind: { ...publication("ctgrind", "ctgrind", "Historical research prototype for checking constant-time programming assumptions. It covers only the execution observed.", "ctgrind · project page", "https://github.com/agl/ctgrind", "Research"), status: "research" },
  ctfuzz: { ...publication("ct_fuzz", "ct-fuzz", "The research repository was archived in March 2024. This entry is for interpreting older literature.", "ct-fuzz · project page", "https://github.com/michael-emmi/ct-fuzz", "Legacy"), status: "legacy" },
};

export const proofDocs = {
  coin: publication("coin_flipping", "Coin flipping by commitment", "Two parties can agree on a random bit. One commits to a bit before the other announces a choice. After the opening, they combine the bits. A party can still refuse to finish.", "UC San Diego · CSE 107, Lecture 15", "https://cseweb.ucsd.edu/classes/sp22/cse107-a/slides/cse107-lecture-15.pdf", "Lecture", "2026-12-31"),
  properties: rfc("aead_properties", "Properties of authenticated encryption", "Terminology for confidentiality, data integrity and other AEAD properties.", 9771, "Informational"),
  kem: nist("kem_guidance", "Key encapsulation mechanisms", "Definitions and guidance for secure key establishment with a KEM.", "SP 800-227", "sp/800/227"),
  joy: publication("proof_joy", "The Joy of Cryptography", "A first course on security definitions, pseudorandomness and hybrid arguments.", "Rosulek", "https://joyofcryptography.com/", "Textbook"),
  course: publication("proof_course", "A Graduate Course in Applied Cryptography", "Definitions of encryption, signature security, commitments and proof systems.", "Boneh and Shoup", "https://toc.cryptobook.us/", "Textbook"),
  relations: publication("proof_relations", "Privacy and non-malleability", "Compares security definitions for public-key encryption under different models of access.", "Bellare et al. · CRYPTO 1998", "https://cseweb.ucsd.edu/~mihir/papers/relations.pdf", "Paper"),
  ck: publication("proof_ck", "Authenticated key exchange", "How key exchange and secure channels relate in a session-based model.", "Canetti and Krawczyk · 2001", "https://web.cs.wpi.edu/~cs564/f12/papers/canetti_krawczyk.pdf", "Paper"),
  acce: publication("proof_acce", "Authenticated and confidential channel establishment", "Introduces a channel security model in the context of earlier TLS handshakes.", "ACCE · 2011/219", "https://eprint.iacr.org/2011/219", "Paper"),
  zk: publication("proof_zk", "ZKProof Community Reference", "Definitions for statements, witnesses, soundness, knowledge and simulation.", "ZKProof", "https://docs.zkproof.org/reference.pdf", "Reference"),
  poly: publication("proof_poly", "Polynomial commitments", "Section 2 describes openings of committed polynomials at evaluation points.", "ZKProof · Aggregation proposal", "https://docs.zkproof.org/pages/standards/accepted-workshop4/proposal-aggregation.pdf", "Workshop proposal"),
  uc: publication("proof_uc", "Universal composability", "Defines a simulation framework and the conditions for composing protocol instances.", "Canetti · 2000/067", "https://eprint.iacr.org/2000/067.pdf", "Paper"),
  guc: publication("proof_guc", "Global setup", "Models setup resources that are also accessible outside the protocol under study.", "GUC · 2006/432", "https://eprint.iacr.org/2006/432.pdf", "Paper"),
  joint: publication("proof_joint", "Universal composition with joint state", "How to reason about protocol instances that share state.", "Canetti and Rabin · 2003", "https://www.iacr.org/cryptodb/archive/2003/CRYPTO/1067/1067.pdf", "Paper"),
  rsim: publication("proof_rsim", "Reactive simulatability", "Compares real and ideal interactive systems over time.", "RSIM · 2004/082", "https://eprint.iacr.org/2004/082.pdf", "Paper"),
  oram: publication("proof_oram", "Path ORAM", "A storage scheme that conceals logical access patterns from the storage server.", "Stefanov et al. · Path ORAM", "https://people.csail.mit.edu/devadas/pubs/PathORam.pdf", "Paper"),
  pir: publication("proof_pir", "Private information retrieval", "How a reader can keep a requested index private from database servers.", "Chor et al. · PIR", "https://www.wisdom.weizmann.ac.il/~oded/PSX/pir.pdf", "Paper"),
  games: publication("proof_games", "Sequences of games", "How to organize a proof into intermediate experiments and justify each transition.", "Shoup · 2004/332", "https://eprint.iacr.org/2004/332.pdf", "Paper"),
  bounds: publication("proof_bounds", "Concrete security", "Expressing security in terms of explicit resources and success probabilities.", "Bellare et al. · FOCS 1997", "https://seclab.cs.ucdavis.edu/papers/pdfs/mb-da-97.pdf", "Paper"),
  box: publication("proof_box", "Black-box and non-black-box reasoning", "Distinguishes using a program through its interface from using its description.", "Barak · Princeton talk", "https://www.cs.princeton.edu/events/event/opening-black-box-new-techniques-cryptography", "Talk"),
  extraction: publication("proof_extraction", "Extraction and simulation", "Discusses straight-line extraction and rewinding in proofs of knowledge.", "Pass · Zero-knowledge variants", "https://www.cs.cornell.edu/~rafael/papers/raf-lic.pdf", "Thesis"),
  fork: publication("proof_fork", "Forking lemmas", "Background on the role of forking lemmas in signature proofs.", "IACR · 2024/2023", "https://eprint.iacr.org/2024/2023.pdf", "Paper"),
  agm: publication("proof_agm", "Algebraic group model", "Defines the representation requirement for group elements in an algebraic model.", "IACR · 2023/1004, p. 4", "https://eprint.iacr.org/2023/1004.pdf#page=4", "Paper"),
  beacon: publication("proof_beacon", "Public randomness beacons", "How a public service publishes time-stamped random values.", "NIST · Randomness beacons", "https://beacon.nist.gov/home", "Project"),
  amd: publication("proof_amd", "Algebraic manipulation detection", "Background on error-detecting codes for algebraic changes to encoded data.", "IACR · 2017/157", "https://eprint.iacr.org/2017/157.pdf", "Paper"),
};

export const modeSpec = {
  basic: nist("nist800_38a", "Block cipher modes", "Confidentiality modes including CBC and CTR. This link points to the final edition.", "SP 800-38A", "sp/800/38/a"),
  xts: nist("nist800_38e", "XTS-AES", "Protects the confidentiality of data on storage devices. XTS does not authenticate the data or its source.", "SP 800-38E", "sp/800/38/e"),
  drbg: nist("nist800_90a", "Deterministic random bit generators", "DRBG mechanisms using cryptographic primitives.", "SP 800-90A Rev. 1", "sp/800/90/a/r1"),
  pairwise: nist("nist800_56a", "Key establishment", "Pairwise schemes using finite fields and elliptic curves.", "SP 800-56A Rev. 3", "sp/800/56/a/r3"),
  transport: nist("nist800_56b", "RSA key establishment", "Pairwise key agreement and key transport using RSA.", "SP 800-56B Rev. 2", "sp/800/56/b/r2"),
};

export const algorithmDocs = {
  cmac: nist("spec_cmac", "CMAC", "A message authentication code built from a block cipher.", "SP 800-38B", "sp/800/38/b/upd1"),
  ccm: nist("spec_ccm", "CCM", "Counter mode provides encryption and CBC-MAC provides authentication.", "SP 800-38C", "sp/800/38/c/upd1"),
  ocb: rfc("spec_ocb", "OCB", "Offset Codebook mode for authenticated encryption with associated data.", 7253, "Informational"),
  siv: rfc("spec_siv", "AES-SIV", "Synthetic initialization vectors for deterministic and nonce-based authenticated encryption.", 5297, "Informational"),
  eax: publication("spec_eax", "EAX", "A block cipher mode for authenticating both encrypted data and a visible header.", "The EAX Mode of Operation", "https://www.cs.ucdavis.edu/~rogaway/papers/eax.html", "Paper"),
  cwc: publication("spec_cwc", "CWC", "An earlier proposal combining counter mode with Carter–Wegman authentication.", "CWC · 2003/106", "https://eprint.iacr.org/2003/106.pdf", "Paper"),
  hs: publication("spec_hs", "HS1-SIV", "A synthetic IV construction submitted to the CAESAR competition.", "HS1-SIV v2", "https://competitions.cr.yp.to/round2/hs1sivv2c.pdf", "Submission"),
  xchacha: publication("spec_xchacha", "XChaCha20-Poly1305", "The libsodium construction uses a 192-bit nonce.", "libsodium · XChaCha20-Poly1305", "https://doc.libsodium.org/secret-key_cryptography/aead/chacha20-poly1305/xchacha20-poly1305_construction", "Documentation"),
  finalists: publication("spec_finalists", "Lightweight finalists", "Historical candidate specifications including Ascon, Elephant and Xoodyak.", "NIST · Lightweight finalists", "https://csrc.nist.gov/projects/lightweight-cryptography/finalists", "Archive"),
  round2: publication("spec_round2", "Lightweight candidates", "Submissions considered in the second round, including DryGASCON.", "NIST · Lightweight round two", "https://csrc.nist.gov/projects/lightweight-cryptography/round-2-candidates", "Archive"),
  aescontest: publication("spec_aescontest", "AES competition", "The five finalists and the selection of Rijndael for AES.", "NIST · AES selection", "https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines/archived-crypto-projects/aes-development", "Archive"),
  camellia: rfc("spec_camellia", "Camellia", "A block cipher with 128-bit blocks and three key sizes.", 3713, "Informational"),
  camelliaModes: rfc("spec_camelliaModes", "Camellia modes", "Camellia in IPsec, including counter mode.", 5529, "Proposed Standard"),
  aria: rfc("spec_aria", "ARIA", "A block cipher with 128-bit blocks.", 5794, "Informational"),
  ariaTls: rfc("spec_ariaTls", "ARIA in TLS", "Earlier TLS cipher suites using ARIA, including GCM.", 6209, "Informational"),
  seed: rfc("spec_seed", "SEED", "A 128-bit block cipher with a 128-bit key.", 4269, "Informational"),
  sm4: rfc("spec_sm4", "SM4 in TLS", "An informational specification for SM4 with GCM or CCM in TLS 1.3.", 8998, "Informational"),
  kuz: rfc("spec_kuz", "Kuznyechik", "The 128-bit block cipher specified in GOST R 34.12-2015.", 7801, "Informational"),
  des: publication("spec_des", "DES withdrawal", "NIST withdrew the Data Encryption Standard in 2005.", "FIPS 46-3", "https://csrc.nist.gov/pubs/fips/46-3/final", "Withdrawn"),
  td: publication("spec_td", "3DES", "NIST disallows new protection with 3DES. For previously protected data it permits decryption, key unwrapping and MAC verification.", "NIST withdrawal notice", "https://csrc.nist.gov/news/2023/nist-to-withdraw-sp-800-67-rev-2", "Withdrawn"),
  openlegacy: publication("spec_openlegacy", "Legacy ciphers", "Compatibility algorithms that OpenSSL places in its legacy provider.", "OpenSSL · Legacy provider", "https://docs.openssl.org/3.6/man7/OSSL_PROVIDER-legacy/", "Documentation"),
  rc5: rfc("spec_rc5", "RC5", "A historical specification for RC5 and several modes of operation.", 2040, "Informational"),
  salsa: publication("spec_salsa", "Salsa20", "A stream cipher that provides confidentiality without authentication.", "libsodium · Salsa20", "https://doc.libsodium.org/advanced/stream_ciphers/salsa20", "Documentation"),
  xcha: publication("spec_xcha", "XChaCha20", "A stream cipher with an extended nonce and no built-in authentication.", "libsodium · XChaCha20", "https://doc.libsodium.org/advanced/stream_ciphers/xchacha20", "Documentation"),
  chacha12: publication("spec_chacha12", "ChaCha family", "The original paper describes variants with different round counts.", "Bernstein · ChaCha", "https://cr.yp.to/chacha/chacha-20080120.pdf", "Paper"),
  rabbit: rfc("spec_rabbit", "Rabbit", "A description of the Rabbit stream cipher.", 4503, "Informational"),
  sip: publication("spec_sip", "SipHash", "Keyed hashing for short inputs such as hash table keys.", "libsodium · Short inputs", "https://doc.libsodium.org/hashing/short-input_hashing", "Documentation"),
  xcbc: rfc("spec_xcbc", "AES-XCBC-MAC-96", "A message authentication code specified for IPsec.", 3566, "Proposed Standard"),
  umac: rfc("spec_umac", "UMAC", "A message authentication code based on universal hashing.", 4418, "Informational"),
  sha1: publication("spec_sha1", "SHA-1 transition", "NIST’s transition plan for moving applications away from SHA-1.", "NIST · SHA-1 transition", "https://csrc.nist.gov/news/2022/nist-transitioning-away-from-sha-1-for-all-apps", "Transition guidance"),
  sha3: nist("spec_sha3", "SHA-3", "The Keccak-based SHA-3 hash functions and SHAKE extendable-output functions.", "FIPS 202", "fips/202"),
  blake2: rfc("spec_blake2", "BLAKE2", "BLAKE2b and BLAKE2s support hashing and keyed authentication.", 7693, "Informational"),
  blake: publication("spec_blake", "BLAKE3", "The project documents hashing, keyed hashing and key derivation.", "BLAKE3 · project", "https://github.com/BLAKE3-team/BLAKE3", "Documentation"),
  scrypt: rfc("spec_scrypt", "scrypt", "A password-based key derivation function with configurable memory and computation costs.", 7914, "Informational"),
  pkcs5: rfc("spec_pkcs5", "PKCS #5", "Password-based key derivation and encryption, including PBKDF2 and PBES2.", 8018, "Informational"),
  macPadding: publication("spec_macPadding", "Block cipher MACs", "Message authentication mechanisms that use a block cipher.", "ISO/IEC 9797-1:2011", "https://www.iso.org/standard/50375.html", "Published"),
  padding: publication("spec_padding", "Block padding formats", "API reference for PKCS7, ISO10126, ISO7816, TBC, X9.23 and zero padding.", "Bouncy Castle · Padding API", "https://downloads.bouncycastle.org/java/docs/bcprov-jdk18on-javadoc/org/bouncycastle/crypto/paddings/package-summary.html", "Documentation"),
  ocsp: rfc("spec_ocsp", "OCSP", "A protocol for obtaining certificate status from a responder.", 6960, "Proposed Standard"),
  ecdsa: rfc("spec_ecdsa", "ECDSA and Diffie-Hellman in certificates", "Specifies ECDSA signature encoding and the domain parameters carried with Diffie-Hellman keys.", 3279, "Proposed Standard"),
  jwa: rfc("spec_jwa", "JSON Web Algorithms", "Defines the representation of ECDSA signatures in JOSE.", 7518, "Proposed Standard"),
  ffdhe: rfc("spec_ffdhe", "TLS finite-field groups", "Named groups for negotiating finite-field Diffie–Hellman in TLS.", 7919, "Proposed Standard"),
  modp: rfc("spec_modp", "IKE MODP groups", "Named modular exponentiation groups for Internet Key Exchange.", 3526, "Proposed Standard"),
  nistcurves: nist("spec_nistcurves", "NIST elliptic curve parameters", "Domain parameters for elliptic curves used with digital signatures.", "SP 800-186", "sp/800/186"),
  brainpool: rfc("spec_brainpool", "Brainpool curves", "Curve identifiers and parameters for the Brainpool family.", 5639, "Informational"),
  sec2: publication("spec_sec2", "SECG curve names", "The curve parameters in SEC 2 include secp256k1 and secp256r1.", "SEC 2 v2.0", "https://www.secg.org/sec2-v2.pdf", "Specification"),
  pqc: publication("spec_pqc", "Post-quantum publication tracker", "NIST distinguishes published standards from algorithms selected for future standards.", "NIST · PQC standardization", "https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization", "Project"),
  pqc3: publication("spec_pqc3", "Third-round submissions", "Submission names and specifications for finalists and alternate candidates.", "NIST · PQC round three", "https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization/round-3-submissions", "Archive"),
  pqc2: publication("spec_pqc2", "Second-round submissions", "Historical specifications from the second round of the NIST process.", "NIST · PQC round two", "https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization/round-2-submissions", "Archive"),
  tpm: publication("spec_tpm", "Trusted Platform Module", "Hardware and platform support for protected keys.", "Microsoft · TPM overview", "https://learn.microsoft.com/en-us/windows/security/hardware-security/tpm/trusted-platform-module-overview", "Documentation"),
  enclave: publication("spec_enclave", "Secure Enclave", "Apple’s isolated subsystem and its role in protecting keys.", "Apple · Secure Enclave", "https://support.apple.com/guide/security/secure-enclave-sec59b0b31ff/web", "Documentation"),
  dual: publication("spec_dual", "Dual_EC_DRBG removal", "The revision of SP 800-90A removed Dual_EC_DRBG.", "NIST · DRBG revision notice", "https://csrc.nist.gov/News/2015/NIST-Computer-Security-Released-the-NIST-SP-800-90", "Revision notice"),
  memcmp: publication("spec_memcmp", "Constant-time comparison", "OpenSSL documents the timing and return value of its comparison function.", "OpenSSL · CRYPTO_memcmp", "https://docs.openssl.org/3.6/man3/CRYPTO_memcmp/", "Documentation"),
  bear: publication("spec_bear", "Constant-time programming", "Implementation considerations for operations involving secrets.", "BearSSL · Constant-Time Crypto", "https://www.bearssl.org/constanttime.html", "Documentation"),
  blind: rfc("spec_blind", "Blind RSA signatures", "A signing protocol in which the signer processes a blinded input.", 9474, "Informational"),
  engines: publication("spec_engines", "Cipher implementation index", "Library interfaces for block and stream ciphers, including HC-128 and HC-256.", "Bouncy Castle · Cipher engines", "https://downloads.bouncycastle.org/java/docs/bcprov-jdk15to18-javadoc/org/bouncycastle/crypto/engines/package-summary.html", "Documentation"),
  ikeGroups: rfc("spec_ikeGroups", "IKEv2 group guidance", "Protocol requirements for IKEv2 implementations. Consult updates and the applicable deployment profile.", 8247, "Proposed Standard"),
  rsaKem: rfc("spec_rsaKem", "RSA-KEM in CMS", "The RSA key encapsulation mechanism for sending keying material in CMS.", 9690, "Proposed Standard"),
  clefia: rfc("spec_clefia", "CLEFIA", "A 128-bit block cipher supporting three key sizes.", 6114, "Informational"),
  cast: rfc("spec_cast", "CAST-256", "A member of the CAST family with a 128-bit block size.", 2612, "Informational"),
  misty: rfc("spec_misty", "MISTY1", "An older 64-bit block cipher with a 128-bit key.", 2994, "Informational"),
};

export const implementationDocs = {
  blinding: publication("implementation_blinding", "RSA blinding", "A library can randomize an RSA private-key operation internally while preserving the result. OpenSSL documents the timing protection and marks its low-level blinding functions as deprecated.", "OpenSSL · RSA blinding", "https://docs.openssl.org/4.1/man3/RSA_blinding_on/", "Documentation"),
  masking: publication("implementation_masking", "Masked intermediate values", "A masked implementation splits a sensitive value into shares. OpenTitan’s AES hardware uses two shares in the cipher and key expansion paths. The protection depends on the implementation.", "OpenTitan · AES hardware", "https://opentitan.org/book/hw/ip/aes/doc/theory_of_operation.html", "Documentation"),
  recheck: publication("implementation_recheck", "Signature self-check", "Before releasing a signature, a signing implementation can check its result against the expected encoded message. PyCryptodome’s RSA PKCS #1 v1.5 signer stops if this check fails.", "PyCryptodome · RSA signing", "https://github.com/Legrandin/pycryptodome/blob/master/lib/Crypto/Signature/pkcs1_15.py", "Source code"),
  checksum: rfc("implementation_checksum", "Checksums and authentication", "An ordinary checksum can flag accidental corruption. Anyone can recompute it. To authenticate a record, use a keyed message authentication code or a digital signature.", 4949, "Informational"),
  random: publication("implementation_random", "ChaCha20-based random generation", "The Rust rand_chacha library offers ChaCha20Rng. A fixed seed reproduces the same sequence for tests. Use an operating system source to seed security-sensitive applications.", "Rust · rand_chacha", "https://docs.rs/rand_chacha/latest/rand_chacha/", "Documentation"),
  yarrow: publication("implementation_yarrow", "Yarrow", "An older pseudorandom number generator design. Its designers replaced it with Fortuna and retain the Yarrow documentation for historical use.", "Yarrow · project archive", "https://www.schneier.com/academic/yarrow/", "Archive"),
  fortuna: publication("implementation_fortuna", "Fortuna", "A pseudorandom number generator design that succeeded Yarrow. A generator expands internal state into output and needs fresh entropy to reseed.", "Fortuna · project page", "https://www.schneier.com/academic/fortuna/", "Project"),
  vmac: publication("implementation_vmac", "VMAC", "A message authentication algorithm designed for high throughput on 64-bit processors. A tag authenticates a message while leaving the contents visible.", "VMAC · designers’ page", "https://fastcrypto.org/vmac/", "Specification"),
  ripemd: publication("implementation_ripemd", "RIPEMD-160", "A hash function with a 160-bit digest. It is a different algorithm from SHA-1 even though both produce the same output length.", "OpenSSL · RIPEMD-160", "https://docs.openssl.org/3.6/man7/EVP_MD-RIPEMD160/", "Documentation"),
  whirlpool: publication("implementation_whirlpool", "Whirlpool", "A hash function available through OpenSSL’s legacy provider. This entry helps identify the algorithm in existing data.", "OpenSSL · WHIRLPOOL", "https://docs.openssl.org/3.6/man7/EVP_MD-WHIRLPOOL/", "Documentation"),
  pcbc: publication("implementation_pcbc", "Propagating CBC (PCBC)", "A historical chaining mode associated with Kerberos version 4. PCBC and ordinary CBC use different chaining rules.", "Java · Historical JCA guide", "https://docs.oracle.com/javase/1.5.0/docs/guide/security/CryptoSpec.html", "Archive"),
  aez: publication("implementation_aez", "AEZ", "An authenticated encryption proposal that combines the message and an authentication field in a single enciphering operation.", "AEZ · designers’ page", "https://web.cs.ucdavis.edu/~rogaway/aez/", "Research"),
  lrw: publication("implementation_lrw", "LRW", "A tweakable block cipher construction. A public input called a tweak changes the transformation for a given key. A storage system can use a block’s position as context.", "Liskov, Rivest and Wagner · 2002", "https://people.csail.mit.edu/rivest/pubs/LRW02.pdf", "Paper"),
  xex: publication("implementation_xex", "XEX", "A construction that turns a block cipher into a tweakable one. A tweak changes the mapping for a block and does not provide an authentication tag.", "Rogaway · Tweakable block ciphers", "https://web.cs.ucdavis.edu/~rogaway/papers/offsets.pdf", "Paper"),
  hbsh: publication("implementation_hbsh", "HBSH", "Hash, block cipher, stream cipher, hash. Adiantum uses this design to encrypt a whole storage unit while preserving its length.", "Adiantum · 2018/720", "https://eprint.iacr.org/2018/720.pdf", "Paper"),
  present: iso("implementation_present", "PRESENT", "A lightweight block cipher with 64-bit blocks. ISO/IEC 29192-2 describes versions with 80-bit and 128-bit keys.", "29192-2:2019", 78477),
  gift: publication("implementation_gift", "GIFT", "A lightweight block cipher family. GIFT-64 and GIFT-128 process blocks of different sizes. A protocol must identify the variant.", "GIFT · designers’ page", "https://giftcipher.github.io/gift/", "Research"),
  prince: publication("implementation_prince", "PRINCE", "A lightweight block cipher designed for hardware where the delay between receiving a block and returning its encrypted output matters.", "PRINCE · 2012/529", "https://eprint.iacr.org/2012/529.pdf", "Paper"),
  simeck: publication("implementation_simeck", "Simeck", "A lightweight block cipher family that draws design ideas from SIMON and SPECK. Different members use different block and key sizes.", "Simeck · 2015/612", "https://eprint.iacr.org/2015/612.pdf", "Paper"),
  skinny: publication("implementation_skinny", "SKINNY", "A family of lightweight tweakable block ciphers. A tweak lets an application select a transformation for a particular context while keeping the same secret key.", "SKINNY · 2016/660", "https://eprint.iacr.org/2016/660.pdf", "Paper"),
  lblock: publication("implementation_lblock", "LBlock", "A lightweight block cipher proposal with a 64-bit block and an 80-bit key. These two sizes describe different inputs.", "LBlock · 2011/345", "https://eprint.iacr.org/2011/345.pdf", "Paper"),
  anubis: publication("implementation_anubis", "Anubis", "A 128-bit block cipher that accepts several key lengths. The block size stays the same when the key length changes.", "Barreto and Rijmen · Anubis", "https://www.garykessler.net/library/crypto/Anubis.pdf", "Specification"),
  khazad: publication("implementation_khazad", "Khazad", "A historical cipher with a 64-bit block and a 128-bit key. The designers described it as a legacy design.", "Barreto and Rijmen · Khazad", "https://www.garykessler.net/library/crypto/Khazad.pdf", "Specification"),
  kasumi: publication("implementation_kasumi", "KASUMI", "A block cipher specified for third-generation mobile communications. Its role in older mobile networks explains why it appears in telecom specifications.", "ETSI TS 135 202 V18.0.0", "https://www.etsi.org/deliver/etsi_ts/135200_135299/135202/18.00.00_60/ts_135202v180000p.pdf", "Specification"),
  grain: publication("implementation_grain", "Grain-128a", "A variant of Grain-128 with built-in support for authentication. The final letter distinguishes it from the earlier design.", "Lund University · Grain-128a", "https://portal.research.lu.se/en/publications/a-new-version-of-grain-128-with-authentication/", "Paper"),
  trivium: iso("implementation_trivium", "Trivium", "A lightweight keystream generator specified in ISO/IEC 29192-3. Generating a keystream alone does not authenticate a message.", "29192-3:2012", 56426),
  mickey: publication("implementation_mickey", "MICKEY 2.0", "A hardware-oriented stream cipher from the eSTREAM portfolio. The version number identifies the design described in the guideline.", "CRYPTREC · Lightweight cryptography", "https://www.cryptrec.go.jp/report/cryptrec-gl-2003-2016en.pdf", "Guideline"),
  sober: publication("implementation_sober", "SOBER-128", "A synchronous stream cipher designed around 32-bit operations. Sender and receiver must generate matching keystreams to recover a message.", "SOBER-128 · 2003/081", "https://eprint.iacr.org/2003/081.pdf", "Specification"),
  snow3g: publication("implementation_snow3g", "SNOW 3G", "A stream cipher used in the mobile network algorithms UEA2 and UIA2. UEA2 provides confidentiality and UIA2 provides integrity.", "ETSI TS 135 216 V18.0.0", "https://www.etsi.org/deliver/etsi_ts/135200_135299/135216/18.00.00_60/ts_135216v180000p.pdf", "Specification"),
  snowv: publication("implementation_snowv", "SNOW-V", "A separate stream cipher proposal designed for modern processors. The shared family name does not make it interchangeable with SNOW 3G.", "IETF 104 · SNOW-V presentation", "https://datatracker.ietf.org/meeting/104/materials/slides-104-saag-snow-v-stream-cipher-00", "Presentation"),
  zuc: publication("implementation_zuc", "ZUC", "A stream cipher used by two distinct mobile algorithms. 128-EEA3 encrypts data and 128-EIA3 checks integrity.", "ETSI TS 135 222 V16.0.0", "https://www.etsi.org/deliver/etsi_ts/135200_135299/135222/16.00.00_60/ts_135222v160000p.pdf", "Specification"),
  gsm: publication("implementation_gsm", "GSM cipher identifiers", "The specification distinguishes GSM ciphering options and states which ones a mobile station may implement.", "ETSI TS 143 020 V16.2.0", "https://www.etsi.org/deliver/etsi_ts/143000_143099/143020/16.02.00_60/ts_143020v160200p.pdf", "Specification"),
  bluetooth: publication("implementation_bluetooth", "E0 (Bluetooth)", "A cipher associated with older Bluetooth BR/EDR security modes. The applicable encryption algorithm depends on the transport and security mode.", "Bluetooth Core · Architecture", "https://www.bluetooth.com/wp-content/uploads/Files/Specification/HTML/Core_v7.0/out/en/architecture%2C-change-history%2C-and-conventions/architecture--arch-.html", "Specification"),
  fish: publication("implementation_fish", "FISH", "A historical software stream cipher. Its name is short for Fibonacci shrinking, a reference to its keystream generator.", "Blöcher and Dichtl · FISH", "https://doi.org/10.1007/3-540-58108-1_4", "Paper"),
  helix: publication("implementation_helix", "Helix", "An earlier stream cipher design that also computes a message authentication code. Its combined interface differs from an encryption-only stream cipher.", "Helix · designers’ paper", "https://www.schneier.com/wp-content/uploads/2016/02/paper-helix.pdf", "Paper"),
};

export const signingDocs = {
  frost: rfc("frost", "FROST threshold signatures", "A group of signers produces one Schnorr signature in two rounds. Each signer uses a private share. The verifier checks the result with the group public key.", 9591, "Informational"),
  fdh: publication("fdh_paper", "Full-domain hash signatures", "Section 3 describes the RSA full-domain hash construction.", "Bellare and Rogaway · FDH", "https://seclab.cs.ucdavis.edu/papers/Rogaway/exactsigs.pdf", "Paper"),
  quartz: publication("quartz_paper", "Quartz and HFEv−", "Historical background on the relationship between the Quartz signature scheme and the HFEv− family.", "Courtois · Quartz", "https://www.nicolascourtois.com/papers/quartzbounds.pdf", "Paper"),
  ramp: publication("sharing_thresholds", "Secret sharing thresholds", "Compares Shamir’s threshold scheme with ramp schemes that allow a gap between privacy and reconstruction.", "Lin et al. · Secret Sharing with Binary Shares", "https://arxiv.org/abs/1808.02974", "Preprint"),
};

export const goalDocs = {
  hashes: publication("hash_goals", "Cryptographic hash function", "Definitions of the three resistance properties expected of cryptographic hash functions.", "NIST glossary · Cryptographic hash function", "https://csrc.nist.gov/glossary/term/Cryptographic_hash_function", "Glossary"),
  privacy: rfc("privacy_terms", "Privacy considerations for Internet protocols", "Defines anonymity and unlinkability from the perspective of an observer.", 6973, "Informational"),
  covert: publication("covert_channel_goal", "Steganography", "What it means for an observer to be unable to tell whether a hidden message is present.", "Hopper · Carnegie Mellon", "https://csd.cs.cmu.edu/academics/doctoral/degrees-conferred/nicholas-j-hopper", "Thesis abstract"),
  availability: publication("availability_goal", "Availability", "Timely and reliable access to information and services.", "NIST glossary · Availability", "https://csrc.nist.gov/glossary/term/Availability", "Glossary"),
  liveness: publication("liveness_goal", "Proving Liveness Properties of Concurrent Programs", "Distinguishes eventual progress from properties that must always hold.", "Owicki and Lamport · Proving Liveness Properties", "https://lamport.azurewebsites.net/pubs/liveness.pdf", "Paper"),
};

export const exchangeDocs = {
  spake2: rfc("spake2", "SPAKE2", "A balanced password-authenticated key exchange (PAKE). Two parties that share a password derive a session key and confirm that they agree on the key.", 9382, "Informational", "2026-12-31"),
  spake2_plus: rfc("spake2_plus", "SPAKE2+", "An augmented PAKE. The client uses a password and the verifier uses a registration record derived from it. The two roles have different inputs.", 9383, "Informational", "2026-12-31"),
  opaque: rfc("opaque", "OPAQUE", "An augmented PAKE for client and server authentication. The protocol keeps the password hidden from the server even during registration.", 9807, "Informational", "2026-12-31"),
  bsidh: publication("bsidh", "B-SIDH", "Craig Costello’s historical variant of SIDH. The name identifies a separate proposal from the CSIDH family. This entry is for reading older papers.", "Costello · B-SIDH", "https://www.microsoft.com/en-us/research/publication/b-sidh-supersingular-isogeny-diffie-hellman-using-twisted-torsion/", "Paper", "2026-12-31"),
  csurf: publication("csurf", "CSURF", "A research variant of CSIDH described in the paper CSIDH on the Surface. The authors use CSURF-512 for a particular parameter set.", "PQCrypto 2020 · CSIDH on the Surface", "https://biblio.ugent.be/publication/8665496", "Paper", "2026-12-31"),
  eraser: publication("aedh", "Algebraic Eraser", "Older entries in this guide used the label AE-DH. The 2015 NIST Lightweight Cryptography Workshop slides describe this historical key agreement proposal as Algebraic Eraser.", "Lightweight Cryptography Workshop · Algebraic Eraser", "https://csrc.nist.gov/csrc/media/events/lightweight-cryptography-workshop-2015/documents/presentations/session8-atkins-gunnell.pdf", "Presentation", "2026-12-31"),
  hpke: rfc("rfc9180", "Hybrid Public Key Encryption (HPKE)", "Combines key encapsulation, key derivation and authenticated encryption. Hybrid here refers to public-key and symmetric techniques.", 9180, "Informational"),
  dh: rfc("dh_ansi", "Finite-field DH in CMS", "Documents a Diffie-Hellman method based on an ANSI X9.42 draft.", 2631, "Proposed Standard"),
  cms: rfc("dh_cms", "X25519 and X448 in CMS", "Describes ECDH and the X9.63 key derivation function in Cryptographic Message Syntax.", 8418, "Proposed Standard"),
  rabin: publication("rabin_report", "Rabin public-key functions", "The 1979 MIT report introducing Rabin’s public-key construction.", "Rabin · MIT-LCS-TR-212", "https://dspace.mit.edu/entities/publication/15016449-ca26-4d45-82ea-7c200d82d777", "Archive"),
  sec1: publication("sec1_ecies", "Elliptic curve cryptography", "Section 5.1 describes ECIES and its component choices.", "SEC 1 v2.0", "https://www.secg.org/sec1-v2.pdf", "Specification"),
  ecies: publication("rust_ecies", "ECIES curve options", "Curve choices and ephemeral key encodings in the Rust ecies crate.", "Rust · ecies configuration", "https://docs.rs/ecies/latest/ecies/config/enum.EllipticCurve.html", "Documentation"),
  jubjub: publication("jubjub_example", "ElGamal on JubJub", "An implementation example using points of the JubJub curve.", "Rust · jubjub_elgamal", "https://docs.rs/jubjub-elgamal/latest/jubjub_elgamal/index.html", "Documentation"),
  curves: publication("expired_curves", "Additional curves proposed for TLS", "Historical names in an expired 2014 proposal, including Curve1174 and Curve41417.", "Josefsson and Pégourié-Gonnard · expired TLS proposal", "https://datatracker.ietf.org/doc/html/draft-josefsson-tls-additional-curves-01", "Expired"),
  bd: publication("group_bd", "Conference key distribution", "Burmester and Desmedt describe a group key agreement protocol.", "Burmester and Desmedt · conference keys", "https://www.cs.fsu.edu/~burmeste/eurocrypt_plus_proof.pdf", "Paper"),
  mqv: publication("mqv_context", "MQV protocol names", "The fastd documentation distinguishes HMQV, FHMQV and the variant used by fastd.", "fastd · FHMQV-C", "https://fastd.readthedocs.io/en/stable/crypto/fhmqvc.html", "Documentation"),
  first: publication("pqc_first", "First-round submissions", "NIST’s original submission archive includes NTRUEncrypt and Titanium.", "NIST · PQC round one", "https://csrc.nist.gov/Projects/post-quantum-cryptography/post-quantum-cryptography-standardization/Round-1-Submissions", "Archive"),
  frodo: publication("frodo_history", "Frodo and FrodoKEM", "The 2019 specification distinguishes the 2016 exchange, the encryption component and the KEM.", "FrodoKEM · 2019 specification", "https://frodokem.org/files/FrodoKEM-specification-20190330.pdf", "Archive"),
  hfe: publication("hfe_history", "Hidden Field Equations", "Bibliographic record of Patarin’s 1996 introduction of HFE and IP.", "Patarin · EUROCRYPT 1996", "https://dblp.dagstuhl.de/rec/conf/eurocrypt/Patarin96.html", "Archive"),
  sike: publication("sike_notice", "SIKE and SIDH project warning", "The project advises against using either SIKE or SIDH.", "SIKE · project warning", "https://sike.org/", "Advisory"),
  csidh: publication("csidh_project", "CSIDH project", "A research proposal for non-interactive key exchange.", "CSIDH · project overview", "https://csidh.isogeny.org/", "Research"),
};

export const primitiveDocs = {
  pedersen: publication("pedersen_notes", "Pedersen commitments", "Explains hiding, binding and the additive property.", "ZKDocs · Pedersen", "https://www.zkdocs.com/docs/zkdocs/commitments/pedersen/", "Reference"),
  hash: publication("hash_notes", "Hash commitments", "Lecture 17 discusses committing to a value with randomness.", "MIT OpenCourseWare · MAS.S62", "https://ocw.mit.edu/courses/mas-s62-cryptocurrency-design-and-engineering-fall-2025/mitmas_s62f25_lec17_1080p_transcript.pdf", "Lecture"),
  twisted: publication("twisted_elgamal", "Twisted ElGamal encryption", "Section 2 describes a ciphertext that contains a Pedersen commitment.", "Solana · Twisted ElGamal", "https://spl.solana.com/assets/files/twisted_elgamal-2115c6b1e6c62a2bb4516891b8ae9ee0.pdf", "Specification"),
  integer: publication("integer_commitments", "Integer commitments", "Background on commitments to integers using an RSA modulus.", "IACR ePrint · 2025/081", "https://eprint.iacr.org/2025/081", "Preprint"),
  nonmalleable: publication("nm_commits", "Non-malleable commitments", "Explains why hiding alone leaves open the question of related commitments.", "Constant-Round Non-Malleable Commitments", "https://www.cs.cornell.edu/~rafael/papers/cnmc-full.pdf", "Paper"),
  extract: publication("extract_commits", "Extractable commitments", "Section 4.1 describes the committed value an extractor should recover.", "Cornell · extractable commitments", "https://www.cs.cornell.edu/~rafael/papers/BBsmc.pdf", "Paper"),
  equivocal: publication("equivocal_commits", "Equivocal commitments", "Describes simulated commitments in a secure computation proof.", "Adaptive and Concurrent Secure Computation", "https://www.cs.rochester.edu/u/muthuv/adapuc.pdf", "Paper"),
  sigma: publication("sigma_notes", "On Σ-protocols", "Definitions of special soundness and special honest-verifier zero knowledge.", "Damgård · On Σ-protocols", "https://cs.au.dk/~ivan/Sigma.pdf", "Lecture"),
  bullet: publication("bulletproofs_paper", "Bulletproofs", "Short zero-knowledge proofs for range statements and other claims.", "Stanford · Bulletproofs", "https://crypto.stanford.edu/bulletproofs/", "Project"),
  snark: publication("snark_intro", "What are zk-SNARKs?", "An introduction to succinct non-interactive proofs in Zcash.", "Zcash · zk-SNARKs", "https://z.cash/learn/what-are-zk-snarks/", "Overview"),
  stark: publication("stark_intro", "STARK technology", "Explains transparency and verification of computations.", "StarkWare · STARKs", "https://starkware.co/stark/", "Overview"),
  fri: publication("fri_paper", "Fast Reed-Solomon Interactive Oracle Proofs of Proximity", "The original FRI paper describes testing proximity to a Reed–Solomon code.", "ICALP 2018 · FRI", "https://doi.org/10.4230/LIPIcs.ICALP.2018.14", "Paper"),
  ot: publication("ot_notes", "Oblivious transfer", "A comparison of two choices and a larger menu of possible messages.", "Stanford · Oblivious Transfer", "https://crypto.stanford.edu/pbc/notes/crypto/ot.html", "Lecture"),
  extension: publication("ot_ext", "More Efficient Oblivious Transfer Extensions", "How base transfers support larger batches of transfers.", "ALSZ · OT extensions", "https://encrypto.de/papers/ALSZ17.pdf", "Paper"),
  delay: publication("vdf_survey", "A Survey of Two Verifiable Delay Functions", "Covers sequential evaluation, public verification and RSA groups.", "Stanford · VDF survey", "https://crypto.stanford.edu/~dabo/pubs/papers/VDFsurvey.pdf", "Survey"),
  isogeny: publication("vdf_curves", "Delay functions from curves", "Places isogeny-based delay functions in the context of earlier proposals.", "Cybersecurity · delay functions", "https://link.springer.com/article/10.1186/s42400-023-00189-2", "Paper"),
};

// Keep the catalogue tied to the same implementation examples as the maps.
function arkCurve(crate, name, description) {
  const moduleName = "ark_" + crate.replaceAll("-", "_");
  return publication(moduleName, name, description, "arkworks · " + name,
    "https://docs.rs/ark-" + crate + "/latest/" + moduleName + "/", "Documentation");
}

export const mathDocs = {
  hashCurve: rfc("hash_curve", "Hashing to elliptic curves", "Section 8.8 specifies separate suites for BLS12-381 G1 and G2.", 9380, "Informational"),
  pairing: publication("ark_pairing", "Pairing interface", "The pairing interface distinguishes two source groups and a target group.", "arkworks · Pairing", "https://docs.rs/ark-ec/latest/ark_ec/pairing/index.html", "Documentation"),
  bls377: arkCurve("bls12-377", "BLS12-377", "A Barreto–Lynn–Scott curve defined over a 377-bit prime field."),
  bw: arkCurve("bw6-761", "BW6-761", "The scalar field of BW6-761 matches the base field of BLS12-377."),
  bn: arkCurve("bn254", "BN254", "Documents the curve used by this library and the alternative names used in other implementations."),
  mnt4: arkCurve("mnt4-298", "MNT4-298", "An example of the MNT4 family with a 298-bit base field."),
  mnt6: arkCurve("mnt6-298", "MNT6-298", "An example of the MNT6 family with a 298-bit base field."),
  csidh: publication("csidh_examples", "CSIDH parameter names", "Historical examples from the authors’ ECC workshop presentation.", "CSIDH · ECC workshop", "https://csidh.isogeny.org/ECCworkshop.pdf", "Presentation"),
  ctidh: publication("ctidh_project", "CTIDH", "The project describes a constant-time implementation of the CSIDH group action.", "CTIDH · project overview", "https://ctidh.isogeny.org/", "Research"),
  actions: publication("group_actions_notes", "Group actions", "Lecture 3 defines actions of groups on sets.", "University of Utah · Group Actions", "https://www.math.utah.edu/~bertram/PCMI15/GroupActions.pdf", "Lecture"),
  ideals: publication("number_field_notes", "Class groups and units", "Introduces the ring of integers, fractional ideals and the ideal class group.", "Sharifi · Class groups and units", "https://math.ucla.edu/~sharifi/notes/iwasawa-ch01.html", "Lecture"),
  newhope: publication("newhope_spec", "NewHope polynomial arithmetic", "The submission specification describes how the scheme represents polynomials.", "NewHope · 2020 specification", "https://www.newhopecrypto.org/data/NewHope_2020_04_10.pdf", "Archive"),
  goppa: publication("goppa_example", "Binary Goppa codes", "The Classic McEliece project explains its choice of error-correcting code.", "Classic McEliece · overview", "https://classic.mceliece.org/", "Project"),
  bike: publication("bike_example", "QC-MDPC codes", "Section 1.3 describes the code family used in BIKE.", "BIKE · 2020 specification", "https://bikesuite.org/files/BIKE_Spec.2020.05.01.1.pdf", "Archive"),
  mq: publication("mq_example", "Multivariate quadratic maps", "Section 2 describes a public map made of multiple polynomials over a finite field.", "NIST PQC conference · Rainbow on Cortex-M4", "https://csrc.nist.gov/CSRC/media/Events/third-pqc-standardization-conference/documents/accepted-papers/kannwischer-rainbow-pqc2021.pdf", "Paper"),
};

export const modelDocs = {
  time: publication("time_models", "Computational limits", "Lecture 4 compares perfect secrecy with definitions that bound computation time.", "MIT · Lecture 4", "https://mlcrypto.mit.edu/course/scribe-notes/lec4_scribe.pdf", "Lecture"),
  quantum: publication("quantum_time", "Quantum polynomial time", "An introduction to computational complexity with quantum circuits.", "Arora and Barak · Quantum computation", "https://theory.cs.princeton.edu/complexity/ab_quantumchap.pdf", "Textbook"),
  space: publication("space_models", "Space complexity", "How to describe memory limits as functions of input size.", "Trevisan · Space complexity", "https://theory.stanford.edu/~trevisan/notes/complexitynotes02.pdf", "Lecture"),
  streaming: publication("stream_models", "Streaming algorithms", "The streaming model describes access to a sequence of inputs under a memory budget.", "Berkeley · Streaming algorithms", "https://people.eecs.berkeley.edu/~satishr/cs270/fa24/notes/streaming.pdf", "Lecture"),
  work: publication("work_span", "Work and span", "Distinguishes total work from the longest chain of dependent steps.", "Carnegie Mellon · 15-210", "https://www.cs.cmu.edu/afs/cs/academic/class/15210-f11/www/lectures/all.pdf", "Lecture"),
  known: publication("known_pairs", "Message access models", "Lecture 10 distinguishes given message pairs from queries to a service.", "Stony Brook · CSE 508", "https://www3.cs.stonybrook.edu/~mikepo/CSE508/2021/lectures/CSE508_2021_lecture_10_symmetric_key_cryptography.pdf", "Lecture"),
  network: rfc("network_model", "Writing security considerations", "How to describe the scope of a network threat model and the difference between passive and active behavior.", 3552, "Best Current Practice"),
  outsider: publication("outside_definition", "Outsider threat", "Defines the boundary in terms of a security domain and authorization.", "NIST glossary · Outsider threat", "https://csrc.nist.gov/glossary/term/outsider_threat", "Glossary"),
  tenancy: publication("shared_tenancy", "Shared and dedicated hardware", "Amazon EC2 illustrates how workloads belonging to different accounts can share physical hardware.", "AWS · Dedicated instances", "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-instance.html", "Documentation"),
  leakage: publication("observable_behavior", "Side channels", "Distinguishes intended outputs from observations such as elapsed time and power consumption.", "NIST glossary · Side channel", "https://csrc.nist.gov/glossary/term/side_channel", "Glossary"),
  symbolic: publication("symbolic_network", "Symbolic communication model", "The Tamarin manual describes its Dolev–Yao network model and how protocol rules define the environment.", "Tamarin manual · Advanced features", "https://tamarin-prover.com/manual/master/book/011_advanced-features.html", "Documentation"),
  logging: publication("safe_logging", "Handling sensitive log data", "The section on data to exclude discusses when to omit or mask personal information in application logs.", "OWASP · Logging Cheat Sheet", "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html", "Guidance"),
};

// Bibliographic entries for terminology. Existing records keep their own review dates.
export const terminology = {
  residues: publication("qr_notes", "Quadratic residues", "Defines squares modulo an integer and the terminology of quadratic residues.", "Stanford · Quadratic residues", "https://crypto.stanford.edu/pbc/notes/numbertheory/qr.html", "Lecture", "2026-12-31"),
  strong: publication("strong_dh_notes", "Short group signatures", "Defines the parameterized strong Diffie–Hellman assumption used by the authors.", "Boneh, Boyen and Shacham · Short Group Signatures", "https://crypto.stanford.edu/~dabo/pubs/papers/groupsigs.pdf", "Paper", "2026-12-31"),
  vectors: publication("vector_terms", "The mathematics of lattices", "Geometric definitions of lattice vectors, distance and linear independence.", "Simons Institute · The Mathematics of Lattices", "https://simons.berkeley.edu/sites/default/files/docs/14953/intro.pdf", "Lecture", "2026-12-31"),
  lattices: publication("lattice_terms", "A decade of lattice cryptography", "Reference for lattice notation, ideal lattices and learning problems.", "Peikert · A Decade of Lattice Cryptography", "https://web.eecs.umich.edu/~cpeikert/pubs/lattice-survey.pdf", "Survey", "2026-12-31"),
  sis: publication("sis_terms", "Short integer solutions", "Lecture notes introducing SIS and the role of the length bound.", "UT Austin · Topics in Cryptography", "https://www.cs.utexas.edu/~dwu4/courses/sp24/static/notes.pdf", "Lecture", "2026-12-31"),
  modules: publication("module_terms", "NIST third-round report", "The report defines Module-LWE and Module-SIS in its discussion of lattice terminology.", "NIST IR 8413 · Update 1", "https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf", "Report", "2026-12-31"),
  parity: publication("parity_terms", "Learning parity with noise", "Describes parity observations with binary noise.", "UT Austin · Burton and Cheng", "https://www.cs.utexas.edu/~dwu4/courses/sp22/static/projects/BurtonCheng.pdf", "Course paper", "2026-12-31"),
  subset: publication("subset_terms", "Subset sum", "Decision problem for a collection of numbers and a target sum.", "UC Davis · Subset sum", "https://www.cs.ucdavis.edu/~martel/122a/Subset-sum.pdf", "Lecture", "2026-12-31"),
  syndrome: publication("syndrome_terms", "Syndromes and error vectors", "The Classic McEliece specification gives an example of a decoding task with a prescribed weight.", "Classic McEliece · 2020 specification", "https://classic.mceliece.org/nist/mceliece-20201010.pdf", "Archive", "2026-12-31"),
  equivalence: publication("equivalence_terms", "Linear code equivalence", "A seminar on LESS distinguishes forms of equivalence between codes.", "NIST PQC seminar · LESS", "https://csrc.nist.gov/csrc/media/Projects/post-quantum-cryptography/documents/pqc-seminars/presentations/1-less-marco-baldi-03142023.pdf", "Presentation", "2026-12-31"),
  graphs: publication("isogeny_terms", "Isogeny graphs", "Lecture 22 introduces the vertices and edges of an isogeny graph.", "MIT 18.783 · Lecture 22", "https://ocw.mit.edu/courses/18-783-elliptic-curves-fall-2025/mit18_783_f25_lec_s_22.pdf", "Lecture", "2026-12-31"),
  polynomials: publication("ip_terms", "Multivariate cryptography", "Introduces multivariate systems and changes of coordinates between polynomial maps.", "PQCrypto School · Multivariate Cryptography", "https://2017.pqcrypto.org/school/slides/1-Basics.pdf", "Lecture", "2026-12-31"),
  hash: publication("hash_terms", "Hash function terminology", "Discusses why informal hash properties need precise definitions.", "MIT 6.857 · Hashing I", "https://courses.csail.mit.edu/6.857/2009/handouts/lecture/L02-hashing-I.pdf", "Lecture", "2026-12-31"),
  subgroup: publication("subgroup_terms", "Subgroups and cosets", "Defines the hidden subgroup problem in terms of a function on cosets.", "University of Washington · CSE 490Q", "https://courses.cs.washington.edu/courses/cse490q/20au/notes/26-notes1.pdf", "Lecture", "2026-12-31"),
  isomorphism: publication("graph_terms", "Isomorphic graphs", "Defines graph isomorphism as an adjacency-preserving correspondence.", "MathWorld · Isomorphic Graphs", "https://mathworld.wolfram.com/IsomorphicGraphs.html", "Reference", "2026-12-31"),
};

export const StandardsByTopic = {
  id: "standards",
  name: "Standards & References",
  nodes: [
    {
      id: "problem_vocabulary", name: "Mathematical problems and assumptions",
      nodes: Object.values(terminology),
    },
    {
      id: "threat_models", name: "Threat models and trust boundaries",
      nodes: Object.values(modelDocs),
    },
    {
      id: "math_examples", name: "Mathematical structures and group parameters",
      nodes: Object.values(mathDocs),
    },
    {
      id: "advanced_primitives", name: "Commitments, proofs, oblivious transfer and delay functions",
      nodes: Object.values(primitiveDocs),
    },
    {
      id: "implementation_blindingList", name: "Implementation safeguards and random generation",
      nodes: [
        implementationDocs.blinding,
        implementationDocs.masking,
        implementationDocs.recheck,
        implementationDocs.checksum,
        implementationDocs.random,
        implementationDocs.yarrow,
        implementationDocs.fortuna,
        implementationDocs.vmac,
        implementationDocs.ripemd,
        implementationDocs.whirlpool,
      ],
    },
    {
      id: "implementation_pcbcList", name: "Modes and historical constructions",
      nodes: [
        implementationDocs.pcbc,
        implementationDocs.aez,
        implementationDocs.lrw,
        implementationDocs.xex,
        implementationDocs.hbsh,
      ],
    },
    {
      id: "implementation_presentList", name: "Block cipher families and standards",
      nodes: [
        implementationDocs.present,
        implementationDocs.gift,
        implementationDocs.prince,
        implementationDocs.simeck,
        implementationDocs.skinny,
        implementationDocs.lblock,
        implementationDocs.anubis,
        implementationDocs.khazad,
        implementationDocs.kasumi,
      ],
    },
    {
      id: "implementation_grainList", name: "Stream ciphers and mobile networks",
      nodes: [
        implementationDocs.grain,
        implementationDocs.trivium,
        implementationDocs.mickey,
        implementationDocs.sober,
        implementationDocs.snow3g,
        implementationDocs.snowv,
        implementationDocs.zuc,
        implementationDocs.gsm,
        implementationDocs.bluetooth,
        implementationDocs.fish,
        implementationDocs.helix,
      ],
    },
    {
      id: "algorithm_sources_0", name: "Block ciphers and authenticated encryption",
      nodes: [
        algorithmDocs.cmac,
        algorithmDocs.ccm,
        algorithmDocs.ocb,
        algorithmDocs.siv,
        algorithmDocs.eax,
        algorithmDocs.cwc,
        algorithmDocs.hs,
        algorithmDocs.xchacha,
        algorithmDocs.finalists,
        algorithmDocs.round2,
        algorithmDocs.aescontest,
        algorithmDocs.camellia,
        algorithmDocs.camelliaModes,
        algorithmDocs.aria,
        algorithmDocs.ariaTls,
        algorithmDocs.seed,
        algorithmDocs.sm4,
        algorithmDocs.kuz,
        algorithmDocs.des,
        algorithmDocs.td,
        algorithmDocs.openlegacy,
        algorithmDocs.rc5,
      ],
    },
    {
      id: "algorithm_sources_1", name: "Streams, hashes and authentication",
      nodes: [
        algorithmDocs.salsa,
        algorithmDocs.xcha,
        algorithmDocs.chacha12,
        algorithmDocs.rabbit,
        algorithmDocs.sip,
        algorithmDocs.xcbc,
        algorithmDocs.umac,
        algorithmDocs.sha1,
        algorithmDocs.sha3,
        algorithmDocs.blake2,
        algorithmDocs.blake,
        algorithmDocs.scrypt,
        algorithmDocs.pkcs5,
        algorithmDocs.macPadding,
        algorithmDocs.padding,
      ],
    },
    {
      id: "algorithm_sources_2", name: "Key formats, storage and interoperability",
      nodes: [
        algorithmDocs.ocsp,
        algorithmDocs.ecdsa,
        algorithmDocs.jwa,
        algorithmDocs.ffdhe,
        algorithmDocs.modp,
        algorithmDocs.nistcurves,
        algorithmDocs.brainpool,
        algorithmDocs.sec2,
        algorithmDocs.pqc,
        algorithmDocs.pqc3,
        algorithmDocs.pqc2,
        algorithmDocs.tpm,
        algorithmDocs.enclave,
        algorithmDocs.dual,
        algorithmDocs.memcmp,
        algorithmDocs.bear,
        algorithmDocs.blind,
        algorithmDocs.engines,
        algorithmDocs.ikeGroups,
        algorithmDocs.rsaKem,
        algorithmDocs.clefia,
        algorithmDocs.cast,
        algorithmDocs.misty,
      ],
    },
    { id: "proof_sources", name: "Security definitions and proofs", nodes: Object.values(proofDocs) },
    {
      id: "sources_Libraries", name: "Implementation Libraries",
      nodes: [
        toolDocs.cryptoKit,
        toolDocs.swift,
        toolDocs.cng,
        toolDocs.webcrypto,
        toolDocs.openssl,
        toolDocs.libressl,
        toolDocs.wolfssl,
        toolDocs.mbedtls,
        toolDocs.nss,
        toolDocs.rustls,
        toolDocs.s2n,
        toolDocs.boringssl,
        toolDocs.psa,
        toolDocs.botan,
        toolDocs.crypto_pp,
        toolDocs.libgcrypt,
        toolDocs.nettle,
        toolDocs.rustcrypto,
        toolDocs.ring,
        toolDocs.awslc,
        toolDocs.liboqs,
        toolDocs.libsodium,
        toolDocs.tink,
        toolDocs.bc,
        toolDocs.pyca,
        toolDocs.pynacl,
        toolDocs.fernet,
        toolDocs.go,
        toolDocs.node,
        toolDocs.java,
        toolDocs.tinkjava,
        toolDocs.tinkaead,
        toolDocs.tinkhandle,
        toolDocs.tinkrotate,
        toolDocs.jose,
        toolDocs.asn, toolDocs.asn1crypto, toolDocs.asn1js,
        toolDocs.pem,
        toolDocs.saml,
        toolDocs.acme,
        toolDocs.pytls,
        toolDocs.pyopenssl,
        toolDocs.libsodiumjs,
        toolDocs.tweetnacl,
        toolDocs.gotls,
        toolDocs.dotnet,
        toolDocs.tinycrypt,
        toolDocs.cryptojs,
        toolDocs.sodiumoxide,
      ],
    },
    {
      id: "sources_VerificationTools", name: "Formal Verification and Analysis",
      nodes: [
        toolDocs.rocq,
        toolDocs.isabelle,
        toolDocs.pvs,
        toolDocs.lean,
        toolDocs.why3,
        toolDocs.easycrypt,
        toolDocs.cryptoverif,
        toolDocs.fstar,
        toolDocs.fiat,
        toolDocs.proverif,
        toolDocs.tamarin,
        toolDocs.scyther,
        toolDocs.avispa,
        toolDocs.maude,
        toolDocs.karamel,
        toolDocs.hacl,
        toolDocs.vale,
        toolDocs.ctverif, toolDocs.eccRandomization,
        toolDocs.mask,
        toolDocs.klee,
      ],
    },
    {
      id: "sources_TestingTools", name: "Testing and Misuse Detection",
      nodes: [
        toolDocs.wycheproof,
        toolDocs.testvectors,
        toolDocs.nist,
        toolDocs.lint,
        toolDocs.guard,
        toolDocs.semgrep,
        toolDocs.crylogger,
        toolDocs.tlsfuzzer,
        toolDocs.libfuzzer,
        toolDocs.afl,
        toolDocs.aflplus,
        toolDocs.fuzz,
        toolDocs.oss,
        toolDocs.cifuzz,
        toolDocs.stsrev,
        toolDocs.diehard,
        toolDocs.pract,
        toolDocs.ent,
        toolDocs.ctgrind,
        toolDocs.ctfuzz,
      ],
    },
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
        modeSpec.basic,
        modeSpec.xts,
        iso("iso18033", "Encryption terminology", "General concepts and definitions for the encryption algorithms series.", "18033-1:2021", 76156),
      ],
    },
    {
      id: "encryption_exchange", name: "Public-key encryption and key exchange",
      nodes: Object.values(exchangeDocs),
    },
    {
      id: "public-key", name: "Public keys and signatures",
      nodes: [
        x25519, ed25519, rsaSchemes, dss, stateful, lms,
        signingDocs.frost, signingDocs.fdh, signingDocs.quartz, signingDocs.ramp,
        modeSpec.pairwise,
        modeSpec.transport,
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
        modeSpec.drbg,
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
      id: "privacy_progress", name: "Privacy, availability and progress",
      nodes: Object.values(goalDocs),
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
      return terms.every(term => {
        if (/^\d+$/.test(term)) return identifiers.includes(term);
        // Keep short acronyms such as XTS from matching the end of “contexts”.
        if (/^[a-z]{3}$/.test(term)) return text.split(/[^a-z0-9]+/).some(word => word.startsWith(term));
        return text.includes(term);
      });
    }),
  })).filter(group => group.nodes.length);
}
