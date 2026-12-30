import { aead, aes, gcm, hkdf, hmac, sha256, tls13 } from "../references.js";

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
        answer: "The Advanced Encryption Standard always processes 128 bits (16 bytes) per block. The number in AES-128, AES-192 or AES-256 gives the key length.",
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
];

// Alternate tree labels for one lesson share its navigation and citation.
const byId = new Map();
for (const path of paths) {
  path.lessons.forEach((lesson, index) => byId.set(lesson.id, { path, index }));
}
byId.set("aes_gcm", byId.get("gcm"));

export function lookupLesson(id) {
  return byId.get(id);
}
