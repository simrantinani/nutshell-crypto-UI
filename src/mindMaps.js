import { terminology, modelDocs, mathDocs, primitiveDocs, exchangeDocs, signingDocs, goalDocs, implementationDocs, algorithmDocs, modeSpec, wrapping, gcm, proofDocs, aead, toolDocs, trustDocs, lifecycle, docs, x25519, ed25519, rsaSchemes, dss, stateful, lms, chacha, gcmSiv, rc4Policy, hqcSelection, entropy, randomBits, cms, sha256, hmac, aes, mlkem, mldsa, slhdsa, ascon, hkdf, tls13, hybridTls, mlkemTls, mlkemIke, argon2 } from "./references.js";

// Preserve each map's node ID while sharing its source and review date.
function related(record, id, name, description, status) {
  const { reference, source, reviewed } = record;
  return { id, name, description, status, reference, source, reviewed, nodes: [] };
}

// A catalogue record can also serve as the full definition in the map.
function implementation(key, id, status) {
  const record = implementationDocs[key];
  return { ...record, id, status };
}

const rc4 = related(rc4Policy, "rc4", "RC4", rc4Policy.description, "legacy");
const hqc = related(hqcSelection, "hqc", "HQC (Hamming Quasi-Cyclic)", hqcSelection.description);
const chacha20 = related(chacha, "chacha20", "ChaCha20", "A stream cipher that encrypts data. The ChaCha20-Poly1305 construction also authenticates it.");
const rsaPss = related(rsaSchemes, "rsa_pss", "RSA-PSS", "An RSA signature scheme. The verifier checks a signature with the public key.");
const legacyKyber = "A submission-era name. See FIPS 203 for the standardized ML-KEM parameter sets.";
const mlkemParameters = ["512", "768", "1024"].map(size =>
  related(mlkem, "mlkem" + size, "ML-KEM-" + size, "One of the three parameter sets in FIPS 203. The number identifies a parameter set, not a key length in bits.")
);

const tripleDes = related(algorithmDocs.td, "3des", "3DES", algorithmDocs.td.description, "legacy");

// Shared leaves keep warnings, explanations and sources consistent across maps.
// Alternate labels below preserve each map’s original URL.
const shared = {
  bls381: related(mathDocs.hashCurve, "bls12381", "BLS12-381", "A pairing-friendly curve. When a protocol hashes a message to a point, it must specify the destination group and the suite. RFC 9380 gives separate suites for G1 and G2."),
  bn254: related(mathDocs.bn, "bn254", "BN254", "A Barreto–Naehrig curve. The arkworks documentation identifies corresponding implementations named bn128 and bn256. Check the actual parameters and encoding before exchanging points.", "legacy"),
  rabin: related(exchangeDocs.rabin, "rabin", "Rabin encryption", "A historical public-key construction from 1979. The original paper describes public-key functions. Modern encryption protocols also specify how messages are encoded.", "legacy"),
  elgamal: related(docs.pgp, "elgamal", "ElGamal", "Older OpenPGP keys may use ElGamal. RFC 9580 prohibits encrypting new OpenPGP messages with these keys.", "legacy"),
  csidh: related(exchangeDocs.csidh, "csidh", "CSIDH", "A research proposal for non-interactive key exchange. After publishing their keys, the parties can derive a shared secret without another exchange.", "research"),
  ecb: related(modeSpec.basic, "ecb", "ECB", "Electronic Codebook encrypts each block independently. Equal plaintext blocks under the same key give equal ciphertext blocks.", "legacy"),
  cbc: related(modeSpec.basic, "cbc", "CBC", "Cipher Block Chaining uses an unpredictable initialization vector. CBC provides confidentiality alone.", "legacy"),
  cfb: related(modeSpec.basic, "cfb", "CFB", "Cipher Feedback uses an unpredictable initialization vector and feeds ciphertext back into the next step. It provides no authentication.", "legacy"),
  ofb: related(modeSpec.basic, "ofb", "OFB", "Output Feedback generates a keystream. The initialization vector must be unique for each use of the key. It provides no authentication.", "legacy"),
  ctr: related(modeSpec.basic, "ctr", "CTR", "Counter mode encrypts a sequence of counter blocks to make a keystream. Every counter block must be unique under the key. Authentication is separate."),
  ccm: related(algorithmDocs.ccm, "ccm", "CCM", "Counter with CBC-MAC protects a message and authenticates visible associated data. Use a unique nonce for each encryption under a key."),
  ocb: related(algorithmDocs.ocb, "ocb", "OCB", "Offset Codebook combines encryption and authentication. RFC 7253 specifies the nonce, associated data and tag format."),
  eax: related(algorithmDocs.eax, "eax", "EAX", "A block cipher mode that authenticates a message and its visible header. Use a unique nonce for each encryption under a key."),
  cwc: related(algorithmDocs.cwc, "cwc", "CWC", "An earlier proposal combining counter mode with Carter–Wegman authentication.", "legacy"),
  siv: related(algorithmDocs.siv, "siv", "SIV (Synthetic IV)", "AES-SIV can encrypt deterministically. With the same key and associated data, equal messages then give equal ciphertexts."),
  hs1_siv: related(algorithmDocs.hs, "hs1_siv", "HS1-SIV", "A CAESAR competition submission that uses the HS1 hash in a synthetic IV construction.", "research"),
  ascon128a: related(ascon, "ascon128a", "Ascon-128a", "An earlier submission name. For the standardized format, consult the Ascon-AEAD128 specification in SP 800-232.", "legacy"),
  xoodyak: related(algorithmDocs.finalists, "xoodyak", "Xoodyak", "A finalist in NIST’s lightweight cryptography process. The published NIST standard specifies Ascon.", "research"),
  drygascon: related(algorithmDocs.round2, "drygascon", "DryGASCON", "A second-round candidate in NIST’s lightweight cryptography process. Implementations need their own review.", "research"),
  camellia: related(algorithmDocs.camellia, "camellia", "Camellia", "A block cipher with 128-bit blocks and 128-, 192- or 256-bit keys."),
  seed: related(algorithmDocs.seed, "seed", "SEED", "A block cipher with a 128-bit key and 128-bit blocks."),
  sm4: related(algorithmDocs.sm4, "sm4", "SM4", "A block cipher used with GCM or CCM in the TLS profile described by RFC 8998."),
  aria: related(algorithmDocs.aria, "aria", "ARIA", "A block cipher with a 128-bit block size and three key lengths."),
  twofish: related(algorithmDocs.aescontest, "twofish", "Twofish", "One of five AES finalists. NIST selected Rijndael for the Advanced Encryption Standard."),
  serpent: related(algorithmDocs.aescontest, "serpent", "Serpent", "A block cipher that reached the final round of the AES competition."),
  rc6: related(algorithmDocs.aescontest, "rc6", "RC6", "A historical AES finalist. It is distinct from RC5 and from the selected AES algorithm.", "legacy"),
  des: related(algorithmDocs.des, "des", "DES", "NIST withdrew the Data Encryption Standard in 2005. Keep the name for interpreting older systems.", "legacy"),
  blowfish: related(algorithmDocs.openlegacy, "blowfish", "Blowfish", "An older block cipher available through the OpenSSL legacy provider for compatibility.", "legacy"),
  rc5: related(algorithmDocs.rc5, "rc5", "RC5", "A historical block cipher with variable parameters. RFC 2040 describes its formats and modes.", "legacy"),
  salsa20: related(algorithmDocs.salsa, "salsa20", "Salsa20", "A stream cipher that encrypts a message with a keystream. It does not authenticate the result."),
  rabbit: related(algorithmDocs.rabbit, "rabbit", "Rabbit", "A stream cipher specified with a 128-bit key and an optional initialization vector. Its output is a keystream."),
  ecdsa: related(dss, "ecdsa", "ECDSA", "A digital signature algorithm using elliptic curves. A signature contains two integers, whose encoding depends on the surrounding format."),
  dilithium: related(mldsa, "dilithium", "Dilithium", "The submission from which NIST derived ML-DSA. Check the version and encoding when reading older files.", "legacy"),
  sphincs_plus: related(slhdsa, "sphincs_plus", "SPHINCS+", "The submission family behind SLH-DSA. FIPS 205 specifies the standardized parameter sets.", "legacy"),
  falcon: related(algorithmDocs.pqc, "falcon", "Falcon", "NIST selected Falcon for standardization. Its project page lists FIPS 206 as in development.", "research"),
  rainbow: related(algorithmDocs.pqc3, "rainbow", "Rainbow", "A historical signature submission in the third round of NIST’s post-quantum process.", "legacy"),
  picnic: related(algorithmDocs.pqc3, "picnic", "Picnic", "A signature scheme listed as an alternate candidate in the third round of NIST’s post-quantum process.", "research"),
  frodokem: related(algorithmDocs.pqc3, "frodokem", "FrodoKEM", "A key encapsulation mechanism listed among the third-round alternate candidates.", "research"),
  ntruprime: related(algorithmDocs.pqc3, "ntruprime", "NTRU Prime", "A submission family listed separately from NTRU in NIST’s third round.", "research"),
  newhope: related(algorithmDocs.pqc2, "newhope", "NewHope", "A historical second-round submission. Check the protocol and version when reading work that uses this name.", "research"),
  dh: related(modeSpec.pairwise, "dh", "Diffie-Hellman (DH)", "Two parties combine their own private key with the peer’s public key to establish shared key material. The protocol must also address authentication."),
  ecdh: related(modeSpec.pairwise, "ecdh", "Elliptic Curve Diffie-Hellman (ECDH)", "Key agreement using elliptic curves. Both parties must use compatible parameters and public key encodings."),
  curve25519: related(x25519, "curve25519", "Curve25519", "The Montgomery curve used by the X25519 key agreement function. Ed25519 denotes a signature scheme."),
  curve448: related(x25519, "curve448", "Curve448", "The Montgomery curve used by X448 for key agreement. Ed448 denotes a signature scheme."),
  secp256k1: related(algorithmDocs.sec2, "secp256k1", "secp256k1", "A named curve in SEC 2. Its parameters differ from secp256r1 (NIST P-256). Check the identifier required by the protocol.", "caution"),
  hc128: related(algorithmDocs.engines, "hc128", "HC-128", "A stream cipher with a 128-bit key. Bouncy Castle lists HC-128 and HC-256 as separate engines."),
  hc256: related(algorithmDocs.engines, "hc256", "HC-256", "A stream cipher with a 256-bit key. Check that the selected library exposes the expected HC variant."),
  mceliece: related(algorithmDocs.pqc3, "mceliece", "Classic McEliece", "A code-based key encapsulation candidate in NIST’s third round.", "research"),
};

