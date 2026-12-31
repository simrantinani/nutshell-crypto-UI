import { proofDocs, toolDocs, trustDocs, docs, x25519, ed25519, mlkem, hybridTls, entropy, randomBits, wrapping, lifecycle, aead, aes, gcm, hkdf, hmac, sha256, tls13 } from "../references.js";

export const paths = [
  {
    name: "Record protection in TLS",
    lessons: [
      {
        id: "protection", title: "Confidentiality and integrity", source: aead,
        question: "Which properties does the TLS record layer provide?",
        answer: "Confidentiality limits what an observer can infer about the plaintext. Integrity allows the recipient to detect modifications to the protected record.",
        example: "TLS 1.3 uses authenticated encryption for application data. The length of the encrypted record remains visible.",
        limit: "The scope of these guarantees ends at the TLS endpoints. A proxy terminating TLS has access to the plaintext.",
      },
      {
        id: "block-cipher", title: "Block ciphers", source: aes,
        question: "How is a block cipher used to encrypt a variable-length message?",
        answer: "For each key, a block cipher defines a permutation on blocks of a fixed length. A mode of operation specifies how to use this permutation to process a message.",
        example: "In counter mode the cipher is applied to successive counter blocks. The resulting keystream is combined with the plaintext by exclusive OR.",
        limit: "Counter mode alone provides no message authentication.",
      },
      {
        id: "aes", title: "AES", source: aes,
        question: "What do the parameters in AES-128 and AES-256 denote?",
        answer: "NIST published the Advanced Encryption Standard in 2001. AES always processes 128 bits (16 bytes) per block. The number in AES-128, AES-192 or AES-256 gives the key length.",
        example: "With AES-256 the key occupies 32 bytes. Each block of the cipher still occupies 16 bytes.",
        limit: "Choosing a longer key does not add message authentication. A mode such as GCM supplies that part.",
      },
      {
        id: "gcm", title: "AES-GCM", source: gcm,
        question: "How does GCM authenticate unencrypted fields?",
        answer: "Galois/Counter Mode combines counter-mode encryption with authentication of the ciphertext and associated data.",
        example: "In TLS 1.3 the record header is associated data. The header is transmitted in the clear and enters the computation of the authentication tag.",
        limit: "Each encryption under the same AES-GCM key needs a unique nonce. Only accept plaintext after the tag has been verified.",
      },
      {
        id: "tls13", title: "TLS 1.3", source: tls13,
        question: "How does the client authenticate the server in TLS 1.3?",
        answer: "In a certificate-based handshake, the browser checks the server’s certificate for the requested domain and verifies proof that the server controls the matching private key. Both sides derive traffic keys.",
        example: "With TLS_AES_128_GCM_SHA256, AES-128-GCM protects records. SHA-256 is used in the handshake transcript and key derivation.",
        limit: "The protection afforded by TLS does not extend to data stored by the receiving application.",
      },
    ],
  },
  {
    name: "Hashes, tags and keys",
    lessons: [
      {
        id: "sha256", title: "SHA-256", source: sha256,
        question: "What can be inferred from a matching digest?",
        answer: "SHA-256 takes an input and returns a 256-bit digest. The same bytes always produce the same digest. No secret key is involved.",
        example: "A release manifest may include a SHA-256 digest against which a downloaded file can be checked.",
        limit: "If someone can replace both the file and the expected digest, a match gives no assurance about the publisher.",
      },
      {
        id: "hmac", title: "HMAC", source: hmac,
        question: "What does verification of an HMAC establish?",
        answer: "HMAC combines a secret key and a hash function to produce a tag. The receiving service checks the tag over the same message bytes using its copy of the key.",
        example: "A service can use HMAC-SHA-256 to authenticate a webhook payload to a recipient with whom it shares a secret.",
        limit: "Both key holders can generate tags. HMAC does not hide the message or prove to an outsider which service sent it.",
      },
      {
        id: "hkdf", title: "HKDF", source: hkdf,
        question: "How are distinct keys derived from the same input key material?",
        answer: "HKDF uses HMAC. Extract converts input key material and a salt into a pseudorandom key. Expand uses that key and context information to derive output bytes.",
        example: "TLS 1.3 uses different labels for client and server traffic secrets, separating the two directions of a connection.",
        limit: "HKDF cannot turn a guessable password into a high-entropy secret. Passwords need a dedicated password hashing scheme.",
      },
    ],
  },
  {
    name: "A key’s life cycle",
    lessons: [
      {
        id: "entropy_source", title: "Entropy sources", source: entropy,
        question: "What is the role of an entropy source?",
        answer: "An entropy source collects observations of a noisy process and checks its health. The useful quantity is how much of the result remains unpredictable.",
        example: "An application generally obtains cryptographic randomness through the operating system, which manages the underlying entropy sources.",
        limit: "A sequence of timestamps may contain no repetitions and still be predictable. Uniqueness and unpredictability are distinct properties.",
      },
      {
        id: "random_bits", title: "Random bit generators", source: randomBits,
        question: "How can a service generate keys on demand?",
        answer: "A deterministic random bit generator (DRBG) starts with secret state seeded from entropy. It updates that state as it produces output. Reseeding brings in new entropy.",
        example: "An archiving service can generate a separate data encryption key for each archive using a library key-generation routine.",
        limit: "Expanding a seed produces more bits. It cannot create fresh entropy by itself.",
      },
      {
        id: "aes_kw", title: "Key wrapping", source: wrapping,
        question: "How can a data encryption key be stored alongside the ciphertext?",
        answer: "A key-encryption key protects a data key. AES-KW and AES-KWP provide confidentiality and integrity for the wrapped key material. KWP accommodates lengths that KW cannot handle directly.",
        example: "The service stores a wrapped data key with the archive and keeps the wrapping key in a separate key-management service.",
        limit: "Access to unwrap a key is sensitive. The service still needs to authorize that operation and record who requested it.",
      },
      {
        id: "automated_rotation", title: "Key rotation", source: lifecycle,
        question: "How does key rotation affect access to existing ciphertexts?",
        answer: "Rotation moves new operations to a replacement key. Each archive needs a way to identify which key version can recover its data key.",
        example: "During a planned change, a service can rewrap the stored data keys under a new wrapping key and check that recovery still works before retiring the old one.",
        limit: "A suspected compromise requires a separate response. Scheduled rotation alone cannot undo earlier disclosure.",
      },
    ],
  },
  {
    name: "Public keys in a TLS handshake",
    lessons: [
      {
        id: "x25519", title: "X25519", source: x25519,
        question: "How is a shared secret established using X25519?",
        answer: "X25519 is a Diffie–Hellman function. Each side combines its own private value with a public value from the other side. Both arrive at the same shared secret.",
        example: "In an ephemeral exchange the client and server transmit their respective public values and retain the corresponding private values locally.",
        limit: "Key agreement alone provides no assurance of the identity of the peer.",
      },
      {
        id: "mlkem", title: "ML-KEM", source: mlkem,
        question: "Which values are exchanged in key encapsulation?",
        answer: "One party provides a public encapsulation key. The other uses it to generate a ciphertext and a shared secret. The first party recovers that secret from the ciphertext with its private decapsulation key.",
        example: "In the X25519MLKEM768 TLS group the client supplies the ML-KEM encapsulation key and the server returns the encapsulation ciphertext.",
        limit: "The encapsulation ciphertext is part of key establishment. Symmetric traffic keys protect application data.",
      },
      {
        id: "pq_tls", title: "Hybrid key agreement", source: hybridTls,
        question: "How do X25519 and ML-KEM contribute to the TLS key schedule?",
        answer: "This TLS 1.3 group combines X25519 with ML-KEM-768. The two shared secrets contribute to the TLS key schedule.",
        example: "The browser offers a hybrid key share. If the server selects that group, its reply contains both an X25519 public value and an ML-KEM ciphertext.",
        limit: "The group name describes how the connection establishes keys. The server’s signature algorithm is a separate choice.",
      },
      {
        id: "ed25519", title: "Ed25519", source: ed25519,
        question: "How does the browser check the server’s identity?",
        answer: "Ed25519 is a signature algorithm. A server with an appropriate certificate can sign the handshake using its private key. The browser verifies that signature using the public key in the certificate.",
        example: "The client also validates the certificate chain and checks that the certificate covers the requested hostname.",
        limit: "The signature authenticates the handshake transcript. Separate symmetric keys protect the application records.",
      },
    ],
  },
  {
    name: "From a certificate to a PEM file",
    lessons: [
      {
        id: "x509", title: "X.509 certificates", source: docs.certificate,
        question: "Which information does an X.509 certificate bind to a public key?",
        answer: "A certificate binds a public key to information about its subject. The issuer signs the certificate data, including its validity period and extensions.",
        example: "A server certificate may include the DNS name api.example.org in its subject alternative name extension.",
        limit: "A readable certificate can still be expired, untrusted or issued for a different site.",
      },
      {
        id: "spki", title: "SubjectPublicKeyInfo", source: docs.certificate,
        question: "Where is the public key inside the certificate?",
        answer: "The SubjectPublicKeyInfo (SPKI) field holds an algorithm identifier and the public key bits. The issuer’s signature is a separate part of the certificate.",
        example: "When the server proves it holds the signing key, the browser uses the public key in the leaf certificate to check that proof.",
        limit: "Extracting SPKI leaves out the certificate’s names, dates and issuer signature.",
      },
      {
        id: "asn1", title: "ASN.1", source: docs.asn,
        question: "How is the structure of a certificate specified?",
        answer: "Abstract Syntax Notation One describes data types and how they fit together. A specification can define a sequence containing an identifier, dates and a public key structure.",
        example: "A browser and a certificate inspection tool both recognize the public key field because they use the same certificate definition.",
        limit: "A description of the fields still needs rules for converting values to bytes.",
      },
      {
        id: "der", title: "DER", source: docs.encoding,
        question: "Which representation of a certificate is signed?",
        answer: "Distinguished Encoding Rules give an ASN.1 value a canonical binary encoding. The certificate issuer signs the DER encoding of the part called TBSCertificate.",
        example: "The browser can check the signature using those bytes. Rearranging the fields into a readable text report changes the representation.",
        limit: "Conformance to DER establishes a property of the encoding. Certificate validation requires additional checks.",
      },
      {
        id: "pem", title: "PEM", source: docs.pem,
        question: "How does PEM relate to DER?",
        answer: "A common PEM representation wraps the certificate bytes in Base64 and surrounds them with BEGIN CERTIFICATE and END CERTIFICATE lines.",
        example: "Exporting the same certificate as DER and PEM gives two different files. Decoding the Base64 body of this PEM recovers the DER bytes.",
        limit: "The .pem extension identifies no particular object type. The labels distinguish certificates from other objects, including private keys.",
      },
    ],
  },
  {
    name: "Signature verification and key rotation",
    lessons: [
      {
        id: "trust_anchor", title: "Trust anchors", source: docs.certificate,
        question: "Where does certificate path validation begin?",
        answer: "A verifier relies on a trust anchor configured independently of the certificate under examination. A valid certification path connects the subject’s public key to this anchor.",
        example: "A client verifying a signed software release may additionally require a certificate valid for code signing and a particular publisher identity.",
        limit: "A self-signature alone provides no basis for accepting a root certificate as a trust anchor.",
      },
      {
        id: "managed_signer", title: "Managed signing", source: trustDocs.signing,
        question: "Which operations require access to the private key?",
        answer: "A key management service can perform signing operations on behalf of an authorized caller while retaining custody of the private key.",
        example: "A release service can submit a manifest containing the software version and the digests of the corresponding binaries for signing.",
        limit: "Permission to invoke the signing operation and approval of a particular release are separate policy decisions.",
      },
      {
        id: "local_verification", title: "Offline verification", source: trustDocs.signing,
        question: "Which checks can a verifier perform offline?",
        answer: "Given a trusted public key and the signed bytes, signature verification is a local computation.",
        example: "A client can verify the signature on a release manifest and compare the digest of a downloaded binary with the digest in the manifest.",
        limit: "A valid signature gives no assurance that the release is current. Information about subsequent revocation may also be unavailable offline.",
      },
      {
        id: "issuer_rotation", title: "Changing signing keys", source: lifecycle,
        question: "How does routine key rotation affect existing signatures?",
        answer: "The new verification key must reach verifiers before the corresponding signing key is used. Earlier signatures may still require the previous public key.",
        example: "A release archive may retain several trusted public keys indexed by key identifier. The identifier selects a key from this set.",
        limit: "A suspected compromise requires a separate assessment of revocation and the validity of earlier signatures.",
      },
    ],
  },
  {
    name: "Record encryption with Tink",
    lessons: [
      {
        id: "tink_record", title: "Record encryption", source: toolDocs.tinkjava,
        question: "Which interface provides confidentiality and integrity for a stored record?",
        answer: "Tink exposes authenticated encryption with associated data (AEAD) as a primitive for encrypting and authenticating messages.",
        example: "A database application can serialize the confidential fields of a row and store the resulting ciphertext alongside a public row identifier.",
        limit: "The application remains responsible for authorizing access to the decrypted fields.",
      },
      {
        id: "tink_context", title: "Binding a ciphertext to a row", source: toolDocs.tinkaead,
        question: "How is a ciphertext bound to a particular database row?",
        answer: "The application supplies a canonical encoding of the expected row identifier as associated data at both encryption and decryption.",
        example: "For a read operation, the application derives the expected identifier from the requested row. A ciphertext copied from a different row then fails authentication.",
        limit: "The identifier must be obtained independently of the ciphertext. Associated data is authenticated and receives no confidentiality protection.",
      },
      {
        id: "tink_storage", title: "Protect the keyset", source: toolDocs.tinkhandle,
        question: "Where should the service keep the encryption keys?",
        answer: "Tink can encrypt the collection of keys with a separate key managed by a key management service.",
        example: "The service loads the encrypted keyset and uses its service identity to request access to the wrapping key.",
        limit: "Control who can use the wrapping key and plan for outages. A backup of the encrypted keyset alone cannot restore access.",
      },
      {
        id: "tink_rotation", title: "Rotate the primary key", source: toolDocs.tinkrotate,
        question: "Which keys are required after rotation?",
        answer: "A Tink keyset has one primary key for new encryption. Older enabled keys can still decrypt existing records.",
        example: "Readers need the new key before writers begin using it. A compatibility test should include ciphertexts produced on either side of the transition.",
        limit: "Changing the primary key leaves stored ciphertext unchanged. Account for backups before retiring an old key.",
      },
    ],
  },
  {
    name: "Properties of authenticated encryption",
    lessons: [
      {
        id: "record_correctness", title: "Correctness", source: aead,
        question: "What is the correctness condition for authenticated encryption?",
        answer: "Authenticated encryption should return the original message when the receiver decrypts the unchanged ciphertext with the correct key, nonce and associated data.",
        example: "For a database record, decryption with the original key, nonce and row identifier recovers the serialized fields supplied at encryption.",
        limit: "Correctness alone implies neither confidentiality nor integrity.",
      },
      {
        id: "record_privacy", title: "Confidentiality", source: proofDocs.properties,
        question: "Which information is excluded from the confidentiality claim?",
        answer: "A confidentiality claim describes what the encrypted message hides under the stated assumptions. It may allow the message length to be visible.",
        example: "A database may store an encrypted payload alongside a public row identifier used as associated data.",
        limit: "The confidentiality claim for the payload does not extend to the identifier.",
      },
      {
        id: "ae_ind_cpa_int_ctxt", title: "Ciphertext integrity", source: proofDocs.properties,
        question: "What is the effect of changing the associated data?",
        answer: "Authenticated decryption checks the ciphertext and associated data together. If authentication fails, the application must reject the record.",
        example: "If the row identifier supplied to decryption differs from the authenticated identifier, verification should fail except with the probability allowed by the security bound.",
        limit: "The guarantee depends on the specified key and nonce rules. It also leaves open whether the same record has been presented before.",
      },
      {
        id: "record_replay", title: "Replay protection", source: aead,
        question: "Does ciphertext integrity imply freshness?",
        answer: "A previously accepted ciphertext remains authentic when submitted again with the same inputs. A protocol can maintain state to distinguish new messages from repetitions.",
        example: "A receiver can authenticate a sequence number as associated data and record which sequence numbers it has already accepted under the current key.",
        limit: "If several receivers enforce a common replay policy, their acceptance state must be coordinated.",
      },
    ],
  },
];

// Alternate tree labels for one lesson share its navigation and citation.
const byId = new Map();
for (const path of paths) {
  path.lessons.forEach((lesson, index) => byId.set(lesson.id, { path, index }));
}
byId.set("eddsa", byId.get("ed25519"));
byId.set("aes_kwp", byId.get("aes_kw"));
byId.set("aes_gcm", byId.get("gcm"));

export function lookupLesson(id) {
  return byId.get(id);
}
