import { resolveNote } from "./topicPages.js";

export const operations = [
  {
    id: "hmac", path: "primitives/hmac", role: "Message authentication",
    input: "A message and a shared secret key.",
    output: "An authentication tag.",
    use: "The receiver computes the tag over the same bytes and checks it against the received tag.",
    scope: "Each holder of the key can produce a tag. The tag alone cannot distinguish between them.",
  },
  {
    id: "ed25519", path: "signatures/ed25519", role: "Digital signature",
    input: "A message and the signer’s private key.",
    output: "A signature.",
    use: "A verifier checks the signature against the message using the corresponding public key.",
    scope: "Attribution to a person or service depends on how the verifier associates the public key with that identity.",
  },
  {
    id: "gcm", path: "AEAD/gcm", role: "Authenticated encryption",
    input: "A secret key, a nonce, a plaintext and optional associated data.",
    output: "A ciphertext and an authentication tag.",
    use: "The recipient supplies the key, nonce and associated data. Authenticated decryption returns the plaintext or reports failure.",
    scope: "Associated data remains visible. Each encryption under a given key requires a distinct nonce.",
  },
  {
    id: "oaep", path: "asymmetric/oaep", role: "Public-key encryption",
    input: "The recipient’s public key, a short message, an optional label and fresh randomness.",
    output: "A ciphertext encoding the sender’s chosen message.",
    use: "The recipient decrypts with the private key and the agreed label and parameters.",
    scope: "Anyone with the public key can encrypt a message. Successful decryption alone does not identify the sender.",
  },
  {
    id: "mlkem", path: "asymmetric/mlkem", role: "Key encapsulation",
    input: "The recipient’s encapsulation key and fresh randomness.",
    output: "A shared secret and an encapsulation ciphertext.",
    use: "The sender transmits the ciphertext. The recipient uses the decapsulation key to derive the corresponding secret.",
    scope: "The secret is generated during encapsulation. Protection of application data is a separate operation.",
  },
  {
    id: "x25519", path: "KeyExchange/x25519", role: "Key agreement",
    input: "One party’s private scalar and the peer’s public value.",
    output: "A shared value computed locally by each party.",
    use: "The parties exchange public values. A protocol can use the result of the two local computations as input to key derivation.",
    scope: "The protocol must establish the association between a public value and the intended peer.",
  },
  {
    id: "sha256", path: "primitives/sha256", role: "Hashing",
    input: "A message. There is no secret key.",
    output: "A 256-bit digest.",
    use: "A reader can recompute the digest of a file and compare it with a trusted reference value.",
    scope: "The digest alone provides no evidence of the identity of the publisher.",
  },
  {
    id: "hkdf", path: "primitives/hkdf", role: "Key derivation",
    input: "Input key material, an optional salt, context information and the requested output length.",
    output: "Derived key material of the requested length, subject to the expansion limit.",
    use: "The parties use the same inputs and context to derive corresponding keys. Distinct labels can separate their intended uses.",
    scope: "The quality of the input key material matters. HKDF cannot supply entropy missing from the input.",
  },
].map(item => {
  const href = "#notes/" + item.path;
  const { title, node } = resolveNote(href);
  return { ...item, href, title, reference: node.reference, source: node.source };
});

export const pairs = [
  ["hmac", "ed25519", "A verifier of an HMAC holds the secret needed to generate tags. A verifier of an Ed25519 signature needs only the public key."],
  ["oaep", "mlkem", "RSA-OAEP encrypts a message selected by the sender. ML-KEM generates a shared secret as part of encapsulation."],
  ["x25519", "mlkem", "X25519 combines a local private value with a peer’s public value. In ML-KEM, one party encapsulates a secret and the other decapsulates it."],
  ["gcm", "hmac", "Both constructions authenticate data under a shared key. AES-GCM also encrypts the plaintext."],
  ["sha256", "hkdf", "SHA-256 computes a digest. HKDF uses HMAC with a chosen hash function to derive key material for a specified context."],
];