export const primitives = {
  id: "primitives",
  name: "Primitives",
  description: "Cryptographic primitives: symmetric, asymmetric, hash functions, commitments, and key material generators.",
  nodes: [
    {
      id: "symmetric",
      name: "Symmetric Primitives",
      nodes: [
        {
          id: "block",
          name: "Block Ciphers",
          nodes: [
            aes,
            shared.camellia,
            shared.twofish,
            shared.seed,
            shared.sm4,
            shared.aria,
            shared.serpent,
            implementation("kasumi", "kasumi", "legacy"),
            {
              id: "block_legacy",
              name: "Legacy",
              nodes: [
                tripleDes,
                shared.blowfish,
                shared.rc5,
                shared.rc6,
                shared.des
              ]
            }
          ]
        },
        {
          id: "stream",
          name: "Stream Ciphers",
          nodes: [
            chacha20,
            shared.salsa20,
            shared.hc128,
            shared.hc256,
            shared.rabbit,
            {
              id: "stream_legacy",
              name: "Legacy",
              nodes: [
                rc4
              ]
            }
          ]
        },
        {
          id: "mac",
          name: "Message Authentication Codes",
          nodes: [
            hmac,
            related(algorithmDocs.cmac, "cmac", "CMAC", "A block cipher based message authentication code. Anyone who holds the shared key can compute and verify tags."),
            related(gcm, "gmac", "GMAC", "The authentication-only application of GCM. It leaves the authenticated input visible."),
            related(chacha, "poly1305", "Poly1305", "A one-time authenticator. ChaCha20-Poly1305 derives the one-time key for each message as part of the construction."),
            related(algorithmDocs.sip, "siphash", "SipHash", "A keyed function for short inputs such as hash table keys. Its output format depends on the variant."),
            related(algorithmDocs.cmac, "cbcmac", "CBC-MAC", "A block cipher authentication construction. Its input length rules matter. CMAC is a related standardized construction."),
            related(algorithmDocs.xcbc, "xcbcmac", "XCBC-MAC", "A block cipher based MAC. RFC 3566 specifies the AES-XCBC-MAC-96 variant for IPsec."),
            related(algorithmDocs.umac, "umac", "UMAC", "A message authentication code based on universal hashing. The sender and receiver share a key."),
            implementation("vmac", "vmac")
          ]
        }
      ]
    },
    {
      id: "hash",
      name: "Hash Functions",
      nodes: [
        {
          id: "sha_family",
          name: "SHA Family",
          nodes: [
            related(algorithmDocs.sha1, "sha1", "SHA-1", "NIST is transitioning away from SHA-1. Retain the identifier when reading older signatures and file formats.", "legacy"),
            related(sha256, "sha224", "SHA-224", "A SHA-2 hash function that produces a 224-bit digest."),
            sha256,
            related(sha256, "sha384", "SHA-384", "A SHA-2 hash function that produces a 384-bit digest."),
            related(sha256, "sha512", "SHA-512", "A SHA-2 hash function that produces a 512-bit digest."),
            related(algorithmDocs.sha3, "sha3", "SHA-3", "The Keccak-based family includes SHA3-224, SHA3-256, SHA3-384 and SHA3-512. The standard also defines SHAKE128 and SHAKE256.")
          ]
        },
        {
          id: "blake_family",
          name: "BLAKE Family",
          nodes: [
            related(algorithmDocs.blake2, "blake2", "BLAKE2", "A hash family including BLAKE2b and BLAKE2s. A keyed mode provides message authentication."),
            related(algorithmDocs.blake, "blake3", "BLAKE3", "A hash function with extendable output. It also provides separate modes for keyed hashing and key derivation.")
          ]
        },
        {
          id: "ripemd_family",
          name: "RIPEMD Family",
          nodes: [
            implementation("ripemd", "ripemd160", "legacy")
          ]
        },
        implementation("whirlpool", "whirlpool", "legacy")
      ]
    },
    {
      id: "asymmetric",
      name: "Asymmetric Primitives",
      nodes: [
        {
          id: "asym_encryption",
          name: "Encryption / KEM",
          nodes: [
            {
              id: "classic_asym_enc",
              name: "Classic",
              nodes: [
                related(rsaSchemes, "rsa", "RSA", "A family of public key schemes. PKCS #1 defines distinct encodings for encryption and signatures."),
                shared.rabin,
                { ...shared.elgamal, id: "elgamal_enc" }
              ]
            },
            {
              id: "postquantum_kem",
              name: "Post-Quantum",
              nodes: [
                mlkem,
                related(mlkem, "kyber", "Kyber", legacyKyber, "legacy"),
                shared.frodokem,
                related(algorithmDocs.pqc3, "ntru", "NTRU", "The third-round NTRU submission specifies a key encapsulation mechanism.", "research"),
                hqc,
                shared.ntruprime,
                shared.mceliece
              ]
            }
          ]
        },
        {
          id: "asym_signatures",
          name: "Signatures",
          nodes: [
            {
              id: "classic_sig",
              name: "Classic",
              nodes: [
                { ...rsaPss, id: "rsapss" },
                shared.ecdsa,
                { ...ed25519, id: "eddsa", name: "EdDSA (Ed25519)" }
              ]
            },
            {
              id: "postquantum_sig",
              name: "Post-Quantum",
              nodes: [
                mldsa,
                shared.dilithium,
                shared.falcon,
                slhdsa,
                { ...shared.sphincs_plus, id: "sphincs" },
                shared.rainbow,
                shared.picnic
              ]
            }
          ]
        }, 
        {
  id: "key_exchange",
  name: "Key Exchange",
  nodes: [
    {
      id: "classic_kex",
      name: "Classic",
      nodes: [
        shared.dh,
        shared.ecdh,
      ]
    },
    {
      id: "postquantum_kex",
      name: "Post-Quantum",
      nodes: [
        shared.newhope,
        related(exchangeDocs.frodo, "frodo", "Frodo key exchange (2016)", "The original Frodo paper described an unauthenticated key exchange. The later FrodoKEM specification calls that earlier protocol FrodoCCS.", "research"),
        shared.csidh,
      ]
    }
  ]
},

      ]
    },
    {
      id: "key_der",
      name: "Key Generation and Randomness",
      nodes: [
        {
          id: "drbg",
          name: "Random bit generators",
          nodes: [
            related(modeSpec.drbg, "ctr_drbg", "CTR_DRBG", "A deterministic random bit generator based on a block cipher in counter mode. It needs an appropriate entropy source."),
            related(modeSpec.drbg, "hash_drbg", "Hash_DRBG", "A deterministic mechanism that uses a hash function and updates its internal state as it produces output."),
            related(modeSpec.drbg, "hmac_drbg", "HMAC_DRBG", "A deterministic random bit generator built from HMAC. It also needs seeding and reseeding rules."),
            implementation("random", "chacha20_drbg"),
            implementation("fortuna", "fortuna"),
            implementation("yarrow", "yarrow", "legacy"),
            related(algorithmDocs.dual, "dual_ec_drbg", "Dual_EC_DRBG", "NIST removed this mechanism from SP 800-90A in 2015.", "legacy")
          ]
        },
        {
          id: "kdf",
          name: "KDFs",
          nodes: [
            related(algorithmDocs.pkcs5, "pbkdf2", "PBKDF2", "Derives a key from a password using a salt, an iteration count and a pseudorandom function. Store the parameters with the protected data."),
            related(algorithmDocs.scrypt, "scrypt", "scrypt", "A password-based key derivation function with configurable memory and computational costs."),
            hkdf,
            argon2,
            related(algorithmDocs.blake, "blake3kdf", "BLAKE3 key derivation", "The derive_key mode uses a context string to distinguish different purposes for the derived key material.")
          ]
        }
      ]
    },
{
  id: "other_primitives",
  name: "Advanced Primitives",
  nodes: [
    {
      id: "commitments",
      name: "Commitment Schemes",
      description: "Primitives that bind a value while hiding it.",
      nodes: [
        related(primitiveDocs.pedersen, "pedersen", "Pedersen commitments", "A sender combines a value with fresh randomness. Later, the sender can reveal both to let others check the commitment. Commitments can also be combined to represent a sum."),
        related(primitiveDocs.hash, "hash_commit", "Hash-based commitments", "The sender hashes a clear encoding of the value together with fresh secret randomness. To open it, the sender reveals both inputs so the recipient can recompute the digest."),
        related(primitiveDocs.twisted, "elgamal_commit", "Commitments in Twisted ElGamal", "In this encryption scheme, the ciphertext pairs a Pedersen commitment with a second component called a decryption handle. The commitment is only part of the ciphertext."),
        related(primitiveDocs.integer, "rsa_commit", "RSA-based integer commitments", "These schemes use an RSA modulus to commit to an integer. The recipient checks a later opening instead of decrypting a message."),
        related(proofDocs.poly, "kzg", "Polynomial commitments (KZG)", "A commitment can support verification of claimed polynomial evaluations at chosen points."),
      ]
    },
    {
      id: "zk",
      name: "Zero-knowledge proofs and related tools",
      description: "Proof systems and the tests they use to check claims about private data.",
      nodes: [
        related(primitiveDocs.bullet, "bulletproofs", "Bulletproofs", "A range proof can show that a committed number is between 0 and 255 without revealing the number. Bulletproofs support such proofs without a trusted setup ceremony."),
        related(primitiveDocs.fri, "fri", "FRI proximity test", "FRI tests whether a table of values is close to the evaluations of a low-degree polynomial. A proof system can use this test as one step in verifying a computation."),
        related(primitiveDocs.snark, "zk_snarks", "zk-SNARKs", "A prover sends a short proof that it knows private data satisfying a public statement. The verifier can check the proof without a back-and-forth conversation."),
        related(primitiveDocs.stark, "zk_starks", "zk-STARKs", "A prover can demonstrate that a computation was performed correctly while keeping private inputs secret. Transparent setup means the system needs no trusted ceremony to generate secret setup parameters."),
        related(proofDocs.zk, "zk_sigma", "Sigma protocols", "An interactive pattern with an initial message, a challenge and a response."),
        related(proofDocs.zk, "zk_aoek", "Arguments of knowledge", "A proof system where the definition of knowledge refers to the existence of an extractor.")
      ]
    },
    {
      id: "oblivious_transfer",
      name: "Oblivious Transfer",
      showDescription: true,
      description: "The old label “Flexible OT” did not specify how many messages the receiver can select. The examples below distinguish the number of choices from the number of transfers.",
      nodes: [
        related(primitiveDocs.ot, "ot_1of2", "1-out-of-2 oblivious transfer (OT)", "A sender holds two messages. The receiver learns one and gains no information about the other. The sender does not learn which message the receiver chose."),
        related(primitiveDocs.extension, "ot_extension", "OT extension", "The parties perform a small set of initial transfers called base OTs. They use those results to carry out a much larger batch efficiently."),
        related(primitiveDocs.ot, "ot_1ofn", "1-out-of-N oblivious transfer", "A receiver privately selects one message from a menu of N messages. Increasing N changes the number of choices. OT extension instead changes how many transfers the parties can run efficiently.")
      ]
    },
    {
      id: "secret_sharing",
      name: "Secret Sharing",
      description: "Distribute a secret so it can only be reconstructed by a qualified set.",
      nodes: [
        related(signingDocs.frost, "shamir", "Shamir’s Secret Sharing", "In a two-of-three scheme, any two shares recover the secret. One share alone reveals no information about it. RFC 9591 uses this idea to distribute a signing key."),
        related(signingDocs.ramp, "ramp", "Ramp schemes", "A ramp scheme separates the privacy and recovery thresholds. Intermediate sets of shares may reveal some information without allowing full recovery."),
        related(signingDocs.frost, "vss", "Verifiable Secret Sharing (VSS)", "Participants can check whether their shares agree with a common commitment. In the trusted-dealer example in RFC 9591, each participant checks its own share before using it.")
      ]
    },
    {
      id: "vdfs",
      name: "Verifiable Delay Functions (VDFs)",
      description: "Evaluation requires sequential work. Anyone can efficiently check the claimed output.",
      nodes: [
        related(primitiveDocs.delay, "vdf_rsa", "RSA-based delay functions", "Some verifiable delay functions use an RSA group. A verifier can check the result without repeating the full sequence of operations. The work parameter counts steps, so elapsed time varies with hardware.", "research"),
        related(primitiveDocs.isogeny, "vdf_isogeny", "Isogeny-based delay functions", "A research direction that uses maps between elliptic curves to define sequential work. The goal is to make the final result much faster to verify than to compute.", "research")
      ]
    }
  ]
}

  ]
};


export const asymmetric = {

  id: "asymmetric_full",
  name: "Asymmetric Encryption / KEM",
  nodes: [
    { ...exchangeDocs.hpke, id: "hpke" },
    {
      id: "classical",
      name: "Classical",
      nodes: [
        {
          id: "rsa_based",
          name: "RSA-based",
          nodes: [
            related(rsaSchemes, "oaep", "RSA-OAEP", "A public-key encryption scheme for short messages. RSA-PSS serves a different purpose, signing."),
            related(rsaSchemes, "pkcs1", "RSAES-PKCS#1 v1.5", "Retained for compatibility with existing applications.", "legacy"),
            related(algorithmDocs.rsaKem, "rsa_kem", "RSA-KEM", "An encapsulation mechanism for transporting keying material. RFC 9690 describes its use in CMS."),
            related(rsaSchemes, "plain_rsa", "Textbook RSA", "A mathematical primitive without an encryption encoding. Do not use it to encrypt messages.", "caution"),
          ],
        },
        {
          id: "other_classical",
          name: "Other classical schemes",
          nodes: [
            shared.rabin,
            shared.elgamal,
          ],
        },
        {
          id: "ec_based",
          name: "Elliptic Curve-based",
          nodes: [
            related(exchangeDocs.sec1, "ecies", "ECIES", "The Elliptic Curve Integrated Encryption Scheme combines key agreement, key derivation, encryption and a message authentication code. Both ends must agree on each component."),
            related(exchangeDocs.ecies, "ecies_curve25519", "ECIES with X25519", "The Rust ecies library offers X25519 for ephemeral key agreement. The curve name alone leaves the encryption settings and wire format unspecified.", "caution"),
            related(exchangeDocs.jubjub, "ec_elgamal", "EC-ElGamal", "An elliptic curve form of ElGamal. For example, the jubjub_elgamal library encrypts curve points. A message must have a suitable representation.", "research"),
          ],
        },
      ],
    },
    {
      id: "post_quantum",
      name: "Post-Quantum",
      nodes: [
        {
          id: "lattice_based",
          name: "Lattice-based",
          nodes: [
            {
              id: "kyber_family",
              name: "Kyber and ML-KEM",
              nodes: [
                mlkem,
                ...mlkemParameters,
                ...["512", "768", "1024"].map(size =>
                  related(mlkem, "kyber" + size, "Kyber-" + size, legacyKyber, "legacy")
                ),
              ],
            },
            {
              id: "lwe_based",
              name: "LWE-based",
              nodes: [
                related(exchangeDocs.frodo, "lwepke", "LWE public-key encryption (FrodoPKE)", "FrodoPKE encrypts fixed-length messages and serves as a component of FrodoKEM. The KEM has a different interface and produces a shared secret.", "research"),
                { ...shared.frodokem, id: "frodo" },
                shared.newhope,
              ],
            },
            {
              id: "svp_based",
              name: "NTRU and LWR families",
              nodes: [
                related(exchangeDocs.first, "ntru", "NTRUEncrypt", "A first-round submission in the NIST process. Later rounds list NTRU under a different submission name. Check the version when reading test vectors.", "research"),
                shared.ntruprime,
                related(algorithmDocs.pqc3, "saber", "Saber", "A key encapsulation submission from NIST’s third round.", "research"),
              ],
            },
          ],
        },
        {
          id: "code_based",
          name: "Code-based",
          nodes: [
            hqc,
            shared.mceliece,
            related(algorithmDocs.pqc3, "bike", "BIKE", "A code-based key encapsulation submission in the NIST process.", "research"),
          ],
        },
        {
          id: "isogeny_based",
          name: "Isogeny-based",
          nodes: [
            related(exchangeDocs.sike, "sike", "SIKE", "A historical key encapsulation mechanism based on SIDH. The project warns against using either construction.", "broken"),
          ],
        },
        {
          id: "hfe_based",
          name: "HFE-based (Multivariate)",
          nodes: [
            related(exchangeDocs.hfe, "hfe", "HFE encryption", "Hidden Field Equations (HFE) is a family of multivariate public-key constructions introduced by Jacques Patarin in 1996. HFE names the family, so it leaves the exact scheme unspecified.", "research"),
          ],
        },
      ],
    },
  ],
};

export const KeyExchange = {
  id: "key_exchanges",
  name: "Key Exchanges",
  nodes: [
    { id: "hybrid_tls", name: "Hybrid TLS 1.3", nodes: [hybridTls] },
    {
      id: "pake",
      name: "Password-authenticated key exchange (PAKE)",
      showDescription: true,
      description: "A PAKE lets two parties use a password to authenticate a session and agree on a key. The inputs depend on whether both parties know the password or one holds a registration record.",
      nodes: [exchangeDocs.spake2, exchangeDocs.spake2_plus, exchangeDocs.opaque],
    },
    {
      id: "ffdhe",
      name: "Finite Field DH",
      nodes: [
        shared.dh,
        related(exchangeDocs.bd, "bd", "Burmester–Desmedt (BD)", "A conference key protocol. Several participants cooperate to establish one group key instead of a separate key for each pair.", "research"),
        related(exchangeDocs.dh, "x942", "X9.42-DH", "RFC 2631 describes a finite-field Diffie-Hellman method based on a draft of ANSI X9.42. It specifies how to derive keying material from the shared secret."),
      ],
    },
    {
      id: "ecdhe",
      name: "Elliptic Curve DH",
      nodes: [
        shared.ecdh,
        related(modeSpec.pairwise, "ecdh_p256", "ECDH with P-256", "Elliptic curve key agreement using the NIST P-256 group."),
        related(algorithmDocs.nistcurves, "ecdh_koblitz", "ECDH with binary Koblitz curves", "Examples include K-233 and K-283. NIST has deprecated binary curves. The similarly named secp256k1 uses a prime field.", "legacy"),
        x25519,
        related(exchangeDocs.cms, "x9_63", "ECDH and the X9.63 KDF", "In the CMS profile in RFC 8418, ECDH produces a shared secret. The X9.63 key derivation function turns it into a key for wrapping another key."),
        related(exchangeDocs.curves, "curve1174", "Curve1174", "An Edwards curve listed in an expired proposal for additional TLS groups. The proposal records a historical name and does not establish TLS support.", "research"),
        related(algorithmDocs.brainpool, "brainpool", "ECDH with Brainpool curves", "Brainpool names a family of curves. A protocol must specify the particular curve and how public keys are represented."),
        related(exchangeDocs.curves, "curve3617", "Curve41417 (Curve3617)", "An expired TLS proposal lists both names for the same curve. Treat them as aliases when comparing older documents.", "research"),
        related(x25519, "x448", "X448", "A second Diffie–Hellman function defined by RFC 7748."),
        related(exchangeDocs.mqv, "hmqv", "HMQV", "Hashed MQV is a variant of the Menezes–Qu–Vanstone authenticated key agreement protocol. Check which variant a specification names.", "research"),
        related(exchangeDocs.mqv, "fhmqv", "FHMQV", "Fully Hashed MQV is a related authenticated key agreement proposal. The fastd documentation distinguishes it from FHMQV-C, the variant used by fastd.", "research"),
      ],
    },
    {
      id: "isogeny",
      name: "Isogeny-based",
      showDescription: true,
      description: "This branch collects historical and research proposals. Older bookmarks for SIDW and TACKE lead here because the guide could not verify those names as distinct key exchange protocols.",
      nodes: [
        related(exchangeDocs.sike, "sidh", "SIDH", "A historical key agreement protocol used in the design of SIKE. The project advises against using either one.", "broken"),
        shared.csidh,
        { ...exchangeDocs.bsidh, status: "caution" },
        { ...exchangeDocs.csurf, status: "research" },
      ],
    },
    {
      id: "lattice",
      name: "Lattice-based",
      nodes: [
        shared.newhope,
      ],
    },
    {
      id: "algebraic",
      name: "Algebraic",
      nodes: [
        { ...exchangeDocs.eraser, status: "caution" },
      ],
    },
    {
      id: "other",
      name: "Other proposals",
      nodes: [
        related(exchangeDocs.first, "titanium", "Titanium", "A historical public-key encryption and key encapsulation submission from NIST’s first round. The archive lists the family as Titanium.", "research"),
        related(algorithmDocs.pqc2, "threebears", "ThreeBears", "A family of key encapsulation mechanisms in the second round of the NIST process. The archive preserves the submission for historical reference.", "research"),
      ],
    },
  ],
};


