import { proofDocs, toolDocs, trustDocs, docs, x25519, ed25519, mlkem, hybridTls, entropy, randomBits, wrapping, lifecycle, aead, aes, gcm, hkdf, hmac, sha256, tls13 } from "../references.js";

export const paths = [
  {
    name: "From a train ticket to TLS",
    lessons: [
      {
        id: "protection", title: "Confidentiality and integrity", source: aead,
        question: "Who can read the ticket? Who can change it?",
        answer: "Confidentiality protects the contents from observers. Integrity lets the receiver detect changes. Both matter when your browser downloads a ticket.",
        example: "A passenger on the same Wi-Fi should neither learn your booking code nor be able to change the seat number without detection.",
        limit: "A valid ticket can still be presented twice. The railway has to track redemption separately.",
      },
      {
        id: "block-cipher", title: "Block ciphers", source: aes,
        question: "How does a fixed-size operation help protect a whole ticket?",
        answer: "For a given key, a block cipher maps each possible input block to a distinct output block of the same size. The key holder can reverse that mapping.",
        example: "A ticket PDF can span thousands of blocks. A mode of operation defines how to apply the cipher across the message.",
        limit: "A block cipher alone supplies no rule for authenticating the complete file.",
      },
      {
        id: "aes", title: "AES", source: aes,
        question: "Which number tells you the size of the block?",
        answer: "NIST published the Advanced Encryption Standard in 2001. AES always processes 128 bits (16 bytes) per block. The number in AES-128, AES-192 or AES-256 gives the key length.",
        example: "With AES-256 the key occupies 32 bytes. Each block of the cipher still occupies 16 bytes.",
        limit: "Choosing a longer key does not add message authentication. A mode such as GCM supplies that part.",
      },
      {
        id: "gcm", title: "AES-GCM", source: gcm,
        question: "How can a visible header be protected?",
        answer: "Galois/Counter Mode uses AES to encrypt the payload and generates an authentication tag that also covers associated data. The receiver can read that extra data without decrypting it.",
        example: "When TLS uses AES-GCM, a record can carry part of your ticket. The record header is visible, but changing it causes verification to fail.",
        limit: "Each encryption under the same AES-GCM key needs a unique nonce. Only accept plaintext after the tag has been verified.",
      },
      {
        id: "tls13", title: "TLS 1.3", source: tls13,
        question: "How does the browser know which server sent the ticket?",
        answer: "In a certificate-based handshake, the browser checks the server’s certificate for the requested domain and verifies proof that the server controls the matching private key. Both sides derive traffic keys.",
        example: "With TLS_AES_128_GCM_SHA256, AES-128-GCM protects records. SHA-256 is used in the handshake transcript and key derivation.",
        limit: "TLS protects the download. Once the ticket is saved, access to the local file depends on the device and its apps.",
      },
    ],
  },
  {
    name: "Hashes, tags and keys",
    lessons: [
      {
        id: "sha256", title: "SHA-256", source: sha256,
        question: "Did the file change?",
        answer: "SHA-256 takes an input and returns a 256-bit digest. The same bytes always produce the same digest. No secret key is involved.",
        example: "You can compare a downloaded file’s digest with a value obtained from a trusted release record.",
        limit: "If someone can replace both the file and the expected digest, a match gives no assurance about the publisher.",
      },
      {
        id: "hmac", title: "HMAC", source: hmac,
        question: "Can two services authenticate a message?",
        answer: "HMAC combines a secret key and a hash function to produce a tag. The receiving service checks the tag over the same message bytes using its copy of the key.",
        example: "A ticketing service can authenticate a booking notification to a partner with HMAC-SHA-256.",
        limit: "Both key holders can generate tags. HMAC does not hide the message or prove to an outsider which service sent it.",
      },
      {
        id: "hkdf", title: "HKDF", source: hkdf,
        question: "How do we get separate keys for separate jobs?",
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
        question: "Where does unpredictability come from?",
        answer: "An entropy source collects observations of a noisy process and checks its health. The useful quantity is how much of the result remains unpredictable.",
        example: "A ticket service asks the operating system for cryptographic randomness. It does not have to measure hardware noise itself.",
        limit: "A timestamp can be different for each ticket and still be predictable. Uniqueness and unpredictability are different requirements.",
      },
      {
        id: "random_bits", title: "Random bit generators", source: randomBits,
        question: "How can a service generate keys on demand?",
        answer: "A deterministic random bit generator (DRBG) starts with secret state seeded from entropy. It updates that state as it produces output. Reseeding brings in new entropy.",
        example: "A service uses a cryptographic library’s key-generation function to create a fresh key for each archive of bookings.",
        limit: "Expanding a seed produces more bits. It cannot create fresh entropy by itself.",
      },
      {
        id: "aes_kw", title: "Key wrapping", source: wrapping,
        question: "How can the archive key travel with the encrypted archive?",
        answer: "A key-encryption key protects a data key. AES-KW and AES-KWP provide confidentiality and integrity for the wrapped key material. KWP accommodates lengths that KW cannot handle directly.",
        example: "The service stores a wrapped data key with the archive and keeps the wrapping key in a separate key-management service.",
        limit: "Access to unwrap a key is sensitive. The service still needs to authorize that operation and record who requested it.",
      },
      {
        id: "automated_rotation", title: "Key rotation", source: lifecycle,
        question: "What happens to last year’s archives when a key changes?",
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
        question: "How can two strangers agree on a secret?",
        answer: "X25519 is a Diffie–Hellman function. Each side combines its own private value with a public value from the other side. Both arrive at the same shared secret.",
        example: "Your browser and the ticket server exchange fresh public values. Each keeps its own private value on its device.",
        limit: "Agreement alone does not tell your browser who is on the other end. The protocol also needs authentication.",
      },
      {
        id: "mlkem", title: "ML-KEM", source: mlkem,
        question: "What travels across the network in a KEM?",
        answer: "One party provides a public encapsulation key. The other uses it to generate a ciphertext and a shared secret. The first party recovers that secret from the ciphertext with its private decapsulation key.",
        example: "In a hybrid TLS handshake, your browser supplies the ML-KEM public key. The server returns the encapsulation ciphertext.",
        limit: "The ciphertext carries key-establishment data. Your ticket is protected later with symmetric traffic keys.",
      },
      {
        id: "pq_tls", title: "Hybrid key agreement", source: hybridTls,
        question: "Why are there two names in X25519MLKEM768?",
        answer: "This TLS 1.3 group combines X25519 with ML-KEM-768. The two shared secrets contribute to the TLS key schedule.",
        example: "The browser offers a hybrid key share. If the server selects that group, its reply contains both an X25519 public value and an ML-KEM ciphertext.",
        limit: "The group name describes how the connection establishes keys. The server’s signature algorithm is a separate choice.",
      },
      {
        id: "ed25519", title: "Ed25519", source: ed25519,
        question: "How does the browser check the server’s identity?",
        answer: "Ed25519 is a signature algorithm. A server with an appropriate certificate can sign the handshake using its private key. The browser verifies that signature using the public key in the certificate.",
        example: "The browser also checks the certificate chain and the requested domain. Together these checks connect the handshake to the ticket service.",
        limit: "The signature authenticates the handshake. The connection uses separate symmetric keys to protect your booking details.",
      },
    ],
  },
  {
    name: "From a certificate to a PEM file",
    lessons: [
      {
        id: "x509", title: "X.509 certificates", source: docs.certificate,
        question: "What does the ticket site send to your browser?",
        answer: "A certificate binds a public key to information about its subject. The issuer signs the certificate data, including its validity period and extensions.",
        example: "The certificate for tickets.example can list that DNS name in its subject alternative name extension.",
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
        question: "How do different programs agree on the fields?",
        answer: "Abstract Syntax Notation One describes data types and how they fit together. A specification can define a sequence containing an identifier, dates and a public key structure.",
        example: "A browser and a certificate inspection tool both recognize the public key field because they use the same certificate definition.",
        limit: "A description of the fields still needs rules for converting values to bytes.",
      },
      {
        id: "der", title: "DER", source: docs.encoding,
        question: "How does a structured certificate become bytes?",
        answer: "Distinguished Encoding Rules give an ASN.1 value a canonical binary encoding. The certificate issuer signs the DER encoding of the part called TBSCertificate.",
        example: "The browser can check the signature using those bytes. Rearranging the fields into a readable text report changes the representation.",
        limit: "A valid DER encoding tells you that the object is well formed. Trust requires additional checks.",
      },
      {
        id: "pem", title: "PEM", source: docs.pem,
        question: "Why does an exported certificate look like text?",
        answer: "A common PEM representation wraps the certificate bytes in Base64 and surrounds them with BEGIN CERTIFICATE and END CERTIFICATE lines.",
        example: "Exporting the same certificate as DER and PEM gives two different files. Decoding the Base64 body of this PEM recovers the DER bytes.",
        limit: "The .pem extension alone cannot tell you what the file contains. A PEM file can also hold a private key. Check the label before sharing.",
      },
    ],
  },
  {
    name: "How a ticket gets signed",
    lessons: [
      {
        id: "trust_anchor", title: "Trust anchors", source: docs.certificate,
        question: "How does the gate recognize the railway?",
        answer: "The operator provisions a trusted root key on the scanner. The scanner can then validate a path from the ticket signer’s certificate to that root.",
        example: "The scanner also checks that the certified key belongs to a permitted railway and is authorized for ticket signing.",
        limit: "A root key supplied only by the ticket itself would let the ticket choose whom the scanner trusts.",
      },
      {
        id: "managed_signer", title: "Managed signing", source: trustDocs.signing,
        question: "Where does the private key go?",
        answer: "The railway can keep it inside a key management service. An authorized application sends a signing request and receives the signature.",
        example: "After approving payment, the app requests a signature over the ticket ID, route and expiry encoded together.",
        limit: "The key service checks access to the key. The railway app is responsible for checking the sale.",
      },
      {
        id: "local_verification", title: "Offline verification", source: trustDocs.signing,
        question: "Can the gate check the ticket in a tunnel?",
        answer: "Yes, if the gate already has the trusted verification key and the necessary validation data. It checks the signature over the signed ticket bytes locally.",
        example: "The gate can also compare the signed route and expiry with its station and clock.",
        limit: "Two gates can verify the same signature. Detecting a second use across gates requires shared redemption records.",
      },
      {
        id: "issuer_rotation", title: "Changing signing keys", source: lifecycle,
        question: "What happens to tickets sold before a planned key change?",
        answer: "Distribute the new verification key first. Switch issuance to the new key while retaining the old public key for outstanding tickets.",
        example: "A Sunday ticket still works on Monday because the gate can select the previous trusted public key by its identifier.",
        limit: "This assumes routine rotation. A suspected compromise requires a separate decision about revocation and outstanding tickets.",
      },
    ],
  },
  {
    name: "Protect a booking with Tink",
    lessons: [
      {
        id: "tink_record", title: "Record encryption", source: toolDocs.tinkjava,
        question: "What should the booking service ask the library to do?",
        answer: "Use authenticated encryption with associated data (AEAD) to keep the passenger details private and detect changes when reading them.",
        example: "The app encodes the passenger details, encrypts them and saves the ciphertext in the booking row.",
        limit: "Encryption protects the stored bytes. The service still decides who may read the passenger details.",
      },
      {
        id: "tink_context", title: "Bind the booking ID", source: toolDocs.tinkaead,
        question: "How can the app tell which booking the record belongs to?",
        answer: "Supply the expected booking ID as associated data. Decryption requires exactly the same bytes that were used during encryption.",
        example: "When reading booking 42, the app derives the ID from the requested row. A record encrypted for booking 43 fails the check.",
        limit: "Associated data remains visible. Keep passenger names inside the encrypted record.",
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
        question: "Can the service still read yesterday’s bookings?",
        answer: "A Tink keyset has one primary key for new encryption. Older enabled keys can still decrypt existing records.",
        example: "Give readers the new key before making it primary for writers. Test both a new booking and a sample from yesterday.",
        limit: "Changing the primary key leaves stored ciphertext unchanged. Account for backups before retiring an old key.",
      },
    ],
  },
  {
    name: "Read a security claim",
    lessons: [
      {
        id: "record_correctness", title: "Correctness", source: aead,
        question: "What should happen to a valid record?",
        answer: "Authenticated encryption should return the original message when the receiver decrypts the unchanged ciphertext with the correct key, nonce and associated data.",
        example: "The railway encrypts a passenger name and authenticates a visible route ID. The gate supplies that same ID and recovers the name.",
        limit: "A successful round trip checks one example. It tells us little about what a bystander could learn.",
      },
      {
        id: "record_privacy", title: "Confidentiality", source: proofDocs.properties,
        question: "Which details does a bystander learn?",
        answer: "A confidentiality claim describes what the encrypted message hides under the stated assumptions. It may allow the message length to be visible.",
        example: "The passenger name is encrypted. The route ID is associated data, so anyone reading the ticket can still see the route.",
        limit: "List visible fields separately before making a privacy claim about the whole ticket.",
      },
      {
        id: "ae_ind_cpa_int_ctxt", title: "Ciphertext integrity", source: proofDocs.properties,
        question: "What does the gate check before using the name?",
        answer: "Authenticated decryption checks the ciphertext and associated data together. If authentication fails, the application must reject the record.",
        example: "A reader supplies a different route ID by mistake. The authentication check should fail and the gate should discard the record.",
        limit: "The guarantee depends on the specified key and nonce rules. It also leaves open whether the same record has been presented before.",
      },
      {
        id: "record_replay", title: "Replay protection", source: aead,
        question: "Has this ticket already been used?",
        answer: "The original record remains authentic on a second presentation. Enforcing a single journey requires the ticket system to track use separately.",
        example: "The gate asks a shared service to mark the ticket as redeemed only if it was previously unused. The service performs the check and update together.",
        limit: "An offline gate may lack recent redemption information. The railway needs an explicit policy for that situation.",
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