const distinctions = [
  ...pairs,
  ["hmac", "oaep", "HMAC lets a recipient authenticate a message using a shared key. RSA-OAEP lets any sender encrypt a short message for the holder of a particular private key."],
  ["hmac", "mlkem", "HMAC assumes that the parties already share a key. ML-KEM establishes a secret from which a protocol can derive such a key."],
  ["hmac", "x25519", "X25519 contributes a shared value to a key schedule. HMAC can use a key derived from that value to authenticate messages."],
  ["hmac", "sha256", "Anyone with the message can recompute its SHA-256 digest. Computing an HMAC over the same message additionally requires the secret key."],
  ["hmac", "hkdf", "HKDF uses HMAC internally. The output of HKDF is key material, whereas a message authentication protocol sends an HMAC tag to a verifier."],
  ["ed25519", "gcm", "An Ed25519 signature can be checked publicly. AES-GCM protects a message for recipients who hold the shared encryption key."],
  ["ed25519", "oaep", "The public key has a different role in each scheme. An Ed25519 verifier uses it to check a signature. An RSA-OAEP sender uses it to encrypt a message."],
  ["ed25519", "mlkem", "An Ed25519 signing key produces signatures over messages. An ML-KEM decapsulation key recovers a shared secret from an encapsulation ciphertext."],
  ["ed25519", "x25519", "Ed25519 signs messages. X25519 establishes a shared value. A protocol can use a signature to authenticate the exchange."],
  ["ed25519", "sha256", "For a software release, a SHA-256 digest identifies the expected file contents. An Ed25519 signature on the manifest can authenticate the source of that digest."],
  ["ed25519", "hkdf", "Ed25519 produces a signature intended for verification. HKDF derives key material that the protocol ordinarily keeps secret."],
  ["gcm", "oaep", "AES-GCM uses a shared key to encrypt and authenticate data. RSA-OAEP allows encryption under a public key and limits the size of the input message."],
  ["gcm", "mlkem", "ML-KEM establishes a shared secret. A protocol can derive a symmetric key from it and use AES-GCM to protect application records."],
  ["gcm", "x25519", "X25519 contributes to the establishment of traffic keys. AES-GCM uses a traffic key to encrypt and authenticate records."],
  ["gcm", "sha256", "Anyone with the input can compute its SHA-256 digest. AES-GCM produces ciphertext and a tag whose verification requires the secret key."],
  ["gcm", "hkdf", "HKDF can derive distinct keys for the two directions of a connection. AES-GCM uses those keys to protect individual records."],
  ["oaep", "x25519", "RSA-OAEP encrypts a short plaintext for a recipient. X25519 lets each party compute a shared value using its own private scalar and the other party’s public value."],
  ["oaep", "sha256", "RSA-OAEP can use SHA-256 as a component of its encoding. Only the complete encryption scheme provides a decryption operation for the recipient."],
  ["oaep", "hkdf", "RSA-OAEP can transport a secret chosen by a sender. HKDF derives keys locally from secret material already available to the parties."],
  ["mlkem", "sha256", "ML-KEM produces a shared secret and a ciphertext for the recipient. SHA-256 maps a supplied message to a digest that anyone with the message can compute."],
  ["mlkem", "hkdf", "ML-KEM allows two parties to establish a shared secret over a public channel. HKDF takes existing key material as input and derives keys for particular contexts."],
  ["x25519", "sha256", "X25519 combines a private scalar with a public value. A SHA-256 digest depends only on the supplied message bytes."],
  ["x25519", "hkdf", "The shared value obtained from X25519 can serve as input key material for HKDF. The context supplied to HKDF distinguishes the purposes of the derived keys."],
];

export function pairHref(left, right) {
  return "#compare/" + left + "/" + right;
}

export function comparisonFor(topic) {
  const operation = operations.find(item => item.path === topic.tree + "/" + topic.node.id);
  if (!operation) return null;
  const [left, right] = pairs.find(([a, b]) => operation.id === a || operation.id === b);
  return pairHref(operation.id, operation.id === left ? right : left);
}

export function resolveComparison(hash) {
  const [prefix, a, b, ...rest] = hash.split("/");
  const left = operations.find(item => item.id === a);
  const right = operations.find(item => item.id === b);
  if (prefix !== "#compare" || !left || !right || left === right || rest.length) return null;
  const match = distinctions.find(([x, y]) => (x === a && y === b) || (x === b && y === a));
  return { left, right, distinction: match?.[2] };
}