export const signatures = {
  id: "signatures",
  name: "Signatures",
  nodes: [
    {
      id: "rsa_based",
      name: "RSA-based",
      nodes: [
        rsaPss,
        related(rsaSchemes, "rsa_pkcs1", "RSASSA-PKCS1-v1_5", "A signature scheme for compatibility with existing protocols. The similarly named RSAES scheme is for encryption.", "legacy"),
        related(signingDocs.fdh, "rsa_fdh", "RSA-FDH", "Full Domain Hash maps the message into the domain of the RSA operation. This textbook signature construction uses a different encoding from RSA-PSS.", "research"),
        related(algorithmDocs.blind, "blind_rsa", "Blind RSA signatures", "A client blinds an input before requesting a signature. The client can later obtain a signature verifiable under the signer’s public key."),
      ],
    },
    {
      id: "ecc_dsa",
      name: "DSA and ECC-based",
      nodes: [
        related(dss, "dsa", "DSA", "Under FIPS 186-5, DSA is retained only to verify existing signatures.", "legacy"),
        shared.ecdsa,
        ed25519,
        related(ed25519, "ed448", "Ed448", "An EdDSA signature scheme specified alongside Ed25519."),
      ],
    },
    {
      id: "lattice_based",
      name: "Lattice-based",
      nodes: [
        mldsa,
        related(algorithmDocs.pqc2, "qtesla", "qTESLA", "A historical second-round digital signature submission.", "research"),
        shared.dilithium,
        shared.falcon,
      ],
    },
    {
      id: "hash_based",
      name: "Hash-based",
      nodes: [
        slhdsa,
        shared.sphincs_plus,
        related(algorithmDocs.pqc3, "sphincs_haraka", "SPHINCS+ (Haraka)", "A submission-era variant. Check the standardized SLH-DSA parameter names in FIPS 205 for interoperability.", "legacy"),
        related(stateful, "xmss", "XMSS", "A stateful hash-based signature scheme. Its multi-tree variant is XMSSMT."),
        related(stateful, "xmssmt", "XMSSMT", "The multi-tree form of XMSS."),
        lms,
        related(lms, "hss_hierarchical", "HSS (Hierarchical Signature System)", "HSS organizes LMS trees into a hierarchy. XMSSMT belongs to the separate XMSS family."),
        related(lms, "lm_ots", "LM-OTS", "The one-time signature scheme used in LMS."),
        related(lms, "merkle_orig", "Merkle Signature Scheme (original)", "A tree connects many one-time verification keys to one public root. A signature includes the path needed to check the selected key against that root. LMS builds on this idea.", "legacy"),
      ],
    },
    {
      id: "multivariate_based",
      name: "Multivariate signatures",
      nodes: [
        shared.rainbow,
        related(algorithmDocs.pqc3, "gemss", "GeMSS", "A multivariate signature submission listed among NIST’s third-round alternate candidates.", "research"),
        related(algorithmDocs.pqc2, "mqdss", "MQDSS", "A historical signature submission in the second round of the NIST process.", "research"),
        related(signingDocs.quartz, "hfev", "HFEv− family", "A family of multivariate functions used in signature research. Quartz is one historical scheme built from this family.", "research"),
        related(signingDocs.quartz, "quartz", "Quartz", "A historical multivariate signature proposal based on HFEv−. Quartz names a specific scheme within that broader line of research.", "legacy"),
      ],
    },
    {
      id: "threshold_signatures",
      name: "Threshold signatures",
      nodes: [signingDocs.frost],
    },
    {
      id: "other_sig",
      name: "MPC-in-the-head signatures",
      nodes: [shared.picnic],
    },
  ],
};
export const modes = {
  id: "modes_of_operation",
  name: "Modes of Operation",
  description: "Canonical modes for applying block ciphers: confidentiality-only, authenticated encryption, tweakable, and experimental.",
  nodes: [
    /*──────────────────────────── 1. CONFIDENTIALITY-ONLY MODES ─────────────────────────*/
    {
      id: "confidentiality_only",
      name: "Basic Confidentiality",
      description: "Classical block cipher modes without built-in authentication.",
      nodes: [
        shared.ecb,
        shared.cbc,
        implementation("pcbc", "pcbc", "legacy"),
        shared.cfb,
        shared.ofb,
        shared.ctr
      ]
    },

    /*──────────────────────────── 2. AUTHENTICATED ENCRYPTION MODES ─────────────────────*/
    {
      id: "authenticated_encryption",
      name: "Authenticated Encryption (AEAD)",
      description: "Encryption modes that combine confidentiality and integrity.",
      nodes: [
        { ...gcm, id: "gcm", name: "GCM" },
        shared.ccm,
        shared.eax,
        shared.cwc,
        shared.ocb,
        implementation("aez", "aez", "research")
      ]
    },

    /*──────────────────────────── 3. DETERMINISTIC AEAD MODES ───────────────────────────*/
    {
      id: "deterministic_aead",
      name: "SIV-based schemes",
      description: "Nonce misuse-resistant AEAD (SIV-style construction).",
      nodes: [
        shared.siv,
        { ...gcmSiv, name: "GCM-SIV" },
        shared.hs1_siv
      ]
    },

    /*──────────────────────────── 4. TWEAKABLE MODES ─────────────────────────────────────*/
    {
      id: "tweakable_encryption",
      name: "Tweakable modes",
      description: "Modes designed to support tweaks – used in disk and format-preserving encryption.",
      nodes: [
        related(modeSpec.xts, "xts", "XTS-AES", "A storage mode that protects the confidentiality of data units such as disk sectors. It provides no authentication."),
        implementation("lrw", "lrw", "legacy"),
        implementation("xex", "xex", "research")
      ]
    },

    /*──────────────────────────── 5. SPONGE / PERMUTATION AEAD ─────────────────────────*/
    {
      id: "sponge_based_aead",
      name: "Sponge-Based AEAD",
      description: "Lightweight AEAD schemes built on sponge or permutation constructions.",
      nodes: [
        ascon,
        { ...shared.ascon128a, id: "ascon_128a" },
        shared.xoodyak,
        shared.drygascon
      ]
    },

    /*──────────────────────────── 6. EXPERIMENTAL MODES ─────────────────────*/
    {
      id: "experimental_misc",
      name: "Experimental",
      description: "Additional constructions documented for research.",
      nodes: [
        implementation("hbsh", "hbsh", "research")
      ]
    }
  ]
};

export const PaddingSchemes = {
  id: "padding_schemes",
  name: "Padding Schemes",
  description:
    "Padding and encoding formats used in block ciphers, public-key cryptography, signatures, and MACs.",
  nodes: [
    /*──────────────── 2.1  SYMMETRIC BLOCK-CIPHER PADDING ───────────────*/
    {
      id: "block_cipher_padding",
      name: "Block-Cipher Padding",
      description: "Schemes that extend plaintext to an integral block size.",
      nodes: [
        related(cms, "pkcs7", "PKCS#7", "Append N bytes, each with the value N. An aligned input receives a full block of padding."),
        related(algorithmDocs.pkcs5, "pkcs5", "PKCS#5", "In older DES-CBC-Pad formats, padding fills an eight-byte block. PKCS #5 also covers password-based key derivation and other encryption schemes."),
        related(algorithmDocs.padding, "ansi_x923", "ANSI X9.23", "The last byte gives the padding length. Check the format for rules about the preceding padding bytes."),
        related(algorithmDocs.padding, "iso10126", "ISO 10126 padding", "Older implementations use random padding bytes followed by a length byte.", "legacy"),
        related(algorithmDocs.padding, "iso_7816_4", "ISO 7816-4 bit padding", "Append 0x80 followed by enough zero bytes to reach the next block boundary."),
        related(algorithmDocs.padding, "zero_padding", "Zero Padding", "Trailing zero bytes are ambiguous unless the original length is known."),
        related(algorithmDocs.padding, "tbc_padding", "TBC", "Pads with 0x00 or 0xFF depending on last plaintext bit.")
      ]
    },

    /*──────────────── 2.2  PUBLIC-KEY ENCRYPTION PADDING (RSA/ECIES) ─────*/
    {
      id: "public_key_padding",
      name: "Public-Key Encryption Padding",
      description: "Message encodings used in RSA encryption schemes.",
      nodes: [
        related(rsaSchemes, "pkcs1_v15_enc", "PKCS #1 v1.5 encryption", "RSAES-PKCS1-v1_5 is an older encryption encoding retained for compatibility. RSA signatures have separate encoding rules.", "legacy"),
        {
          id: "oaep_family",
          name: "OAEP Family",
          description: "Optimal Asymmetric Encryption Padding variants.",
          spec: "RFC 8017 §7.1",
          nodes: [
            related(rsaSchemes, "oaep_sha1", "OAEP (SHA-1)", "Older OAEP profiles may use SHA-1. Confirm the hash and mask generation parameters before exchanging data.", "legacy"),
            related(rsaSchemes, "oaep_sha256", "OAEP (SHA-256)", "An OAEP profile using SHA-256. The sender and receiver must also agree on the mask generation function and label.")
          ]
        }
      ]
    },

    /*──────────────── 2.3  DIGITAL-SIGNATURE PADDING ────────────────────*/
    {
      id: "signature_padding",
      name: "Signature Padding / Encodings",
      description: "RSA message encodings and formats for representing ECDSA signatures.",
      nodes: [
        {
          id: "emsa_family",
          name: "EMSA Family",
          description: "Encoding methods for RSA signatures.",
          nodes: [
            related(rsaSchemes, "emsa_pkcs1_v15", "EMSA-PKCS1-v1_5", "Digest-info ASN.1 wrapped in deterministic padding."),
            related(rsaSchemes, "emsa_pss", "EMSA-PSS", "Probabilistic Signature Scheme with salt & MGF1.")
          ]
        },
        {
          id: "ecdsa_encodings",
          name: "ECDSA Encodings",
          description: "Output formats for elliptic curve digital signatures.",
          nodes: [
            related(algorithmDocs.ecdsa, "ecdsa_der", "ECDSA (DER)", "A DER-encoded ASN.1 sequence containing two INTEGER values, r and s."),
            related(algorithmDocs.jwa, "ecdsa_raw", "ECDSA (fixed-width r and s)", "JOSE encodes the two signature integers at a fixed width and concatenates them in the order r then s.")
          ]
        }
      ]
    },

    /*──────────────── 2.4  MAC & HASH-FUNCTION PADDING ───────────────────*/
    {
      id: "mac_hash_padding",
      name: "MAC / Hash Padding",
      description: "Padding rules built into MAC modes and hash constructions.",
      nodes: [
        related(algorithmDocs.macPadding, "iso9797_method1", "ISO 9797-1 Method 1", "Append zero bits to reach a block boundary. An empty input gets one zero block."),
        related(algorithmDocs.macPadding, "iso9797_method2", "ISO 9797-1 Method 2", "Append one bit set to 1, then enough zero bits to reach a block boundary."),
        related(algorithmDocs.macPadding, "iso9797_method3", "ISO 9797-1 Method 3", "Include the original bit length in a separate leading block and use zero padding for the message."),
        related(sha256, "merkle_damgard", "Merkle–Damgård Padding", "SHA-256 and SHA-512 append a 1 bit, zeros and the original bit length. The length field occupies 64 and 128 bits respectively."),
        related(algorithmDocs.sha3, "pad101", "pad10*1 (Keccak)", "Keccak multi-rate padding appends a 1 bit, zero or more 0 bits and a final 1 bit. Domain separation uses separate suffixes.")
      ]
    }
  ]
};


export const BlockCiphers = {
  id: "block_ciphers",
  name: "Block ciphers and modes",
  nodes: [
    {
      id: "aes",
      name: "AES-based",
      nodes: [
        { ...gcm, id: "aes_gcm", name: "AES-GCM" },
        { ...gcmSiv, id: "aes_gcm_siv" },
        { ...shared.ccm, id: "aes_ccm", name: "AES-CCM" },
        { ...shared.ctr, id: "aes_ctr", name: "AES-CTR" },
        { ...shared.cbc, id: "aes_cbc", name: "AES-CBC" },
        { ...shared.ecb, id: "aes_ecb", name: "AES-ECB" },
        related(modeSpec.xts, "aes_xts", "XTS-AES", "Storage encryption for data units such as disk sectors. XTS-AES protects confidentiality alone."),
        { ...shared.ocb, id: "aes_ocb", name: "AES-OCB" },
        { ...shared.cfb, id: "aes_cfb", name: "AES-CFB" },
        { ...shared.ofb, id: "aes_ofb", name: "AES-OFB" },
        { ...shared.siv, id: "aes_siv", name: "AES-SIV" },
        { ...shared.eax, id: "aes_eax", name: "AES-EAX" },
      ],
    },
    {
      id: "camellia",
      name: "Camellia-based",
      nodes: [
        related(algorithmDocs.camelliaModes, "camellia_ctr", "Camellia-CTR", "Counter mode with Camellia. RFC 5529 describes its use in IPsec."),
        related(algorithmDocs.camellia, "camellia_cbc", "Camellia-CBC", "Camellia in cipher block chaining mode. The enclosing protocol specifies authentication and padding.", "legacy"),
      ],
    },
    {
      id: "aria",
      name: "ARIA-based",
      nodes: [
        related(algorithmDocs.ccm, "aria_ccm", "ARIA-CCM", "An example pairing of a 128-bit block cipher with CCM. Check the protocol specification before selecting a combination.", "research"),
        related(algorithmDocs.ariaTls, "aria_gcm", "ARIA-GCM", "ARIA used with Galois/Counter Mode for authenticated encryption in the TLS suites described by RFC 6209."),
        related(algorithmDocs.eax, "aria_eax", "ARIA-EAX", "An illustrative pairing of ARIA with the EAX mode. Protocol support depends on the specific profile.", "research"),
      ],
    },
    {
      id: "lightweight",
      name: "Lightweight block ciphers",
      nodes: [
        implementation("present", "present_ctr"),
        implementation("gift", "gift_cbc", "research"),
        implementation("prince", "prince_eax", "research"),
        implementation("simeck", "simeck_ofb", "research"),
        implementation("skinny", "skinny_siv", "research"),
        implementation("lblock", "lblock_ctr", "research"),
      ],
    },
    {
      id: "modern_others",
      name: "Other block ciphers",
      nodes: [
        shared.sm4,
        shared.seed,
        related(algorithmDocs.clefia, "clefia", "CLEFIA", "A 128-bit block cipher supporting 128-, 192- and 256-bit keys."),
        related(algorithmDocs.engines, "lea", "LEA", "A block cipher available through the LEAEngine interface in Bouncy Castle. The caller also needs to select the protocol’s mode and encoding."),
        related(algorithmDocs.kuz, "kuznyechik", "Kuznyechik", "A block cipher with 128-bit blocks and a 256-bit key, described in RFC 7801."),
        shared.twofish,
        shared.serpent,
        related(algorithmDocs.engines, "threefish", "Threefish", "A tweakable block cipher family with 256-, 512- and 1024-bit blocks. Select the variant required by the data format."),
        related(algorithmDocs.cast, "cast256", "CAST-256", "A 128-bit block cipher in the CAST family. Its block format differs from CAST-128."),
        related(algorithmDocs.aescontest, "mars", "MARS", "One of the five finalists considered during AES selection."),
        related(algorithmDocs.engines, "noekeon", "Noekeon", "A block cipher with a direct-key implementation in Bouncy Castle. Check the key handling convention when matching an existing format.", "research"),
        implementation("anubis", "anubis", "research"),
        implementation("khazad", "khazad", "legacy"),
      ],
    },
    {
      id: "legacy",
      name: "Legacy",
      nodes: [
        shared.des,
        tripleDes,
        shared.blowfish,
        related(algorithmDocs.openlegacy, "idea", "IDEA", "A compatibility cipher available through the OpenSSL legacy provider.", "legacy"),
        related(algorithmDocs.openlegacy, "cast128", "CAST-128", "Also called CAST5. OpenSSL includes this cipher in its legacy provider.", "legacy"),
        shared.rc5,
        shared.rc6,
        related(algorithmDocs.engines, "tea", "TEA", "The Tiny Encryption Algorithm. Bouncy Castle exposes TEA and XTEA as separate cipher engines for distinct formats.", "legacy"),
        related(algorithmDocs.engines, "xtea", "XTEA", "An extended design related to TEA. A format that specifies XTEA requires the matching engine.", "legacy"),
        related(algorithmDocs.misty, "misty1", "MISTY1", "An older cipher with a 64-bit block and a 128-bit key.", "legacy"),
        implementation("kasumi", "kasumi", "legacy"),
      ],
    },
  ],
};

export const StreamCiphers = {
  id: "stream_ciphers",
  name: "Stream Ciphers",
  nodes: [
    /* 1. ChaCha/Salsa family */
    {
      id: "chacha_family",
      name: "ChaCha and Salsa families",
      nodes: [
        chacha20,
        related(algorithmDocs.xcha, "xchacha20", "XChaCha20", "A stream cipher with an extended nonce. The XChaCha20-Poly1305 construction adds authentication."),
        related(algorithmDocs.chacha12, "chacha12", "ChaCha12", "A member of the ChaCha family with twelve rounds. RFC 8439 specifies ChaCha20."),
        shared.salsa20,
      ],
    },

    /* 2. HC family */
    {
      id: "hc_family",
      name: "HC Family",
      nodes: [
        shared.hc128,
        shared.hc256,
      ],
    },

    /* 3. Other stream cipher families */
    {
      id: "estream_finalists",
      name: "Other stream ciphers",
      nodes: [
        shared.rabbit,
        implementation("grain", "grain128a"),
        implementation("trivium", "trivium"),
        implementation("mickey", "mickey_v2"),
        implementation("sober", "sober128"),
      ],
    },

    /* 4. Telecom ciphers and proposals */
    {
      id: "telecom",
      name: "Telecom ciphers and proposals",
      nodes: [
        implementation("snow3g", "snow_3g"),
        implementation("snowv", "snow_v", "research"),
        implementation("zuc", "zuc"),
      ],
    },

    /* 5. Block-based stream modes (kept for completeness) */
    {
      id: "block_based_modes",
      name: "Stream modes of block ciphers",
      nodes: [
        { ...shared.ctr, id: "ctr_mode", name: "CTR Mode" },
        { ...shared.ofb, id: "ofb_mode", name: "OFB Mode" },
        { ...shared.cfb, id: "cfb_mode", name: "CFB Mode" },
      ],
    },

    /* 6. Legacy / historical */
    {
      id: "legacy_stream",
      name: "Legacy",
      nodes: [
        rc4,
        related(implementationDocs.gsm, "a5_1", "A5/1 (GSM)", "An older GSM radio cipher. A mobile network and handset negotiate the ciphering option for the radio link.", "legacy"),
        related(implementationDocs.gsm, "a5_2", "A5/2 (GSM)", "The GSM specification prohibits implementation of A5/2 in mobile stations. This entry is for interpreting historical material.", "broken"),
        implementation("bluetooth", "e0", "legacy"),
        implementation("fish", "fish", "legacy"),
        implementation("helix", "helix", "legacy"),
      ],
    },
  ],
};


export const AEAD = {
  id: "aead_algorithms",
  name: "AEAD",
  nodes: [
    {
      id: "block_based_aead",
      name: "Block Cipher-Based",
      nodes: [
        { ...gcm, id: "gcm", name: "AES-GCM" },
        { ...shared.ccm, name: "AES-CCM" },
        shared.ocb,
        shared.eax,
        shared.cwc,
      ],
    },
    {
      id: "stream_based_aead",
      name: "Stream Cipher-Based",
      nodes: [
        chacha,
        related(algorithmDocs.xchacha, "xchacha20_poly1305", "XChaCha20-Poly1305", "An authenticated encryption construction with a 192-bit nonce. Its wire format differs from the 96-bit nonce construction in RFC 8439."),
      ],
    },
    {
      id: "sponge_based_aead",
      name: "Sponge / Permutation-based",
      nodes: [
        ascon,
        shared.ascon128a,
        shared.xoodyak,
        shared.drygascon,
        related(algorithmDocs.finalists, "elephant", "Elephant", "An authenticated encryption family that reached the final round of NIST’s lightweight competition.", "research"),
      ],
    },
    {
      id: "deterministic_aead",
      name: "SIV-based schemes",
      nodes: [
        shared.siv,
        shared.hs1_siv,
        gcmSiv,
      ],
    },
  ],
};

export const Protocols = {
  id: "crypto_protocols",
  name: "Protocols",
  nodes: [
    /* 1. Secure Channel / Session Protocols */
    {
      id: "secure_channel",
      name: "Secure Channel",
      nodes: [
        {
          id: "tls",
          name: "TLS",
          nodes: [
            tls13,
            related(docs.tlsUse, "tls12", "TLS 1.2", "An older version still used for interoperability. See RFC 9846 for updated requirements and RFC 9325 for deployment guidance."),
            {
              id: "tls_legacy",
              name: "Deprecated (SSL 3.0, TLS 1.0/1.1)",
              nodes: [
                { ...docs.ssl, id: "ssl30", status: "legacy" },
                { ...docs.oldTls, id: "tls10", status: "legacy" },
              ],
            },
          ],
        },
        docs.dtls,
        docs.quic,
        docs.ssh,
        docs.sshAuth,
        docs.noise,
        docs.srtp,
      ],
    },

    /* 2. VPN / Secure Tunnelling */
    {
      id: "vpn",
      name: "VPN / Tunnelling",
      nodes: [
        {
          id: "ipsec",
          name: "IPsec",
          nodes: [
            docs.ike,
            { ...docs.oldIke, status: "legacy" },
          ],
        },
        docs.openvpn,
        docs.wireguard,
        docs.l2tp_ipsec,
        docs.sslvpn,
        { ...docs.pptp, status: "legacy" },
        docs.softether,
      ],
    },

    /* 3. Email & Messaging Security */
    {
      id: "email_messaging",
      name: "Email & Messaging",
      nodes: [
        docs.pgp,
        docs.smime,
        docs.mls,
        docs.signal,
        docs.otr,
        docs.matrix,
        docs.briar,
        docs.autocrypt,
      ],
    },

    /* 4. Authentication & Identity */
    {
      id: "auth_identity",
      name: "Authentication, identity and authorization",
      nodes: [
        docs.oauth,
        docs.oauthGuidance,
        docs.oidc,
        docs.kerberos,
        docs.saml,
        related(docs.webauthn, "fido2", "FIDO2 and WebAuthn", "WebAuthn is the browser-facing API for public-key credentials in FIDO2."),
        related(docs.certificate, "x509", "X.509 PKI", docs.certificate.description),
        docs.identity,
        docs.dane,
      ],
    },

    /* 5. Blockchain / Distributed-ledger Protocols */
    {
      id: "blockchain",
      name: "Blockchains and peer-to-peer networks",
      nodes: [
        docs.bitcoin,
        docs.ethereum,
        docs.lightning,
        docs.tendermint,
        docs.libp2p,
      ],
    },

    /* 6. Post-Quantum / Hybrid */
    {
      id: "post_quantum",
      name: "Post-Quantum / Hybrid",
      nodes: [
        hybridTls,
        mlkemTls,
        { ...docs.pq_noise, status: "research" },
        mlkemIke,
      ],
    },

    /* 7. Legacy / Obsolete (not covered elsewhere) */
    {
      id: "legacy_misc",
      name: "Historical protocols",
      nodes: [
        { ...docs.ssh1, status: "legacy" },
        { ...docs.wpa1, status: "legacy" },
        { ...docs.eap_md5, status: "legacy" },
        { ...docs.mschapv2, status: "legacy" },
      ],
    },
  ],
};
export const Libraries = {
  id: "crypto_libraries", name: "Implementation Libraries",
  nodes: [
    {
      id: "platform_crypto", name: "Platform APIs",
      nodes: [
        toolDocs.cryptoKit,
        toolDocs.swift,
        toolDocs.cng,
        { ...trustDocs.device, id: "android_keystore", name: "Android Keystore", description: "Keep keys in the platform keystore and request operations by alias. Hardware backing depends on the device and key." },
        toolDocs.webcrypto,
      ],
    },
    {
      id: "low_level", name: "Native libraries and TLS",
      nodes: [
        {
          id: "tls_implementations", name: "TLS implementations",
          nodes: [
            toolDocs.openssl,
            toolDocs.libressl,
            toolDocs.wolfssl,
            toolDocs.mbedtls,
            toolDocs.nss,
            toolDocs.rustls,
            toolDocs.s2n,
            toolDocs.boringssl,
          ],
        },
        {
          id: "primitive_libraries", name: "Primitive libraries",
          nodes: [
            toolDocs.psa,
            toolDocs.botan,
            toolDocs.crypto_pp,
            toolDocs.libgcrypt,
            toolDocs.nettle,
            toolDocs.rustcrypto,
            toolDocs.ring,
            toolDocs.awslc,
            toolDocs.liboqs,
          ],
        },
      ],
    },
    {
      id: "high_level", name: "Application libraries and language APIs",
      nodes: [
        toolDocs.libsodium,
        toolDocs.tink,
        toolDocs.bc,
        toolDocs.pyca,
        toolDocs.pynacl,
        toolDocs.fernet,
        toolDocs.go,
        toolDocs.node,
        toolDocs.java,
      ],
    },
    {
      id: "tink_workflow", name: "Encrypting a record with Tink",
      nodes: [
        toolDocs.tinkjava,
        toolDocs.tinkaead,
        toolDocs.tinkhandle,
        toolDocs.tinkrotate,
      ],
    },
    {
      id: "format_helpers", name: "Formats and certificates",
      nodes: [
        toolDocs.jose,
        toolDocs.asn,
        toolDocs.asn1crypto,
        toolDocs.asn1js,
        toolDocs.pem,
        toolDocs.saml,
        toolDocs.acme,
      ],
    },
    {
      id: "language_specific", name: "Find by language",
      nodes: [
        {
          id: "python", name: "Python",
          nodes: [
            { ...toolDocs.pyca, id: "pyca_cryptography_ref" },
            { ...toolDocs.pynacl, id: "pynacl_ref" },
            { ...toolDocs.fernet, id: "fernet_ref" },
            toolDocs.pytls,
            toolDocs.pyopenssl,
          ],
        },
        {
          id: "javascript", name: "JavaScript and TypeScript",
          nodes: [
            { ...toolDocs.webcrypto, id: "browser_crypto_ref" },
            { ...toolDocs.node, id: "node_crypto_ref" },
            { ...toolDocs.jose, id: "jose_ref" },
            toolDocs.libsodiumjs,
            toolDocs.tweetnacl,
          ],
        },
        {
          id: "go", name: "Go",
          nodes: [
            { ...toolDocs.go, id: "go_crypto_ref" },
            toolDocs.gotls,
          ],
        },
        {
          id: "rust", name: "Rust",
          nodes: [
            { ...toolDocs.ring, id: "ring_ref" },
            { ...toolDocs.rustcrypto, id: "rustcrypto_ref" },
            { ...toolDocs.rustls, id: "rustls_ref" },
            { ...toolDocs.awslc, id: "aws_lc_ref" },
          ],
        },
        {
          id: "java", name: "Java",
          nodes: [
            { ...toolDocs.bc, id: "bouncycastle_ref" },
            { ...toolDocs.java, id: "java_jca_ref" },
          ],
        },
        {
          id: "csharp", name: "C# and .NET",
          nodes: [
            toolDocs.dotnet,
            { ...toolDocs.bc, id: "bouncycastle_dotnet" },
          ],
        },
      ],
    },
    {
      id: "retired_libraries", name: "Legacy libraries and migration",
      nodes: [
        toolDocs.tinycrypt,
        toolDocs.cryptojs,
        toolDocs.sodiumoxide,
      ],
    },
  ],
};

export const VerificationTools = {
  id: "crypto_verification", name: "Formal Verification and Analysis",
  nodes: [
    {
      id: "theorem_provers", name: "Proof assistants and environments",
      nodes: [
        toolDocs.rocq,
        toolDocs.isabelle,
        toolDocs.pvs,
        toolDocs.lean,
        toolDocs.why3,
      ],
    },
    {
      id: "crypto_specific_frameworks", name: "Proofs and program verification",
      nodes: [
        toolDocs.easycrypt,
        toolDocs.cryptoverif,
        toolDocs.fstar,
        toolDocs.fiat,
      ],
    },
    {
      id: "symbolic_protocol_verifiers", name: "Symbolic protocol models",
      nodes: [
        toolDocs.proverif,
        toolDocs.tamarin,
        toolDocs.scyther,
        toolDocs.avispa,
        toolDocs.maude,
      ],
    },
    {
      id: "verified_implementations", name: "Verified code and extraction",
      nodes: [
        toolDocs.karamel,
        toolDocs.hacl,
        { ...toolDocs.hacl, id: "evercrypt", name: "EverCrypt", description: "A cryptographic provider from the HACL* project that selects implementations for the target platform." },
        toolDocs.vale,
      ],
    },
    {
      id: "implementation_checks", name: "Implementation analysis",
      nodes: [
        toolDocs.ctverif,
        toolDocs.mask,
        toolDocs.klee,
      ],
    },
  ],
};

export const TestingTools = {
  id: "crypto_testing", name: "Testing and Misuse Detection",
  nodes: [
    {
      id: "conformance", name: "Test vectors and conformance",
      nodes: [
        toolDocs.wycheproof,
        toolDocs.testvectors,
        toolDocs.nist,
      ],
    },
    {
      id: "misuse_detection", name: "Static checks",
      nodes: [
        toolDocs.lint,
        toolDocs.guard,
        toolDocs.semgrep,
      ],
    },
    {
      id: "dynamic_analysis", name: "Runtime checks",
      nodes: [
        toolDocs.crylogger,
        toolDocs.tlsfuzzer,
      ],
    },
    {
      id: "fuzzing_tools", name: "Software testing infrastructure",
      nodes: [
        toolDocs.libfuzzer,
        toolDocs.afl,
        toolDocs.aflplus,
        toolDocs.fuzz,
        toolDocs.oss,
        toolDocs.cifuzz,
      ],
    },
    {
      id: "randomness_tests", name: "Statistical tests",
      nodes: [
        toolDocs.stsrev,
        toolDocs.diehard,
        toolDocs.pract,
        toolDocs.ent,
      ],
    },
    {
      id: "side_channel_tools", name: "Implementation timing checks",
      nodes: [
        toolDocs.ctgrind,
        toolDocs.ctfuzz,
      ],
    },
  ],
};

export const EncodingFormats = {
  id: "encoding_formats",
  name: "Encoding formats",
  nodes: [
    {
      id: "binary_encoding",
      name: "Data types and binary encoding",
      nodes: [
        docs.asn,
        related(docs.encoding, "der", "DER (Distinguished Encoding Rules)", "A canonical binary encoding for ASN.1 values, used for X.509 certificates."),
        related(docs.encoding, "ber", "BER (Basic Encoding Rules)", "Basic rules that may permit several encodings for the same value."),
        related(docs.encoding, "cer", "CER (Canonical Encoding Rules)", "A canonical subset of BER with different rules from DER for long strings."),
        docs.cbor,
      ],
    },
    {
      id: "textual_encoding",
      name: "Textual Encoding Formats",
      nodes: [
        docs.pem,
        related(docs.base64, "base64", "Base64", "Turns bytes into text using an alphabet that includes + and /. Anyone can decode it."),
        related(docs.base64, "base64url", "Base64url", "Uses - and _ in place of + and /. Some formats, including compact JWS, omit trailing padding."),
        related(docs.base64, "hex", "Hexadecimal (Base16)", "Each byte becomes two hexadecimal digits."),
        related(docs.pgp, "armor", "OpenPGP ASCII armor", "A textual representation of OpenPGP data with its own labels and rules."),
      ],
    },
    {
      id: "key_cert_formats",
      name: "Key and Certificate Formats",
      nodes: [
        related(docs.certificate, "x509", "X.509 certificates", docs.certificate.description),
        related(rsaSchemes, "pkcs1", "PKCS #1 (RSA keys)", "Defines RSA-specific public and private key structures."),
        docs.pkcs8,
        related(docs.certificate, "spki", "SubjectPublicKeyInfo (SPKI)", "Contains a public key and its algorithm identifier. A certificate embeds this structure alongside other fields."),
        { ...docs.jwk, id: "jwk" },
        docs.sshKey,
      ],
    },
    {
      id: "token_signature",
      name: "Tokens and protected messages",
      nodes: [
        docs.cose,
        docs.jwt,
        docs.jwtGuidance,
        { ...docs.jws, id: "jws" },
        { ...docs.jwe, id: "jwe" },
        docs.macaroons,
      ],
    },
    {
      id: "protocol_encodings",
      name: "Encoding Formats for Protocols",
      nodes: [
        related(tls13, "tls_records", "TLS record framing", "The TLS record layer frames data for transport. The handshake uses its own message structures within records."),
        docs.sshTransport,
        related(docs.pgp, "pgp_packet", "OpenPGP packets", "Packets identify the type and length of each component in an OpenPGP message."),
        docs.dnssec,
      ],
    },
    {
      id: "legacy_special",
      name: "Other serialization formats",
      nodes: [
        docs.asn1_per,
        docs.asn1_xer,
        docs.xdr,
        docs.bencode,
        docs.capnp,
      ],
    },
  ],
};

export const MathematicalStructures = {
  id: "mathematical_structures",
  name: "Mathematical Structures",
  nodes: [
    {
      id: "algebraic_structures",
      name: "Algebraic Structures",
      nodes: [
        {
          id: "finite_fields",
          name: "Finite Fields",
          nodes: [
            related(algorithmDocs.nistcurves, "gf_p256", "Prime field for NIST P-256", "The field specifies the arithmetic used for the coordinates of P-256. The curve has additional parameters."),
            related(x25519, "gf_q25519", "Prime field for Curve25519", "The field contains integers modulo the prime 2²⁵⁵ − 19. Curve25519 is a curve defined over that field."),
            related(aes, "gf_2n", "Binary fields (GF(2ⁿ))", "A binary field has 2ⁿ elements. In the byte representation used by AES, adding field elements means XOR. For example, 5 plus 4 gives 1 because 0101 XOR 0100 is 0001."),
            related(proofDocs.course, "modp_arithmetic", "Arithmetic modulo a prime", "In a prime field, arithmetic wraps around. Modulo 7, adding 5 and 4 gives 2. Every nonzero element has a multiplicative inverse."),
          ],
        },
        {
          id: "ring_structures",
          name: "Rings and Modules",
          nodes: [
            related(proofDocs.course, "modn_arithmetic", "Arithmetic modulo n", "Integers modulo n form a ring. For a composite modulus, some nonzero elements have no multiplicative inverse."),
            related(mlkem, "poly_ring_mod_fx", "Polynomial quotient rings", "Two polynomials represent the same element when they have the same remainder modulo the chosen polynomial. In ML-KEM the modulus is X²⁵⁶ + 1, so X²⁵⁶ represents −1."),
            related(mlkem, "module_over_zq", "Modules over polynomial rings", "A vector can have polynomials as entries. In ML-KEM, vectors of a fixed length form a module. Adding vectors adds the corresponding entries, and a ring element can multiply every entry."),
          ],
        },
        {
          id: "groups",
          name: "Groups and pairings",
          nodes: [
            related(proofDocs.course, "z_star_n", "Units modulo n", "The residues that have multiplicative inverses form a group under multiplication modulo n."),
            related(algorithmDocs.ffdhe, "ffdhe2048", "FFDHE2048", "A named finite-field group for TLS. The 2048 in the name gives the size of its prime modulus in bits."),
            related(algorithmDocs.ffdhe, "ffdhe4096", "FFDHE4096", "A named finite-field group for TLS. The 4096 in the name gives the size of its prime modulus in bits."),
            { ...shared.bn254, name: "BN254 pairing groups" },
            related(mathDocs.hashCurve, "bls12_381_group", "BLS12-381 source groups", "G1 and G2 identify different groups associated with the same curve. A protocol expecting a point in G1 needs the G1 suite when hashing to that group."),
            related(mathDocs.pairing, "bilinear_pairings", "Bilinear pairings", "A pairing takes one element from G1 and one from G2 and produces an element of a target group. Bilinear means it respects the group operation in each input separately."),
          ],
        },
        {
          id: "elliptic_curves",
          name: "Elliptic Curves over Finite Fields",
          nodes: [
            shared.secp256k1,
            related(algorithmDocs.nistcurves, "nistp256", "NIST P-256", "The NIST prime-field curve also known as secp256r1."),
            shared.curve25519,
            related(ed25519, "ed25519", "Edwards25519 and Ed25519", "Edwards25519 is the curve used by the Ed25519 signature scheme."),
            shared.curve448,
            shared.bls381,
          ],
        },
        {
          id: "supersingular_isogenies",
          name: "Supersingular Isogeny Graphs",
          nodes: [
            related(exchangeDocs.sike, "sidh_graphs", "SIDH Parameter Graphs", "This entry identifies historical material. The project warning applies across SIKE and SIDH parameter choices.", "broken"),
            related(mathDocs.csidh, "csidh_graphs", "CSIDH parameter sets", "The research presentation uses labels such as CSIDH-512 and CSIDH-1024 to distinguish choices of the underlying prime. The suffix describes its size.", "research"),
          ],
        },
        {
          id: "group_actions",
          name: "Group Action-Based Structures",
          nodes: [
            related(mathDocs.actions, "group_actions_functions", "Group actions", "A group acts on a set when its elements describe transformations that compose according to the group operation. For example, two quarter turns of a square have the effect of one half turn."),
          ],
        },
        {
          id: "number_fields",
          name: "Number Fields and Ideal Class Groups",
          nodes: [
            related(mathDocs.ideals, "ideal_class_groups", "Ideal class groups", "Start with the nonzero fractional ideals of a number field. Two ideals represent the same class if one is a nonzero scalar multiple of the other. Multiplication of ideals induces the group operation on classes."),
            related(mathDocs.ideals, "ring_of_integers", "Rings of integers in number fields", "The ring of integers of a number field consists of its algebraic integers. Each satisfies a monic polynomial with integer coefficients. For the rational numbers this ring is the ordinary integers."),
          ],
        },
        {
          id: "lattices",
          name: "Lattice-based schemes and their data",
          nodes: [
            related(exchangeDocs.frodo, "lwe_lattice", "LWE matrices", "Learning with Errors (LWE) uses linear relations with added errors. FrodoPKE represents many relations at once using matrices of integers modulo a common number."),
            related(mathDocs.newhope, "ring_lwe", "Ring-LWE polynomials", "Ring-LWE expresses noisy relations using elements of a polynomial ring. The historical NewHope specification represents each polynomial as a sequence of coefficients."),
            related(mlkem, "kyber_lattice", "ML-KEM and Kyber", "FIPS 203 specifies ML-KEM, derived from Kyber. Use the standard’s parameter names for new implementations."),
            related(mldsa, "dilithium_lattice", "ML-DSA and Dilithium", "FIPS 204 specifies ML-DSA, derived from Dilithium. Check which specification an implementation follows."),
            related(algorithmDocs.pqc3, "saber_lattice", "Saber parameters", "Saber was a third-round candidate. Use its submission documents when identifying older parameter names.", "research"),
            related(mlkem, "noise_linear_algebra", "Error terms in matrix arithmetic", "In ML-KEM, a matrix times a secret vector gives a vector of polynomials. Adding a separately sampled error vector changes the coefficients. Here “error” is part of the specified calculation."),
          ],
        },
      ],
    },
    {
      id: "code_based_structures",
      name: "Code-Based Structures",
      nodes: [
        related(mathDocs.goppa, "goppa_codes", "Binary Goppa codes", "An error-correcting code defines valid strings of symbols. Classic McEliece uses a family of Goppa codes whose symbols are bits."),
        related(mathDocs.bike, "qc_mdpc", "QC-MDPC codes", "QC stands for quasi-cyclic, a repeating shift structure. MDPC stands for moderate-density parity-check and describes how many positions each check involves. BIKE uses this code family."),
        related(proofDocs.amd, "algebraic_manipulation_detection", "Algebraic manipulation detection (AMD)", "An error-detecting code designed for a specified class of changes to encoded data. Its guarantee depends on the allowed changes."),
      ],
    },
    {
      id: "multivariate_structures",
      name: "Multivariate Systems",
      nodes: [
        related(mathDocs.mq, "mq_systems", "Multivariate quadratic systems", "Several equations share the same variables. Each polynomial has degree at most two, so terms such as xy and x² can appear alongside linear terms and constants."),
        related(algorithmDocs.pqc3, "rainbow_mq", "Rainbow parameters", "The submission record identifies the historical Rainbow parameter sets.", "legacy"),
        related(algorithmDocs.pqc3, "gemss", "GeMSS parameters", "The GeMSS submission documents its proposed parameter sets.", "research"),
      ],
    },
    {
      id: "protocol_structures",
      name: "Protocol building blocks",
      nodes: [
        related(proofDocs.zk, "zero_knowledge_structure", "Sigma protocols", "A common three-message pattern has a first message, a challenge and a response. The definition specifies which verifier the proof covers."),
        related(proofDocs.course, "commitment_schemes", "Commitment schemes", "A sender commits to a value now and opens it later. The receiver checks the opening against the original commitment."),
        related(proofDocs.zk, "proof_system_models", "Statements and witnesses", "The statement is the public claim. A witness is information that satisfies the relation expressed by that claim."),
        proofDocs.coin,
        related(proofDocs.beacon, "public_beacon", "Public randomness beacons", "A beacon publishes time-stamped random values that many parties can reference. The output is public and unsuitable as a private key."),
      ],
    },
  ],
};
// Security goals and formal models use the same definitions.
const definitions = {
  ind_cpa: related(proofDocs.relations, "ind_cpa", "IND-CPA", "Chosen-plaintext indistinguishability asks whether an efficient observer can distinguish encryptions of two equal-length messages it selected."),
  euf_cma: related(proofDocs.course, "euf_cma", "EUF-CMA", "Existential unforgeability requires that producing a valid signature on a new message remains infeasible after signatures on selected messages are available."),
  suf_cma: related(proofDocs.course, "suf_cma", "Strong unforgeability (SUF-CMA)", "The stronger definition also counts a new valid signature on a previously signed message. Repeating an identical pair is a separate replay issue."),
  nm_cpa: related(proofDocs.relations, "nm_cpa", "NM-CPA", "Non-malleability concerns meaningful relations between the plaintexts of a challenge and a different ciphertext. This version assumes chosen-plaintext access."),
  nm_cca: related(proofDocs.relations, "nm_cca", "NM-CCA", "Non-malleability with decryption queries. Check which phase permits those queries and which ciphertexts are excluded."),
  ake_security: related(proofDocs.ck, "ake_security", "Authenticated key exchange (AKE)", "The parties want agreement on a secret session key and the intended peer. The definition specifies which sessions and identities receive those guarantees."),
  zk_simulation: related(proofDocs.zk, "zk_simulation", "Simulation soundness", "An additional condition asks for soundness on fresh false claims even after exposure to simulated proofs. Zero knowledge alone does not include it."),
};

export const FormalSecurityModels = {
  id: "formal_security_models",
  name: "Formal Security Models",
  nodes: [
    {
      id: "authenticated_encryption", name: "Authenticated encryption",
      nodes: [
        related(aead, "record_correctness", "Correctness", "An honestly encrypted record should decrypt to the original message with the same key, nonce and associated data."),
        related(proofDocs.properties, "record_privacy", "Record confidentiality", "An observer should learn no more about the plaintext than the model permits. Its length may still be visible."),
        related(proofDocs.properties, "ae_ind_cpa_int_ctxt", "Ciphertext integrity (INT-CTXT)", "Producing a fresh ciphertext that passes authentication should be infeasible. A common authenticated encryption definition pairs this with IND-CPA privacy."),
        related(aead, "record_replay", "Replay protection", "A valid old record can pass authentication again. The receiving system needs a separate way to check freshness or prior use."),
      ],
    },
    {
      id: "encryption", name: "Encryption and encapsulation",
      nodes: [
        definitions.ind_cpa,
        related(proofDocs.relations, "ind_cca1", "IND-CCA1", "The model also permits decryption queries before the challenge ciphertext is issued."),
        related(proofDocs.relations, "ind_cca2", "IND-CCA2", "The model permits decryption queries before and after the challenge, excluding the challenge ciphertext itself."),
        related(proofDocs.kem, "ind_cpa_kem", "IND-CPA for a KEM", "Given an encapsulation, the shared secret should look like an independent uniform key. This version gives no decapsulation service."),
        related(proofDocs.kem, "ind_cca2_kem", "IND-CCA for a KEM", "The key must still look random when the model allows decapsulation queries on ciphertexts other than the challenge."),
        definitions.nm_cpa,
        definitions.nm_cca,
      ],
    },
    {
      id: "message_authentication", name: "Message authentication",
      nodes: [
        related(proofDocs.course, "uf_cma_mac", "UF-CMA for MACs", "Even after seeing tags on selected messages, an outsider should be unable to supply a valid tag for a new message. The verifier shares the secret key."),
      ],
    },
    {
      id: "signature_models", name: "Digital signatures",
      nodes: [
        definitions.euf_cma,
        definitions.suf_cma,
      ],
    },
    {
      id: "pseudorandomness", name: "Pseudorandomness",
      nodes: [
        related(proofDocs.joy, "prf_security", "Pseudorandom function (PRF)", "An efficient observer making queries should see behavior indistinguishable from a randomly chosen function with the same domain and range."),
        related(proofDocs.joy, "prp_security", "Pseudorandom permutation (PRP)", "The comparison object is a random permutation. Each input has a distinct output and the mapping is invertible."),
        related(proofDocs.joy, "prg_security", "Pseudorandom generator (PRG)", "A deterministic generator expands a short uniform seed into a longer string that should look uniform to efficient observers."),
      ],
    },
    {
      id: "key_exchange", name: "Key exchange and channels",
      nodes: [
        definitions.ake_security,
        related(proofDocs.ck, "ck_model", "Canetti–Krawczyk (CK) model", "A session-based model for key exchange. The theorem specifies which disclosures are allowed while a tested session remains fresh."),
        related(proofDocs.acce, "acce_model", "Authenticated and confidential channel establishment (ACCE)", "A channel model considers handshake authentication together with protection of the records exchanged afterward."),
      ],
    },
    {
      id: "commitment_models", name: "Commitments",
      nodes: [
        related(proofDocs.course, "commit_hiding", "Hiding", "Before opening, the commitment should conceal the selected value. Think of a sealed prediction published before a draw."),
        related(proofDocs.course, "commit_binding", "Binding", "After committing, the sender should be unable to open the same commitment to two different values. Hiding and binding are separate requirements."),
        related(proofDocs.poly, "kzg_opening", "Polynomial commitment opening (KZG)", "An opening can demonstrate a claimed polynomial value at a specified point against an earlier commitment. KZG is one construction."),
      ],
    },
    {
      id: "zk_models", name: "Proofs and zero knowledge",
      nodes: [
        related(proofDocs.zk, "zk_completeness", "Completeness", "With a true statement and a valid witness, an honest prover should convince the honest verifier with the probability the definition specifies."),
        related(proofDocs.zk, "zk_soundness", "Soundness", "False statements should be accepted only within a specified error bound. An argument limits this requirement to computationally bounded provers."),
        related(proofDocs.zk, "zk_aok", "Argument of knowledge", "The definition calls for an extractor that can obtain a witness from a sufficiently successful prover under stated conditions."),
        related(proofDocs.zk, "zk_statistical", "Statistical zero knowledge", "The verifier’s real and simulated views are close in statistical distance, even for an observer with unlimited computation."),
        related(proofDocs.zk, "zk_computational", "Computational zero knowledge", "Efficient observers should be unable to distinguish the simulated view from a real one with more than negligible advantage."),
        definitions.zk_simulation,
      ],
    },
    {
      id: "composability_models", name: "Composition",
      nodes: [
        related(proofDocs.uc, "uc_model", "Universal composability (UC)", "A real protocol should emulate a specified ideal service for an environment that can also interact with other protocols."),
        related(proofDocs.guc, "guc_model", "Generalized UC (GUC)", "Models global resources such as shared setup that other participants and protocols can access too."),
        related(proofDocs.rsim, "rsim_model", "Reactive simulatability (RSIM)", "Compares interactive systems over time using an ideal system and a simulator. The definition states which interfaces are observable."),
      ],
    },
    {
      id: "leakage_privacy", name: "Privacy of data access",
      nodes: [
        related(proofDocs.oram, "priv_oram", "Oblivious RAM (ORAM)", "Conceals which logical memory locations are accessed. The model may still reveal how many operations occurred."),
        related(proofDocs.pir, "private_retrieval", "Private information retrieval (PIR)", "Hides the requested index from database servers under specified assumptions about cooperation among servers."),
      ],
    },
  ],
};

export const HardnessAssumptions = {
  id: "hardness_assumptions",
  name: "Hardness Assumptions",
  nodes: [
    {
      id: "number_theory", name: "Number theory and groups",
      nodes: [
        {
          id: "factorization_rsa", name: "Integer problems",
          nodes: [
            related(proofDocs.course, "factorization", "Integer factorization", "The input is a composite integer. The task is to express it as a product of prime factors. A statement about factoring should specify how the input integers are chosen."),
            related(proofDocs.course, "rsa", "RSA problem", "The RSA problem asks for a preimage of a given value under the public RSA function. The requested output is a function input. The separate factoring problem asks for the prime factors of the modulus."),
            related(terminology.residues, "qr", "Quadratic residuosity", "A quadratic residue is a square modulo a specified integer. Residuosity is a yes-or-no question about whether a given value is such a square."),
          ],
        },
        {
          id: "discrete_log_family", name: "Discrete logarithms and Diffie–Hellman",
          nodes: [
            related(proofDocs.course, "dlog", "Discrete logarithm problem (DLP)", "In a cyclic group, a generator and an element of the group are given. The discrete logarithm is the exponent representing the element as a power of the generator."),
            related(exchangeDocs.sec1, "ecdlp", "Elliptic curve discrete logarithm (ECDLP)", "This is the discrete logarithm problem for a group of curve points. In additive notation the unknown is a scalar relating a base point to a given point in its subgroup."),
            related(proofDocs.course, "cdh", "Computational Diffie–Hellman (CDH)", "A computational question asks for a group element. In CDH the requested element is the shared value associated with two public Diffie–Hellman values."),
            related(proofDocs.course, "ddh", "Decisional Diffie–Hellman (DDH)", "A distinguishing question asks which distribution produced the input. DDH compares a Diffie–Hellman tuple with one whose final element was sampled independently."),
            related(terminology.strong, "strong_dh", "Strong Diffie–Hellman (q-SDH)", "The q in this name indexes a family of assumptions. It specifies how many successive powers the definition includes. The definition in the cited paper specifies the groups and the requested output."),
            related(proofDocs.course, "dlp_composite", "Discrete logarithms with a composite modulus", "The modulus alone does not identify a cyclic group. Look for the subgroup and generator specified in the statement."),
          ],
        },
      ],
    },
    {
      id: "lattice_based", name: "Lattices and noisy equations",
      nodes: [
        {
          id: "learning_lattice", name: "Learning with errors",
          showDescription: true,
          description: "Older bookmarks for Ideal-LWE lead here. Check how the source defines the sample space and error distribution before matching that label to a specific variant.",
          nodes: [
            related(terminology.lattices, "lwe", "Learning with errors (LWE)", "LWE concerns noisy linear observations. The search version asks for the hidden vector. The decision version asks whether samples follow the specified noisy distribution or a uniform distribution."),
            related(terminology.lattices, "ring_lwe", "Ring-LWE", "Ring-LWE uses ring elements in noisy equations. A common representation uses polynomials. The ring and error distribution form part of the definition."),
            related(terminology.modules, "module_lwe", "Module-LWE", "The observations involve vectors over a ring. Module rank counts entries in a vector, while polynomial degree describes the ring representation. These are separate parameters."),
          ],
        },
        {
          id: "sis_family", name: "Short integer solutions",
          nodes: [
            related(terminology.sis, "sis", "Short integer solution (SIS)", "The requested output is a nonzero integer vector satisfying a modular linear relation and a length bound. The definition specifies how length is measured."),
            related(terminology.modules, "msis", "Module-SIS", "This version of SIS uses vectors over a ring. The statement must specify the ring, dimensions and the bound on the size of a solution."),
          ],
        },
        {
          id: "vector_lattice", name: "Geometric lattice problems",
          nodes: [
            related(terminology.vectors, "svp", "Shortest vector problem (SVP)", "The task asks for a shortest nonzero lattice vector under a specified norm. Excluding zero matters because the origin belongs to every lattice."),
            related(terminology.vectors, "approx_svp", "Approximate SVP", "The answer is still a nonzero lattice vector. Its length may exceed the minimum by a specified multiplicative factor."),
            related(terminology.lattices, "gap_svp", "GapSVP", "A promise problem with two thresholds. The shortest nonzero length is promised to be at most the lower threshold or greater than the upper one. The answer identifies which case holds."),
            related(terminology.lattices, "ideal_svp", "Ideal-SVP", "The shortest vector question is restricted to lattices that represent ideals of a specified ring. The representation determines the geometry used to measure length."),
            related(terminology.vectors, "sivp", "Shortest independent vectors problem (SIVP)", "The output consists of as many linearly independent vectors as the rank of the lattice. The goal is to minimize the length of the longest vector in that collection."),
            related(terminology.vectors, "cvp", "Closest vector problem (CVP)", "A target point is supplied alongside the lattice. The task asks for a lattice point nearest to that target. The target can lie outside the lattice."),
            related(terminology.lattices, "bdd", "Bounded distance decoding (BDD)", "The input includes a promise that the target lies within a specified distance of a lattice point. The decoding task asks for that nearby point."),
          ],
        },
      ],
    },
    {
      id: "code_based", name: "Coding theory",
      nodes: [
        related(terminology.syndrome, "syndrome_decoding", "Syndrome decoding", "A syndrome records the results of parity checks. The problem asks for an error pattern with a given syndrome and a specified weight condition. Weight counts the nonzero positions."),
        related(terminology.equivalence, "code_equivalence", "Code equivalence", "The question is whether an allowed transformation carries one code to another. A permutation can reorder coordinates. Other definitions also permit scaling individual coordinates."),
      ],
    },
    {
      id: "isogeny_based", name: "Isogeny graphs",
      showDescription: true,
      description: "An isogeny graph is a mathematical structure. The Key Exchanges map covers individual protocols and their status. Older SSCDH bookmarks lead here because the abbreviated label did not specify a protocol or a precise assumption.",
      nodes: [
        related(terminology.graphs, "isogeny_path", "Isogeny path problem", "Vertices represent classes of elliptic curves and edges represent specified maps between them. A path question asks for a sequence of permitted edges connecting two given vertices."),
      ],
    },
    {
      id: "multivariate", name: "Multivariate polynomials",
      nodes: [
        related(terminology.polynomials, "mq", "Multivariate quadratic problem (MQ)", "Several quadratic equations share variables over a specified field. A search question asks for values satisfying every equation. A decision question asks whether any such values exist."),
        related(terminology.polynomials, "ip", "Isomorphism of polynomials (IP)", "The inputs are two polynomial maps. The question concerns invertible changes of coordinates that relate them. Check whether the definition permits linear or affine changes."),
      ],
    },
    {
      id: "hash_based", name: "Related hash properties",
      showDescription: true,
      description: "These properties describe different guarantees. The old label “almost one-wayness” (AOWF) was too ambiguous to identify a precise definition. Check which inputs are fixed in the statement you are reading.",
      nodes: [
        related(goalDocs.hashes, "preimage", "Preimage resistance", "Hash one-wayness usually refers to preimage resistance. Given a digest, it should be infeasible to find any input that produces it."),
        related(goalDocs.hashes, "second_preimage", "Second-preimage resistance", "Given a particular message, it should be infeasible to find a different message with the same digest."),
        related(goalDocs.hashes, "collision", "Collision resistance", "It should be infeasible to find two distinct messages with the same digest. Neither message is fixed in advance."),
        related(terminology.hash, "nm_hash", "Hash non-malleability", "A non-malleability claim must say which relationships between messages or digests it covers. The name alone does not define a security experiment."),
      ],
    },
    {
      id: "quantum_relevant", name: "Other mathematical problems",
      nodes: [
        related(terminology.subgroup, "hsp", "Hidden subgroup problem (HSP)", "The given function has the same value within each coset of a subgroup and different values on different cosets. The question asks which subgroup defines those classes."),
        related(terminology.isomorphism, "gi", "Graph isomorphism (GI)", "Can one graph be turned into the other by renaming vertices while preserving adjacency? Drawings of the same graph can look different."),
        related(terminology.parity, "lpn", "Learning parity with noise (LPN)", "Each observation is a parity bit subject to random flips. The noise rate describes how often the reported bit differs from the underlying parity."),
        {
          id: "subset_sum_family", name: "Combinatorial problems",
          nodes: [
            related(terminology.subset, "subset_sum", "Subset sum", "Given a list of integers and a target, does some selection of entries add up to that target? Each position in the list can be selected at most once."),
          ],
        },
      ],
    },
  ],
};

export const GroupParametersTree = {
  id: "group_parameters",
  name: "Group Parameters and Families",
  description:
    "Named groups, parameter families and historical examples from protocol specifications and libraries.",
  nodes: [
    /*──────────────────────────── 1. FINITE-FIELD GROUPS ───────────────────────────*/
    {
      id: "finite_field_families",
      name: "Finite-Field Groups",
      nodes: [
        {
          id: "ffdhe_family",
          name: "FFDHE Groups",
          nodes: [
            related(algorithmDocs.ffdhe, "ffdhe2048", "FFDHE2048", "A named finite-field group for TLS. The 2048 in the name gives the size of its prime modulus in bits."),
            related(algorithmDocs.ffdhe, "ffdhe3072", "FFDHE3072", "A named finite-field group for TLS. The 3072 in the name gives the size of its prime modulus in bits."),
            related(algorithmDocs.ffdhe, "ffdhe4096", "FFDHE4096", "A named finite-field group for TLS. The 4096 in the name gives the size of its prime modulus in bits."),
            related(algorithmDocs.ffdhe, "ffdhe6144", "FFDHE6144", "A named finite-field group for TLS. The 6144 in the name gives the size of its prime modulus in bits."),
            related(algorithmDocs.ffdhe, "ffdhe8192", "FFDHE8192", "A named finite-field group for TLS. The 8192 in the name gives the size of its prime modulus in bits.")
          ]
        },
        {
          id: "modp_oakley_groups",
          name: "MODP Groups",
          nodes: [
            related(algorithmDocs.ikeGroups, "modp1536", "MODP 1536 (Group 5)", "An older IKE group. RFC 8247 advises against its use in IKEv2.", "legacy"),
            related(algorithmDocs.ikeGroups, "modp2048", "MODP 2048 (Group 14)", "Group 14 identifies a 2048-bit prime modulus in IKE. TLS uses a different set of group identifiers."),
            related(algorithmDocs.modp, "modp3072", "MODP 3072 (Group 15)", "Group 15 identifies a 3072-bit prime modulus in IKE. TLS uses a different set of group identifiers."),
            related(algorithmDocs.modp, "modp4096", "MODP 4096 (Group 16)", "Group 16 identifies a 4096-bit prime modulus in IKE. TLS uses a different set of group identifiers."),
            related(algorithmDocs.modp, "modp6144", "MODP 6144 (Group 17)", "Group 17 identifies a 6144-bit prime modulus in IKE. TLS uses a different set of group identifiers."),
            related(algorithmDocs.modp, "modp8192", "MODP 8192 (Group 18)", "Group 18 identifies a 8192-bit prime modulus in IKE. TLS uses a different set of group identifiers.")
          ]
        },
        {
          id: "x9_dh_groups",
          name: "X9.42 DH parameter examples",
          nodes: [
            related(algorithmDocs.ecdsa, "x942_2048", "X9.42 DH with a 2048-bit prime", "The size describes the prime p. A certificate can also specify a generator g and subgroup order q. The bit length alone cannot identify the group."),
            related(algorithmDocs.ecdsa, "x942_3072", "X9.42 DH with a 3072-bit prime", "Two groups can use different primes of this size. Compare the actual domain parameters p, g and q when matching a certificate to a protocol.")
          ]
        }
      ]
    },

    /*──────────────────────────── 2. ELLIPTIC-CURVE GROUPS ─────────────────────────*/
    {
      id: "elliptic_curve_families",
      name: "Elliptic-Curve Groups",
      nodes: [
        {
          id: "nist_family",
          name: "NIST Short-Weierstrass",
          nodes: [
            related(algorithmDocs.nistcurves, "secp256r1", "secp256r1 (P-256)", "The name secp256r1 identifies the curve also called NIST P-256. It differs from secp256k1."),
            related(algorithmDocs.nistcurves, "secp384r1", "secp384r1 (P-384)", "A NIST prime-field curve. The identifier selects a complete parameter set."),
            related(algorithmDocs.nistcurves, "secp521r1", "secp521r1 (P-521)", "The NIST prime-field curve P-521. The number in the name refers to the field size.")
          ]
        },
        {
          id: "modern_safe_curves",
          name: "Montgomery and Edwards curves",
          nodes: [
            shared.curve25519,
            related(ed25519, "ed25519_curve", "Edwards25519", "The twisted Edwards curve used by the Ed25519 signature scheme."),
            shared.curve448,
            related(ed25519, "ed448_curve", "Edwards448", "The Edwards curve used by the Ed448 signature scheme. X448 serves a separate key agreement role.")
          ]
        },
        {
          id: "brainpool_family",
          name: "Brainpool Curves",
          nodes: [
            related(algorithmDocs.brainpool, "brainpoolp256", "brainpoolp256r1", "A named Brainpool prime-field curve. Check whether the required protocol and implementation support this identifier."),
            related(algorithmDocs.brainpool, "brainpoolp384", "brainpoolp384r1", "A named Brainpool prime-field curve. Check whether the required protocol and implementation support this identifier."),
            related(algorithmDocs.brainpool, "brainpoolp512", "brainpoolp512r1", "A named Brainpool prime-field curve. Check whether the required protocol and implementation support this identifier.")
          ]
        },
        {
          id: "koblitz_family",
          name: "Koblitz Curves",
          nodes: [
            shared.secp256k1
          ]
        },
        {
          id: "pairing_friendly_family",
          name: "Pairing-Friendly Curves",
          nodes: [
            shared.bls381,
            related(mathDocs.bls377, "bls12377", "BLS12-377", "A Barreto–Lynn–Scott curve with embedding degree 12 over a 377-bit prime field. Its field differs from the one used by BLS12-381."),
            related(mathDocs.bw, "bw6_761", "BW6-761", "The scalar field of this curve is the base field of BLS12-377. This connects the field for multipliers on one curve to the field for coordinates on the other."),
            shared.bn254,
            related(mathDocs.mnt4, "mnt4", "MNT4 family (MNT4-298)", "The 4 denotes the embedding degree. In the arkworks example, MNT4-298 uses a 298-bit base field that matches the scalar field of MNT6-298.", "legacy"),
            related(mathDocs.mnt6, "mnt6", "MNT6 family (MNT6-298)", "The 6 denotes the embedding degree. In the arkworks example, MNT6-298 uses a 298-bit base field that matches the scalar field of MNT4-298.", "legacy")
          ]
        },
        {
          id: "isogeny_family",
          name: "Supersingular Isogeny Curves",
          nodes: [
            related(exchangeDocs.sike, "sike_p434", "SIKE P434", "This entry identifies historical material. The project warning applies across SIKE and SIDH parameter choices.", "broken"),
            related(exchangeDocs.sike, "sidh_p751", "SIDH P751", "This entry identifies historical material. The project warning applies across SIKE and SIDH parameter choices.", "broken"),
          ]
        },
        {
          id: "class_group_action_family",
          name: "Class-Group Action Sets",
          nodes: [
            related(mathDocs.csidh, "csidh_512", "CSIDH-512", "A research parameter set identified by the size of its prime. The original workshop presentation lists a 64-byte public key for this example.", "research"),
            related(mathDocs.csidh, "csidh_1024", "CSIDH-1024", "The authors list this larger research example alongside CSIDH-512. Their table gives a 128-byte public key for this set.", "research"),
            related(mathDocs.ctidh, "ctidh_512", "CTIDH-512", "CTIDH studies constant-time computation of the CSIDH group action. The 512 configuration uses the CSIDH-512 prime. The project also specifies private-key choices separately.", "research")
          ]
        }
      ]
    }
  ]
};

export const DesignTrustModels = {
  id: "design_trust_models", name: "Design and Trust Models",
  nodes: [
    {
      id: "trust_paths", name: "How trust starts",
      nodes: [
        related(docs.certificate, "trust_anchor", "Trust anchors", "A verifier starts with a key it already trusts. In X.509, it validates a certificate path against a configured trust anchor and the applicable constraints."),
        related(trustDocs.hosts, "tofu", "Trust on first use (TOFU)", "An SSH client can remember a host key on first contact and flag later changes. The first connection still needs a reason to trust that key."),
        related(trustDocs.hosts, "fingerprint_check", "Out-of-band verification", "Compare a new host key fingerprint with one obtained from the administrator over a separate, authenticated channel."),
        related(trustDocs.web, "web_of_trust", "Web of trust", "You decide whose identity checks to rely on. Knowing that a key belongs to a friend is separate from trusting that friend to certify other people’s keys."),
        related(trustDocs.federation, "identity_federation", "Identity federation", "A service accepts an assertion from an agreed identity provider after checking its issuer, audience and validity. The service decides what that user may do."),
      ],
    },
    {
      id: "adversarial_models", name: "Adversary models",
      nodes: [
      {
        id: "by_capability", name: "Participant behavior",
        nodes: [
          related(trustDocs.mpc, "honest_but_curious", "Honest-but-curious (semi-honest)", "A participant follows the protocol but may draw inferences from everything it sees."),
          related(trustDocs.mpc, "malicious", "Malicious adversary", "The model allows a participant to depart from the prescribed protocol."),
          related(trustDocs.mpc, "covert", "Covert adversary", "The model assumes participants are deterred by a meaningful chance of being caught cheating."),
        ],
      },
      {
        id: "by_positioning", name: "Access and timing",
        nodes: [
          related(trustDocs.mpc, "static", "Static adversary", "The model fixes which participants are compromised before the protocol begins."),
          related(trustDocs.mpc, "adaptive", "Adaptive adversary", "The model lets the set of compromised participants change as the protocol runs."),
          related(trustDocs.insider, "insider", "Insider threat", "A person with legitimate access may misuse it or cause harm by mistake."),
        ],
      },
      {
        id: "resources_model", name: "Computing resources",
        nodes: [
          related(trustDocs.quantum, "quantum", "Quantum adversary", "The security model allows the adversary to perform quantum computations."),
        ],
      },
      ],
    },
    {
      id: "participant_models", name: "Participants and authorities",
      nodes: [
        related(trustDocs.federation, "semi_trusted_authority", "Limited authority", "An identity provider may attest to a user’s identity while the relying party retains responsibility for access decisions."),
        related(trustDocs.mpc, "multi_party_computation", "Multiparty computation (MPC)", "Several parties compute a result from private inputs. The protocol states what each party may learn and which parties may collude."),
        related(trustDocs.threshold, "threshold_use", "Threshold signing", "A policy might require two of three participants to cooperate on one signature. The system can distribute the signing operation across key shares."),
      ],
    },
    {
      id: "network_assumptions", name: "Communication and time",
      nodes: [
        related(tls13, "secure_channels", "Secure channels", "TLS protects application data in transit between its endpoints. Each endpoint still handles the plaintext."),
        related(tls13, "authenticated_channels", "Authenticated channels", "The protocol specifies which peers are authenticated. In a server-authenticated TLS connection the client’s identity may still be unknown to the server."),
        related(trustDocs.clocks, "global_clock", "Clock assumptions", "An expiry check depends on the reader’s time. Specify how clocks stay synchronized and how much drift is acceptable."),
      ],
    },
    {
      id: "setup_models", name: "Setup and environment",
      nodes: [
        related(trustDocs.setup, "trusted_setup", "Trusted setup", "Some schemes need a parameter generation process that keeps certain intermediate secrets from being retained."),
        related(trustDocs.setup, "no_trusted_setup", "Transparent setup", "Participants can reproduce or check how public parameters were generated without relying on someone to erase a secret."),
        related(trustDocs.setup, "crs_model", "Common reference string (CRS)", "Participants use the same public string drawn from a specified distribution. The scheme determines how to generate it."),
        related(randomBits, "randomness_model", "Randomness generation", "Key generation depends on the generator receiving enough unpredictable input from its entropy source."),
      ],
    },
    {
      id: "failure_resilience", name: "Failure and resilience",
      nodes: [
        related(trustDocs.failure, "fail_secure", "Fail-secure", "A system preserves the required security property in the event of a fault. A release process may suspend publication if its signer is unavailable."),
        related(trustDocs.failure, "fail_open", "Fail-open", "A system permits an operation when a required check cannot be performed. An example is an access control service that grants access on a policy lookup timeout."),
        related(trustDocs.threshold, "robustness", "Robustness", "Specify how many unavailable or faulty participants the operation can tolerate and still finish correctly."),
        related(trustDocs.threshold, "leakage_resilience", "Leakage resilience", "A model may allow limited information about internal state to escape. Its guarantees depend on what leakage it permits."),
      ],
    },
  ],
};

export const DeploymentArchitectures = {
  id: "deployment_architectures", name: "Deployment Architectures",
  nodes: [
    {
      id: "key_location", name: "Where keys live",
      nodes: [
        related(trustDocs.storage, "app_key", "Application-held key", "The process loads the private key to sign locally. Protect its memory as well as the stored key and any backups."),
        related(trustDocs.signing, "managed_signer", "Managed KMS", "A key management service can sign on an application’s behalf. With an asymmetric AWS KMS signing key, the private key stays in the service."),
        related(trustDocs.hardware, "hardware_module", "Hardware security module (HSM)", "A hardware module can hold keys and perform operations inside its boundary. A managed KMS can use an HSM underneath."),
        related(trustDocs.device, "device_keystore", "Device keystore", "A phone app can request a signature using an Android Keystore key. Hardware support and user authentication requirements vary by key and device."),
      ],
    },
    {
      id: "key_operations", name: "Who can use a key",
      nodes: [
        related(trustDocs.policy, "signing_permission", "Signing permission", "A service identity can receive permission to request signatures. The application remains responsible for determining which messages it may submit for signing."),
        related(trustDocs.signing, "local_verification", "Offline verification", "A verifier with a trusted public key can check signatures locally. A valid signature alone establishes neither freshness nor current revocation status."),
        related(trustDocs.envelope, "envelope_encryption", "Envelope encryption", "Encrypt the file with a data key and wrap that key with a separate key in a KMS. Store the wrapped data key alongside the ciphertext."),
      ],
    },
    {
      id: "key_continuity", name: "Keeping service running",
      nodes: [
        related(lifecycle, "issuer_rotation", "Signing key rotation", "During routine rotation, distribute the new trusted public key before switching signing keys. Retain the previous public key for signatures that still require verification."),
        related(trustDocs.failure, "signer_outage", "Signer outage", "If publication requires a signature, a signing service outage delays publication. Pending requests can be queued for retry."),
        related(lifecycle, "key_recovery", "Key recovery", "Recovery requirements differ for encryption and signing. Existing ciphertexts may require an earlier decryption key, while future signatures can be issued under a replacement key."),
      ],
    },
    {
      id: "deployment_evidence", name: "Evidence and oversight",
      nodes: [
        related(trustDocs.audit, "kms_audit", "Audit logs", "An operator can review which identity requested a signing operation and when. The corresponding application log can supply the context for the request."),
        related(trustDocs.rats, "remote_attestation", "Remote attestation", "A verifier checks evidence about a device against policy. A relying party uses the result to decide whether to grant access."),
        related(trustDocs.ct, "certificate_transparency", "Certificate Transparency", "Monitors can spot unexpected certificate issuance in public logs. Inclusion alone does not establish that the issuer followed its policy."),
        related(trustDocs.rekor, "rekor", "Rekor", "Sigstore records software signing events in a transparency log. A release policy still needs to specify which signers to accept."),
      ],
    },
  ],
};

export const SecurityGoalsAndProperties = {
  id: "security_goals",
  name: "Security Goals and Properties",
  description:
    "Three-tier tree: family ➜ category ➜ formally defined objective.",
  nodes: [
    /*──────────────────────────────── 1. DATA PROTECTION ────────────────────────────────*/
    {
      id: "data_protection",
      name: "Data Protection",
      nodes: [
        /* 1·A  CONFIDENTIALITY */
        {
          id: "confidentiality",
          name: "Confidentiality",
          nodes: [
            definitions.ind_cpa,
            related(proofDocs.relations, "ind_cca", "IND-CCA", "Indistinguishability under chosen-ciphertext access. The definition specifies when decryption queries are allowed."),
            related(proofDocs.joy, "perfect_secrecy", "Perfect secrecy", "Observing the ciphertext gives no additional information about the message."),
            related(tls13, "forward_secrecy", "Forward secrecy", "Past sessions can stay protected after later exposure of long-term keys. Check which handshake mode is used and whether ephemeral secrets are erased."),
            related(docs.mls, "post_compromise_security", "Post-compromise security", "Future messages can regain protection once the exposure ends and fresh secret material enters the protocol.")
          ]
        },

        /* 1·B  INTEGRITY (incl. hash and AEAD integrity) */
        {
          id: "integrity",
          name: "Integrity",
          nodes: [
            definitions.euf_cma,
            definitions.suf_cma,
            /* hash-function trio */
            related(goalDocs.hashes, "collision_resistance", "Collision Resistance", "It should be infeasible to find two distinct inputs with the same digest."),
            related(goalDocs.hashes, "preimage_resistance", "Pre-image Resistance", "Given a digest, it should be infeasible to find an input that hashes to it."),
            related(goalDocs.hashes, "second_preimage_resistance", "Second-Pre-image Resistance", "Given an input, it should be infeasible to find a different input with the same digest."),
            /* AEAD integrity */
            related(proofDocs.properties, "int_ctxt", "INT-CTXT", "Ciphertext integrity concerns the acceptance of fresh unauthorized ciphertexts. A separate freshness policy handles replay.")
          ]
        },

        /* 1·C  NON-MALLEABILITY */
        {
          id: "non_malleability",
          name: "Non-Malleability",
          nodes: [
            definitions.nm_cpa,
            definitions.nm_cca,
            related(gcmSiv, "misuse_resistance", "Misuse resistance", "A scheme may preserve specific guarantees after an accidental mistake. Check exactly which conditions its specification covers.")
          ]
        }
      ]
    },

    /*──────────────────────────────── 2. IDENTITY and COMMUNICATION ───────────────────────*/
    {
      id: "identity_and_comm",
      name: "Identity and Communication",
      nodes: [
        /* 2·A  AUTHENTICATION and KEY AGREEMENT */
        {
          id: "authentication_and_key_agreement",
          name: "Authentication and Key Agreement",
          nodes: [
            definitions.ake_security,
            related(tls13, "mutual_authentication", "Mutual authentication", "Both endpoints authenticate their peer. For example, a TLS service can request a client certificate as well as presenting its own."),
            related(modeSpec.pairwise, "key_confirmation", "Key confirmation", "One party obtains evidence that its peer computed the same keying material. A protocol may provide this in one direction or both."),
            related(tls13, "kci_resistance", "Key-compromise impersonation (KCI) resistance", "Suppose Alice’s long-term signing key is exposed. KCI resistance means that knowing Alice’s key alone still does not let someone pose as Bob to Alice."),
            related(tls13, "identity_protection", "Identity protection", "Which identity is hidden, and from whom? TLS 1.3 encrypts the server certificate during a typical handshake. A passive observer may still see a server name in the ClientHello.")
          ]
        },

        /* 2·B  PRIVACY and ANONYMITY */
        {
          id: "privacy_and_anonymity",
          name: "Privacy and Anonymity",
          nodes: [
            related(goalDocs.privacy, "endpoint_anonymity", "Endpoint anonymity", "An observer cannot tell which member of a set sent or received a message. Specify the observer, the set and which end of the conversation is protected."),
            related(goalDocs.privacy, "unlinkability", "Unlinkability", "Can an observer tell that two actions belong to the same person? A stable pseudonym can link visits even when it hides the visitor’s real name."),
            related(docs.otr, "deniability", "Deniability", "In Off-the-Record Messaging, a participant can authenticate messages during a chat. The transcript alone cannot prove to a third party who wrote them."),
            related(goalDocs.covert, "covertness", "Covertness", "The goal is to hide the very presence of a secret message. Ordinary encryption can leave the fact that a message was sent visible.")
          ]
        }
      ]
    },

    /*──────────────────────────────── 3. PROOF and COMMITMENT ─────────────────────────────*/
    {
      id: "proof_and_commitment",
      name: "Proof and Commitment",
      nodes: [
        /* 3·A  COMMITMENT */
        {
          id: "commitment_properties",
          name: "Commitment Properties",
          nodes: [
            related(proofDocs.course, "commitment_basic_properties", "Binding and hiding", "A commitment conceals a value until opening and limits the sender to a single value at opening."),
            related(primitiveDocs.nonmalleable, "non_malleable_commitment", "Non-malleable commitment", "Hiding keeps a bid private. Non-malleability additionally prevents another bidder from using the commitment to commit to a related bid, such as one more, without knowing the original amount."),
            related(primitiveDocs.extract, "extractability", "Commitment extractability", "The security definition describes an extractor that can recover the value bound by a valid commitment from the committing process. An ordinary recipient still sees a hidden value."),
            related(primitiveDocs.equivocal, "equivocability", "Commitment equivocation", "A simulator in a security proof can create a special commitment before it knows the value it will later need to reveal. Real senders remain bound to their choices.")
          ]
        },

        /* 3·B  ZERO-KNOWLEDGE */
        {
          id: "zero_knowledge_properties",
          name: "Zero-Knowledge Proofs",
          nodes: [
            related(proofDocs.zk, "completeness_and_soundness", "Completeness and soundness", "Completeness concerns acceptance of true statements by honest participants. Soundness bounds acceptance of false statements."),
            related(primitiveDocs.sigma, "special_soundness", "Special soundness", "In a Sigma protocol, two accepting transcripts with the same first message and different challenges suffice to recover a witness in the security proof."),
            related(proofDocs.zk, "zero_knowledge", "Zero knowledge", "A verifier’s view can be simulated from the allowed information without supplying the private witness."),
            related(proofDocs.zk, "hvzk", "Honest-verifier zero knowledge", "The guarantee applies to a verifier that follows the protocol as specified."),
            related(primitiveDocs.sigma, "special_hvzk", "Special honest-verifier zero knowledge (HVZK)", "The simulator is given the challenge in advance and produces a transcript distributed like an honest conversation for that challenge. The word “special” refers to the supplied challenge."),
            related(proofDocs.zk, "knowledge_extraction", "Knowledge extraction", "A proof of knowledge specifies a theoretical extractor for the witness under stated conditions."),
            { ...definitions.zk_simulation, id: "simulation_soundness" }
          ]
        }
      ]
    },

    /*──────────────────────────────── 4. SYSTEM RESILIENCE ──────────────────────────────*/
    {
      id: "system_resilience",
      name: "System Resilience",
      nodes: [
        {
          id: "availability_and_robustness",
          name: "Availability and Robustness",
          description: "Robustness sheet now includes DoS-resistance aspects.",
          nodes: [
            related(goalDocs.availability, "availability", "Availability", "Authorized users can access a service reliably and in time. A signing service that misses every release deadline has an availability problem even if its keys stay safe."),
            related(goalDocs.liveness, "liveness", "Liveness", "A protocol eventually makes the promised progress under its stated assumptions. For example, every accepted signing request eventually receives a response. This alone sets no deadline."),
            related(trustDocs.threshold, "robustness", "Robustness", "Specify which faults a system can tolerate while still completing the operation correctly.")
          ]
        }
      ]
    }
  ]
};

export const AdversarialCapabilities = {
  id: "adversarial_capabilities",
  name: "Adversarial Capabilities and Threat Models",
  description:
    "A threat model describes what someone can observe or change, when they can make choices and what resources they have.",

  nodes: [
    /*───────────────── 1. RESOURCES ─────────────────*/
    {
      id: "resources",
      name: "Resource Bounds",
      nodes: [
        /* Time / computation */
        {
          id: "time_computation",
          name: "Time",
          nodes: [
            related(modelDocs.time, "unbounded", "Unbounded computation", "The definition sets no limit on computation time. It still specifies what information the observer receives. Perfect secrecy is an example of a guarantee framed this way."),
            related(modelDocs.time, "ppt", "Probabilistic polynomial time (PPT)", "The model allows random choices and bounds running time by a polynomial in the security parameter. This describes how the budget grows as the parameter increases."),
            related(modelDocs.quantum, "quantum", "Quantum polynomial time (QPT)", "This model permits quantum computation within a polynomial time budget. The protocol description must separately specify which inputs and outputs are classical.")
          ]
        },
        /* Memory / storage */
        {
          id: "memory_storage",
          name: "Storage",
          nodes: [
            related(modelDocs.streaming, "streaming", "Streaming access", "A streaming model specifies the number of passes over the input and the working memory available. Counting records, for instance, requires no storage of the individual records."),
            related(modelDocs.space, "poly_memory", "Polynomial space", "The memory budget grows at most polynomially with the input length. A program can reuse the same workspace for many steps, so this alone gives no polynomial time guarantee."),
            related(modelDocs.space, "unbounded_memory", "Unbounded memory", "The model places no separate cap on stored information. Time and access limits can still restrict how much information is available to store.")
          ]
        },
        /* Parallelism */
        {
          id: "parallelism",
          name: "Parallelism",
          nodes: [
            related(modelDocs.work, "sequential", "Sequential computation", "Operations are executed in sequence, as in the processing of records one at a time by a single thread."),
            related(modelDocs.work, "massively_parallel", "Parallel computation", "Independent steps can overlap. Total work counts all the steps. The longest chain of dependent steps sets a lower bound on completion time, even with many processors.")
          ]
        }
      ]
    },

    /*───────────────── 2. ACCESS and INTERACTION ─────────────────*/
    {
      id: "access_interaction",
      name: "Access and Interaction",
      nodes: [
        /* Oracle access */
        {
          id: "oracle_access",
          name: "Messages and oracle access",
          nodes: [
            related(modelDocs.known, "none", "No oracle access", "An oracle is a service that answers a specified kind of request. Without oracle access, the observer works from the information given in the model and cannot request additional answers."),
            related(modelDocs.known, "known_plaintext", "Known plaintext", "The model supplies examples of original messages paired with their ciphertexts. It does not give the observer a choice of which messages are encrypted."),
            related(proofDocs.relations, "chosen_plaintext", "Chosen-plaintext access", "A model in which encryptions of selected messages are available."),
            related(proofDocs.relations, "chosen_ciphertext", "Chosen-ciphertext access", "A model allowing decryption queries subject to the restrictions of the security definition.")
          ]
        },
        {
          id: "endpoint_state",
          name: "Endpoint state",
          nodes: [
            related(docs.mls, "state_recovery", "Endpoint state snapshot", "A snapshot represents the private state of an endpoint at one moment. Ongoing access is a separate assumption. In Messaging Layer Security, later key updates can restore privacy under the protocol’s recovery conditions.")
          ]
        },
        /* Network control */
        {
          id: "network_control",
          name: "Network Control",
          nodes: [
            related(modelDocs.network, "eavesdropper", "Passive observer (eavesdropper)", "A passive observer can see network traffic while leaving it unchanged. Even when messages are encrypted, the model may expose their lengths and timing."),
            related(modelDocs.network, "active_nonadaptive", "Active network control with fixed choices", "Active control can affect message delivery. In a non-adaptive model, the choices are fixed in advance. A test that delays every tenth message follows a fixed schedule."),
            related(modelDocs.network, "mitm", "Adaptive on-path participant (MITM)", "An on-path participant sits between communicating endpoints. In an adaptive model, later choices can depend on earlier traffic. A protocol must specify which changes to delivery it allows.")
          ]
        },
        /* Position */
        {
          id: "attacker_position",
          name: "Position and authorization",
          nodes: [
            related(modelDocs.outsider, "external", "External party (outsider)", "The designation is relative to a security boundary. A client authorised to use a public API may be external to the provider’s administrative domain."),
            related(trustDocs.insider, "insider", "Insider", "An insider has legitimate access to some part of a system. Define exactly which permissions the model grants."),
            related(modelDocs.tenancy, "colocated", "Co-located workloads", "Two services may run on the same physical host even when different accounts own them. A threat model should say which resources are shared and which isolation guarantees it assumes.")
          ]
        },
        /* Side-channel surface */
        {
          id: "side_channel_surface",
          name: "Observable side channels",
          nodes: [
            related(modelDocs.leakage, "timing_only", "Timing observations", "The model includes how long an operation takes. Specify whether this means time inside a device or the full delay seen by a remote client."),
            related(modelDocs.leakage, "physical", "Physical observations", "A hardware review may include power consumption or electromagnetic emissions among the observable outputs. The review should state which measurements are in scope."),
          ]
        }
      ]
    },

    /*───────────────── 3. ADAPTIVITY ─────────────────*/
    {
      id: "adaptivity",
      name: "Knowledge and Adaptivity",
      nodes: [
        {
          id: "corruption",
          name: "Corruption Model",
          nodes: [
            related(trustDocs.mpc, "static_corruption", "Static corruption", "The set of compromised parties is fixed before the protocol begins."),
            related(trustDocs.mpc, "adaptive_corruption", "Adaptive corruption", "The model permits the choice of compromised parties to change during a protocol.")
          ]
        },
        {
          id: "query_model",
          name: "Query Model",
          nodes: [
            related(proofDocs.relations, "non_adaptive_queries", "Non-adaptive queries", "The model fixes the requests before their responses are available."),
            related(proofDocs.relations, "adaptive_queries", "Adaptive queries", "Later requests can depend on responses to earlier ones.")
          ]
        },
        {
          id: "identity_targeting",
          name: "When is the target identity chosen?",
          showDescription: true,
          description: "Older guides used the label “Universal Target” here. Check the experiment’s timing rules to distinguish a target chosen in advance from one selected later.",
          nodes: [
            related(proofDocs.course, "selective", "Selective target identity", "In a selective identity model for identity-based encryption, the challenge identity is fixed before the public parameters are available."),
            related(proofDocs.course, "adaptive_identity", "Adaptive target identity", "In an adaptive identity model, the challenge identity can be chosen after the public parameters are available, subject to the rules of the experiment. This describes when the choice is made.")
          ]
        }
      ]
    },

    /*───────────────── 4. BUNDLED MODEL FAMILIES ─────────────────*/
    {
      id: "frameworks",
      name: "Named Models",
      description: "These frameworks make different choices about what the participants and observers can do.",
      nodes: [
        related(proofDocs.joy, "shannon", "Shannon secrecy and the one-time pad", "A one-time pad uses uniformly random, independent key material as long as the message and uses it once."),
        related(modelDocs.symbolic, "dolev_yao", "Dolev–Yao model", "A symbolic model represents messages as expressions. Rules describe how participants can combine or interpret them. A proof covers the modeled rules, so implementation timing needs separate treatment."),
        related(proofDocs.uc, "uc_model", "Universal composability", "A framework for comparing a protocol to an ideal service in an environment that can also use other protocols.")
      ]
    }
  ]
};







export const ProofModelsAndTechniques = {
  id: "proof_models",
  name: "Proof Models and Techniques",
  nodes: [
    {
      id: "proof_techniques", name: "Following a proof",
      nodes: [
        related(proofDocs.games, "sequence_of_games", "Sequence of games", "Write the real experiment first and the target experiment last. Justify each change in between and account for its effect on the event being measured."),
        related(proofDocs.joy, "hybrid_arguments", "Hybrid argument", "Use intermediate distributions to compare two endpoints. For example, a proof might change one component of a record at a time."),
        related(proofDocs.fork, "forking_lemma", "Forking lemma", "A probability lemma used in some signature proofs to reason about related executions. Its applicability depends on the proof model."),
      ],
    },
    {
      id: "reduction_styles", name: "How a reduction uses a program",
      nodes: [
        related(proofDocs.course, "reduction_to_hardness", "Conditional security reduction", "A reduction connects a security claim to an explicit assumption. Read the assumptions separately from the conclusion and check the resources in the statement."),
        related(proofDocs.box, "black_box", "Black-box reduction", "The proof uses another program by calling its interface and observing its responses."),
        related(proofDocs.box, "non_black_box", "Non-black-box reasoning", "The proof may also use the description of a program, such as its code. This is a distinction about access in the proof."),
      ],
    },
    {
      id: "proof_bounds", name: "Reading a security bound",
      nodes: [
        related(proofDocs.bounds, "concrete_bound", "Concrete security", "A concrete statement gives a bound in terms of specific resources such as time, message counts and query limits."),
        related(proofDocs.joy, "asymptotic_bound", "Asymptotic security", "An asymptotic statement describes how a quantity behaves as a security parameter grows. Negligible means eventually smaller than every inverse polynomial."),
        related(proofDocs.bounds, "tight_reduction", "Tight reduction", "A tight reduction preserves resources and success probability closely. Check which parameters the comparison holds fixed."),
        related(proofDocs.bounds, "loose_reduction", "Loose reduction", "A larger loss makes the resulting bound less informative. This describes the proof and does not by itself establish a flaw in the system."),
      ],
    },
    {
      id: "idealized_models", name: "Models and setup assumptions",
      nodes: [
        related(proofDocs.course, "random_oracle", "Random oracle model (ROM)", "All parties can query the same ideal random function. Repeating an input gives the same answer. The theorem is conditional on that idealization."),
        related(proofDocs.course, "generic_group", "Generic group model", "The model represents group elements with opaque labels. Participants interact through specified operations on those labels."),
        related(proofDocs.course, "ideal_cipher_model", "Ideal cipher model", "Each key selects an independent random permutation. The model gives access to forward and inverse operations."),
        related(trustDocs.setup, "crs_model", "Common reference string (CRS)", "Participants share a public string sampled by a specified setup procedure. The proof states what parties can know about its generation."),
        related(proofDocs.agm, "algebraic_group_model", "Algebraic group model", "Programs that output group elements must supply representations in terms of group elements they received. This is a restriction on the modeled programs."),
      ],
    },
    {
      id: "simulation_frameworks", name: "Simulation and extraction",
      nodes: [
        related(proofDocs.zk, "zero_knowledge_simulation", "Zero-knowledge simulation", "A simulator reproduces what the verifier sees using the allowed information, without being given the private witness."),
        related(proofDocs.uc, "simulatability", "Real and ideal executions", "Compare the real protocol with an ideal service and a simulator. List the information the ideal service reveals before interpreting the claim."),
        related(proofDocs.extraction, "straight_line_extractor", "Straight-line extractor", "An extractor that works without restarting an earlier point in the prover’s execution. Its access is specified by the definition."),
        related(proofDocs.extraction, "rewinding", "Rewinding in a proof", "A proof may give a simulator access to an earlier state of a modeled computation. A live conversation does not automatically provide that access."),
        related(proofDocs.extraction, "rewinding_extractor", "Rewinding extractor", "An extractor may rely on revisiting earlier states in a formal proof of knowledge. The model determines whether that is allowed."),
      ],
    },
    {
      id: "composability_models", name: "Composing protocols",
      nodes: [
        related(proofDocs.uc, "uc_model", "Universal composition theorem", "A subprotocol can replace an ideal service in a larger protocol when the theorem’s emulation and composition conditions hold."),
        related(proofDocs.guc, "guc_model", "Global setup in GUC", "Check whether outside protocols can also use the setup resource. A private instance and an externally shared instance give different environments."),
        related(proofDocs.joint, "juc_model", "Joint state composition (JUC)", "Multiple sessions may share state such as a long-lived key. A joint-state theorem specifies when such sharing preserves the desired guarantees."),
      ],
    },
  ],
};

export const KeyManagementEntropy = {
  id: "key_management_entropy",
  name: "Key Management",
  description: "Generate, protect and rotate keys using secure randomness and trusted storage.",
  nodes: [
    {
      id: "key_randomness",
      name: "Entropy and randomness",
      nodes: [entropy, randomBits],
    },
    {
      id: "key_wrapping",
      name: "Key-Wrapping Algorithms",
      nodes: [
        related(wrapping, "aes_kw", "AES-KW", "A method for wrapping key material that meets the input length requirements of AES Key Wrap."),
        related(wrapping, "aes_kwp", "AES-KWP", "AES Key Wrap with Padding supports key material whose length is not a multiple of eight bytes."),
        related(modeSpec.transport, "rsa_wrap", "RSA key transport", "A sender protects key material for the recipient using an RSA public key. Check the exact transport scheme and its parameters."),
      ],
    },
    {
      id: "secret_storage",
      name: "Key storage and protected execution",
      nodes: [
        related(trustDocs.hardware, "hsm", "Hardware security module (HSM)", "A hardware module can hold keys and perform operations within its boundary. A managed key service may use one internally."),
        related(algorithmDocs.tpm, "tpm", "Trusted Platform Module (TPM)", "A platform component that can protect keys and associate their use with measured device state."),
        related(algorithmDocs.enclave, "secure_enclave", "Apple Secure Enclave", "An isolated subsystem on supported Apple devices that performs protected operations and manages sensitive key material."),
        trustDocs.sgx,
        trustDocs.keychain,
        trustDocs.dpapi,
        related(trustDocs.device, "os_keystore", "Operating system keystores", "An application can refer to a key by an alias and ask the platform to use it. Android Keystore is one example. Hardware support varies."),
      ],
    },
    {
      id: "key_rotation",
      name: "Rotation and Revocation",
      nodes: [
        related(lifecycle, "automated_rotation", "Automated key rotation", "A scheduled process changes the key used for new operations. Existing records may still depend on older keys."),
        related(lifecycle, "manual_rotation", "Manual key rotation", "An operator coordinates the new key, updates consumers and checks whether older protected records still need the old key."),
        related(algorithmDocs.ocsp, "revocation_lists", "Certificate status (CRLs and OCSP)", "A certificate revocation list publishes revoked certificates. OCSP lets a client request status for particular certificates. Check how current the information is."),
        related(lifecycle, "key_expiry", "Key expiry policies", "A cryptoperiod limits when a key may serve a particular purpose. A key retired from signing may still be needed for verification."),
      ],
    },
  ],
};


export const SideChannelProtections = {
  id: "side_channel_protections",
  name: "Side-Channel Resilience and Fault Detection",
  description: "Defensive coding and hardened libraries against timing, power, and fault-based attacks.",
  nodes: [
    {
      id: "timing_attacks",
      name: "Timing Attack Defenses",
      nodes: [
        related(algorithmDocs.bear, "constant_time_ops", "Constant-time primitives", "Implementations aim to keep execution behavior independent of secret values. The hardware, compiler and surrounding code matter."),
        related(algorithmDocs.memcmp, "ct_memcmp", "Constant-time comparison (CRYPTO_memcmp)", "OpenSSL compares equal-length buffers in time that depends on their length. Zero means equal. A nonzero result gives no ordering."),
        related(algorithmDocs.bear, "avoid_branching", "Secret-independent control flow", "Defensive implementations avoid branching and selecting memory addresses based on secret data."),
      ],
    },
    {
      id: "masking_defenses",
      name: "Masking and Blinding Techniques",
      nodes: [
        implementation("blinding", "blinding"),
        toolDocs.eccRandomization,
        implementation("masking", "secret_sharing_masks"),
      ],
    },
    {
      id: "fault_attack_defense",
      name: "Fault detection and integrity",
      nodes: [
        implementation("recheck", "redundant_checks"),
        implementation("checksum", "checksum_integrity"),
      ],
    },
    {
      id: "hardened_libraries",
      name: "Implementation resources",
      nodes: [
        toolDocs.libsodium,
        related(algorithmDocs.bear, "bearssl", "BearSSL", "The project documents how it approaches constant-time implementation. Review the guarantees of the particular routine."),
        { ...toolDocs.fiat, id: "fiat_crypto" },
      ],
    },
  ],
};
