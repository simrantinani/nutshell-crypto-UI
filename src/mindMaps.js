import { proofDocs, aead, toolDocs, trustDocs, lifecycle, docs, x25519, ed25519, rsaSchemes, dss, stateful, lms, chacha, gcmSiv, rc4Policy, hqcSelection, entropy, randomBits, cms, sha256, hmac, aes, mlkem, mldsa, slhdsa, ascon, hkdf, tls13, hybridTls, mlkemTls, mlkemIke, argon2 } from "./references.js";

// Preserve each map's node ID while sharing its source and review date.
function related(record, id, name, description, status) {
  const { reference, source, reviewed } = record;
  return { id, name, description, status, reference, source, reviewed, nodes: [] };
}

const rc4 = related(rc4Policy, "rc4", "RC4", rc4Policy.description, "legacy");
const hqc = related(hqcSelection, "hqc", "HQC (Hamming Quasi-Cyclic)", hqcSelection.description);
const chacha20 = related(chacha, "chacha20", "ChaCha20", "A stream cipher that encrypts data. The ChaCha20-Poly1305 construction also authenticates it.");
const rsaPss = related(rsaSchemes, "rsa_pss", "RSA-PSS", "An RSA signature scheme. The verifier checks a signature with the public key.");
const legacyKyber = "A submission-era name. See FIPS 203 for the standardized ML-KEM parameter sets.";
const mlkemParameters = ["512", "768", "1024"].map(size =>
  related(mlkem, "mlkem" + size, "ML-KEM-" + size, "One of the three parameter sets in FIPS 203. The number identifies a parameter set, not a key length in bits.")
);

const tripleDes = {
  id: "3des",
  name: "3DES",
  status: "legacy",
  description: "NIST disallows new protection with 3DES. For previously protected data it permits decryption, key unwrapping and MAC verification.",
  reference: "NIST withdrawal notice",
  source: "https://csrc.nist.gov/news/2023/nist-to-withdraw-sp-800-67-rev-2",
  nodes: [],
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
            { id: "camellia", name: "Camellia", nodes: [] },
            { id: "twofish", name: "Twofish", nodes: [] },
            { id: "seed", name: "SEED", nodes: [] },
            { id: "sm4", name: "SM4", nodes: [] },
            { id: "aria", name: "ARIA", nodes: [] },
            { id: "serpent", name: "Serpent", nodes: [] },
            { id: "kasumi", name: "KASUMI", nodes: [], status: "legacy" },
            {
              id: "block_legacy",
              name: "Legacy",
              nodes: [
                tripleDes,
                { id: "blowfish", name: "Blowfish", status: "legacy", nodes: [] },
                { id: "rc5", name: "RC5", status: "legacy", nodes: [] },
                { id: "rc6", name: "RC6", status: "legacy", nodes: [] },
                { id: "des", name: "DES", status: "legacy", nodes: [] }
              ]
            }
          ]
        },
        {
          id: "stream",
          name: "Stream Ciphers",
          nodes: [
            chacha20,
            { id: "salsa20", name: "Salsa20", nodes: [] },
            { id: "hc128", name: "HC-128", nodes: [] },
            { id: "hc256", name: "HC-256", nodes: [] },
            { id: "rabbit", name: "Rabbit", nodes: [] },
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
            { id: "cmac", name: "CMAC", nodes: [] },
            { id: "gmac", name: "GMAC", nodes: [] },
            { id: "poly1305", name: "Poly1305", nodes: [] },
            { id: "siphash", name: "SipHash", nodes: [] },
            { id: "cbcmac", name: "CBC-MAC", nodes: [] },
            { id: "xcbcmac", name: "XCBC-MAC", nodes: [] },
            { id: "umac", name: "UMAC", nodes: [] },
            { id: "vmac", name: "VMAC", nodes: [] }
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
            { id: "sha1", name: "SHA-1", status: "legacy" },
            { id: "sha224", name: "SHA-224" },
            sha256,
            { id: "sha384", name: "SHA-384" },
            { id: "sha512", name: "SHA-512" },
            { id: "sha3", name: "SHA-3 (Keccak)" }
          ]
        },
        {
          id: "blake_family",
          name: "BLAKE Family",
          nodes: [
            { id: "blake2", name: "BLAKE2" },
            { id: "blake3", name: "BLAKE3" }
          ]
        },
        {
          id: "ripemd_family",
          name: "RIPEMD Family",
          nodes: [
            { id: "ripemd160", name: "RIPEMD-160" }
          ]
        },
        { id: "whirlpool", name: "Whirlpool", nodes: [] }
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
                { id: "rsa", name: "RSA", nodes: [] },
                { id: "rabin", name: "Rabin", nodes: [] },
                { id: "elgamal_enc", name: "ElGamal", nodes: [] }
              ]
            },
            {
              id: "postquantum_kem",
              name: "Post-Quantum",
              nodes: [
                mlkem,
                related(mlkem, "kyber", "Kyber", legacyKyber, "legacy"),
                { id: "frodokem", name: "FrodoKEM", nodes: [] },
                { id: "ntru", name: "NTRU", nodes: [] },
                hqc,
                { id: "ntruprime", name: "NTRU Prime", nodes: [] },
                { id: "mceliece", name: "McEliece", nodes: [] }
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
                { id: "ecdsa", name: "ECDSA", nodes: [] },
                { ...ed25519, id: "eddsa", name: "EdDSA (Ed25519)" }
              ]
            },
            {
              id: "postquantum_sig",
              name: "Post-Quantum",
              nodes: [
                mldsa,
                { id: "dilithium", name: "Dilithium", nodes: [] },
                { id: "falcon", name: "Falcon", nodes: [] },
                slhdsa,
                { id: "sphincs", name: "SPHINCS+", nodes: [] },
                { id: "rainbow", name: "Rainbow", status: "legacy", nodes: [] },
                { id: "picnic", name: "Picnic", status: "research", nodes: [] }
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
        { id: "dh", name: "Diffie-Hellman (DH)", nodes: [] },
        { id: "ecdh", name: "Elliptic Curve Diffie-Hellman (ECDH)", nodes: [] },
      ]
    },
    {
      id: "postquantum_kex",
      name: "Post-Quantum",
      nodes: [
        { id: "newhope", name: "NewHope", nodes: [] },
        { id: "frodo", name: "Frodo KEX", nodes: [] },
        { id: "csidh", name: "CSIDH", status: "research", nodes: [] },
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
          name: "DRBGs",
          nodes: [
            { id: "ctr_drbg", name: "CTR_DRBG (AES)", nodes: [] },
            { id: "hash_drbg", name: "Hash_DRBG (SHA-2)", nodes: [] },
            { id: "hmac_drbg", name: "HMAC_DRBG", nodes: [] },
            { id: "chacha20_drbg", name: "ChaCha20-DRBG", nodes: [] },
            { id: "fortuna", name: "Fortuna", nodes: [] },
            { id: "yarrow", name: "Yarrow", nodes: [] },
            { id: "dual_ec_drbg", name: "Dual_EC_DRBG", status: "legacy", nodes: [] }
          ]
        },
        {
          id: "kdf",
          name: "KDFs",
          nodes: [
            { id: "pbkdf2", name: "PBKDF2", nodes: [] },
            { id: "scrypt", name: "scrypt", nodes: [] },
            hkdf,
            argon2,
            { id: "blake3kdf", name: "BLAKE3 KDF", nodes: [] }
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
        { id: "pedersen", name: "Pedersen" },
        { id: "hash_commit", name: "Hash-based" },
        { id: "elgamal_commit", name: "ElGamal-style" },
        { id: "rsa_commit", name: "RSA-based" },
        { id: "kzg", name: "KZG Polynomial" },
        { id: "fri", name: "FRI (STARK-style)" },
        { id: "bulletproofs", name: "Bulletproofs" }
      ]
    },
    {
      id: "zk",
      name: "Zero-Knowledge Proofs",
      description: "Protocols to prove knowledge without revealing the witness.",
      nodes: [
        { id: "zk_snarks", name: "zk-SNARKs" },
        { id: "zk_starks", name: "zk-STARKs" },
        { id: "zk_sigma", name: "Sigma Protocols" },
        { id: "zk_aoek", name: "Arguments of Knowledge" }
      ]
    },
    {
      id: "oblivious_transfer",
      name: "Oblivious Transfer",
      nodes: [
        { id: "ot_1of2", name: "1-out-of-2 OT " },
        { id: "ot_extension", name: "OT Extension" },
        { id: "ot_flexible", name: "Flexible OT" }
      ]
    },
    {
      id: "secret_sharing",
      name: "Secret Sharing",
      description: "Distribute a secret so it can only be reconstructed by a qualified set.",
      nodes: [
        { id: "shamir", name: "Shamir's Secret Sharing" },
        { id: "ramp", name: "Ramp Schemes" },
        { id: "vss", name: "Verifiable Secret Sharing" }
      ]
    },
    {
      id: "vdfs",
      name: "Verifiable Delay Functions (VDFs)",
      description: "Functions requiring time to evaluate but are quickly verifiable.",
      nodes: [
        { id: "vdf_rsa", name: "RSA-based" },
        { id: "vdf_isogeny", name: "Isogeny-based" }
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
            { id: "rsa_kem", name: "RSA-KEM", nodes: [] },
            related(rsaSchemes, "plain_rsa", "Textbook RSA", "A mathematical primitive without an encryption encoding. Do not use it to encrypt messages.", "caution"),
          ],
        },
        {
          id: "other_classical",
          name: "Other classical schemes",
          nodes: [
            { id: "rabin", name: "Rabin encryption", nodes: [] },
            { id: "elgamal", name: "ElGamal", nodes: [] },
          ],
        },
        {
          id: "ec_based",
          name: "Elliptic Curve-based",
          nodes: [
            { id: "ecies", name: "ECIES", nodes: [] },
            { id: "ecies_curve25519", name: "ECIES (Curve25519 variant)", nodes: [] },
            { id: "ec_elgamal", name: "EC-ElGamal", nodes: [] },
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
                { id: "lwepke", name: "LWE PKE", nodes: [] },
                { id: "frodo", name: "FrodoKEM", nodes: [] },
                { id: "newhope", name: "NewHope", nodes: [] },
              ],
            },
            {
              id: "svp_based",
              name: "NTRU and LWR families",
              nodes: [
                { id: "ntru", name: "NTRUEncrypt", nodes: [] },
                { id: "ntruprime", name: "NTRU Prime", nodes: [] },
                { id: "saber", name: "Saber", nodes: [] },
              ],
            },
          ],
        },
        {
          id: "code_based",
          name: "Code-based",
          nodes: [
            hqc,
            { id: "mceliece", name: "McEliece", nodes: [] },
            { id: "bike", name: "BIKE", nodes: [] },
          ],
        },
        {
          id: "isogeny_based",
          name: "Isogeny-based",
          nodes: [
            { id: "sike", name: "SIKE", status: "broken", nodes: [] },
          ],
        },
        {
          id: "hfe_based",
          name: "HFE-based (Multivariate)",
          nodes: [
            { id: "hfe", name: "HFE", nodes: [] },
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
      id: "ffdhe",
      name: "Finite Field DH",
      nodes: [
        { id: "dh", name: "Diffie-Hellman (DH)", nodes: [] },
        { id: "bd", name: "Burmester–Desmedt (BD)", nodes: [] },
        { id: "x942", name: "X9.42-DH", nodes: [] },
      ],
    },
    {
      id: "ecdhe",
      name: "Elliptic Curve DH",
      nodes: [
        { id: "ecdh", name: "Elliptic Curve Diffie-Hellman (ECDH)", nodes: [] },
        { id: "ecdh_p256", name: "Elliptic Curve Diffie-Hellman (P-256)", nodes: [] },
        { id: "ecdh_koblitz", name: "ECDH-Koblitz", nodes: [] },
        x25519,
        { id: "x9_63", name: "X9.63-ECDH", nodes: [] },
        { id: "curve1174", name: "ECDH over Curve1174", nodes: [] },
        { id: "brainpool", name: "ECDH-Brainpool", nodes: [] },
        { id: "curve3617", name: "ECDH over Curve3617", nodes: [] },
        related(x25519, "x448", "X448", "A second Diffie–Hellman function defined by RFC 7748."),
        { id: "hmqv", name: "HMQV", nodes: [] },
        { id: "fhmqv", name: "FHMQV", nodes: [] },
      ],
    },
    {
      id: "isogeny",
      name: "Isogeny-based",
      nodes: [
        { id: "sidh", name: "SIDH", status: "broken", nodes: [] },
        { id: "csidh", name: "CSIDH", status: "research", nodes: [] },
        { id: "bsidh", name: "B-SIDH", nodes: [] },
        { id: "sidw", name: "SIDW (Supersingular Isogeny Walks)", nodes: [] },
        { id: "csurf", name: "CSURF-DH", nodes: [] },
        { id: "tacke", name: "TACKE", nodes: [] },
      ],
    },
    {
      id: "lattice",
      name: "Lattice-based",
      nodes: [
        { id: "newhope", name: "NewHope", nodes: [] },
        { id: "rlwe_dh", name: "RLWE-DH (NewHope)", nodes: [] },
      ],
    },
    {
      id: "algebraic",
      name: "Algebraic",
      nodes: [
        { id: "aedh", name: "Algebraic Eraser DH (AE-DH)", nodes: [] },
      ],
    },
    {
      id: "other",
      name: "Other proposals",
      nodes: [
        { id: "titanium", name: "Titanium-DH", nodes: [] },
        { id: "threebears", name: "ThreeBears-KE", nodes: [] },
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
        { id: "rsa_pkcs1", name: "RSA-PKCS#1 v1.5", nodes: [] },
        { id: "rsa_fdh", name: "RSA-FDH", nodes: [] },
        { id: "blind_rsa", name: "Blind RSA", nodes: [] },
      ],
    },
    {
      id: "ecc_dsa",
      name: "DSA and ECC-based",
      nodes: [
        related(dss, "dsa", "DSA", "Under FIPS 186-5, DSA is retained only to verify existing signatures.", "legacy"),
        { id: "ecdsa", name: "ECDSA", nodes: [] },
        ed25519,
        related(ed25519, "ed448", "Ed448", "An EdDSA signature scheme specified alongside Ed25519."),
      ],
    },
    {
      id: "lattice_based",
      name: "Lattice-based",
      nodes: [
        mldsa,
        { id: "qtesla", name: "qTESLA", status: "research", nodes: [] },
        { id: "dilithium", name: "Dilithium", nodes: [] },
        { id: "falcon", name: "Falcon", nodes: [] },
      ],
    },
    {
      id: "hash_based",
      name: "Hash-based",
      nodes: [
        slhdsa,
        { id: "sphincs_plus", name: "SPHINCS+", nodes: [] },
        { id: "sphincs_haraka", name: "SPHINCS+ (Haraka)", nodes: [] },
        related(stateful, "xmss", "XMSS", "A stateful hash-based signature scheme. Its multi-tree variant is XMSSMT."),
        related(stateful, "xmssmt", "XMSSMT", "The multi-tree form of XMSS."),
        lms,
        related(lms, "hss_hierarchical", "HSS (Hierarchical Signature System)", "HSS organizes LMS trees into a hierarchy. XMSSMT belongs to the separate XMSS family."),
        related(lms, "lm_ots", "LM-OTS", "The one-time signature scheme used in LMS."),
        { id: "merkle_orig", name: "Merkle Signature Scheme (original)", nodes: [] },
      ],
    },
    {
      id: "multivariate_based",
      name: "Multivariate signatures",
      nodes: [
        { id: "rainbow", name: "Rainbow", status: "legacy", nodes: [] },
        { id: "gemss", name: "GeMSS", status: "research", nodes: [] },
        { id: "mqdss", name: "MQDSS", status: "research", nodes: [] },
        { id: "hfev", name: "HFEv- family", status: "research", nodes: [] },
        { id: "quartz", name: "Quartz", status: "legacy", nodes: [] },
      ],
    },
    {
      id: "other_sig",
      name: "MPC-in-the-head signatures",
      nodes: [{ id: "picnic", name: "Picnic", status: "research", nodes: [] }],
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
        { id: "ecb", name: "ECB", description: "Electronic Codebook – deterministic, not semantically secure.", status: "legacy", nodes: [] },
        { id: "cbc", name: "CBC", description: "Cipher Block Chaining – requires unpredictable IV; malleable.", status: "legacy", nodes: [] },
        { id: "pcbc", name: "PCBC", description: "Propagating CBC – obsolete variant of CBC with added error propagation.", status: "legacy", nodes: [] },
        { id: "cfb", name: "CFB", description: "Cipher Feedback – turns block cipher into self-synchronizing stream cipher.", status: "legacy", nodes: [] },
        { id: "ofb", name: "OFB", description: "Output Feedback – converts block cipher into synchronous stream cipher.", status: "legacy", nodes: [] },
        { id: "ctr", name: "CTR", description: "Counter Mode – parallelizable stream-mode; requires unique nonce.", status: "recommended", nodes: [] }
      ]
    },

    /*──────────────────────────── 2. AUTHENTICATED ENCRYPTION MODES ─────────────────────*/
    {
      id: "authenticated_encryption",
      name: "Authenticated Encryption (AEAD)",
      description: "Encryption modes that combine confidentiality and integrity.",
      nodes: [
        { id: "gcm", name: "GCM", description: "Galois/Counter Mode – widely used AEAD mode; efficient, parallelizable.", status: "recommended", nodes: [] },
        { id: "ccm", name: "CCM", description: "Counter with CBC-MAC – NIST AEAD mode for constrained devices.", status: "recommended", nodes: [] },
        { id: "eax", name: "EAX", description: "EAX combines encryption and authentication. Use a unique nonce for each encryption under a key.", status: "recommended", nodes: [] },
        { id: "cwc", name: "CWC", description: "Carter-Wegman + Counter Mode – AEAD similar to GCM but less common.", status: "legacy", nodes: [] },
        { id: "ocb", name: "OCB", description: "Offset Codebook Mode – efficient AEAD, but patented.", status: "patented", nodes: [] },
        { id: "aez", name: "AEZ", description: "Authenticated Encryption with Associated Data – flexible but complex.", status: "research", nodes: [] }
      ]
    },

    /*──────────────────────────── 3. DETERMINISTIC AEAD MODES ───────────────────────────*/
    {
      id: "deterministic_aead",
      name: "SIV-based schemes",
      description: "Nonce misuse-resistant AEAD (SIV-style construction).",
      nodes: [
        { id: "siv", name: "SIV", description: "Synthetic IV. Repeated inputs can reveal equality.", status: "recommended", nodes: [] },
        { id: "gcm_siv", name: "GCM-SIV", description: "AES-GCM-SIV limits the impact of accidental nonce reuse. Repeated inputs can still reveal equality.", status: "recommended", nodes: [] },
        { id: "hs1_siv", name: "HS1-SIV", description: "High-speed SIV AEAD using Poly1305 & universal hashing.", status: "research", nodes: [] }
      ]
    },

    /*──────────────────────────── 4. TWEAKABLE MODES ─────────────────────────────────────*/
    {
      id: "tweakable_encryption",
      name: "Tweakable",
      description: "Modes designed to support tweaks – used in disk and format-preserving encryption.",
      nodes: [
        { id: "xts", name: "XTS", description: "XEX-based Tweakable Block Cipher with ciphertext stealing – NIST-approved for disk encryption.", status: "recommended", nodes: [] },
        { id: "lrw", name: "LRW", description: "Liskov-Rivest-Wagner tweakable mode – precursor to XTS.", status: "legacy", nodes: [] },
        { id: "xex", name: "XEX", description: "XOR-Encrypt-XOR core tweakable construction; theoretical basis for XTS.", status: "research", nodes: [] }
      ]
    },

    /*──────────────────────────── 5. SPONGE / PERMUTATION AEAD ─────────────────────────*/
    {
      id: "sponge_based_aead",
      name: "Sponge-Based AEAD",
      description: "Lightweight AEAD schemes built on sponge or permutation constructions.",
      nodes: [
        ascon,
        { id: "ascon_128a", name: "Ascon-128a", nodes: [] },
        { id: "xoodyak", name: "Xoodyak AEAD", description: "Sponge-based AEAD with low memory footprint.", status: "recommended", nodes: [] },
        { id: "drygascon", name: "DryGASCON", description: "Sponge AEAD with strong side-channel resistance.", status: "research", nodes: [] }
      ]
    },

    /*──────────────────────────── 6. EXPERIMENTAL / PATENTED MODES ─────────────────────*/
    {
      id: "experimental_misc",
      name: "Experimental",
      description: "Modes that are patented, experimental, or no longer recommended.",
      nodes: [
        { id: "hbsh", name: "HBSH", description: "Hash-then-block cipher hybrid; experimental wide-block construction.", status: "research", nodes: [] }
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
        {
          id: "pkcs7",
          name: "PKCS#7",
          description: "Append N bytes, each with the value N. An aligned input receives a full block of padding.",
          source: cms.source, reference: cms.reference,
          spec: "RFC 5652 §6.3",
          nodes: []
        },
        {
          id: "pkcs5",
          name: "PKCS#5",
          description: "Historical 8-byte-block subset of PKCS#7.",
          spec: "RFC 8018 §6.2",
          nodes: []
        },
        {
          id: "ansi_x923",
          name: "ANSI X.923",
          description: "Zero bytes + single length byte at the end.",
          spec: "ANSI X9.23-1998 §6.3.3",
          nodes: []
        },
        {
          id: "iso10126",
          name: "ISO/IEC 10126",
          description: "Random bytes + final length byte (withdrawn).",
          spec: "ISO/IEC 10126-2:1990",
          nodes: []
        },
        {
          id: "iso_7816_4",
          name: "Bit Padding",
          description: "0x80 byte followed by zeros.",
          spec: "ISO/IEC 7816-4 §5.2.2",
          nodes: []
        },
        {
          id: "zero_padding",
          name: "Zero Padding",
          description: "Trailing zero bytes are ambiguous unless the original length is known.",
          nodes: []
        },
        {
          id: "tbc_padding",
          name: "TBC",
          description: "Pads with 0x00 or 0xFF depending on last plaintext bit.",
          spec: "ISO/IEC 10116 §5.1",
          nodes: []
        }
      ]
    },

    /*──────────────── 2.2  PUBLIC-KEY ENCRYPTION PADDING (RSA/ECIES) ─────*/
    {
      id: "public_key_padding",
      name: "Public-Key Encryption Padding",
      description: "Message encodings used in RSA encryption schemes.",
      nodes: [
        {
          id: "pkcs1_v15_enc",
          name: "PKCS#1 v1.5 (Encryption)",
          description: "Fixed-format padding used in early TLS; vulnerable to Bleichenbacher oracle if not checked carefully.",
          spec: "RFC 8017 §7.2",
          nodes: []
        },
        {
          id: "oaep_family",
          name: "OAEP Family",
          description: "Optimal Asymmetric Encryption Padding variants.",
          spec: "RFC 8017 §7.1",
          nodes: [
            {
              id: "oaep_sha1",
              name: "OAEP (SHA-1)",
              description: "Original OAEP with SHA-1.",
              nodes: []
            },
            {
              id: "oaep_sha256",
              name: "OAEP (SHA-256)",
              description: "OAEP using SHA-256 + MGF1.",
              nodes: []
            }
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
            {
              id: "emsa_pkcs1_v15",
              name: "EMSA-PKCS1-v1_5",
              description: "Digest-info ASN.1 wrapped in deterministic padding.",
              spec: "RFC 8017 §9.2",
              nodes: []
            },
            {
              id: "emsa_pss",
              name: "EMSA-PSS",
              description: "Probabilistic Signature Scheme with salt & MGF1.",
              spec: "RFC 8017 §9.1",
              nodes: []
            }
          ]
        },
        {
          id: "ecdsa_encodings",
          name: "ECDSA Encodings",
          description: "Output formats for elliptic curve digital signatures.",
          nodes: [
            {
              id: "ecdsa_der",
              name: "ECDSA (DER)",
              description: "A DER-encoded ASN.1 sequence containing two INTEGER values, r and s.",
              spec: "RFC 5759",
              nodes: []
            },
            {
              id: "ecdsa_raw",
              name: "ECDSA (IEEE-P1363 Raw)",
              description: "Plain concatenation r‖s, fixed-width.",
              spec: "IEEE P1363-2000 §5.2.3",
              nodes: []
            }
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
        {
          id: "iso9797_method1",
          name: "ISO 9797-1 Method 1",
          description: "Append zero bits to reach a block boundary. An empty input gets one zero block.",
          spec: "ISO/IEC 9797-1:2011 §6.3.2",
          nodes: []
        },
        {
          id: "iso9797_method2",
          name: "ISO 9797-1 Method 2",
          description: "Append one bit set to 1, then enough zero bits to reach a block boundary.",
          spec: "ISO/IEC 9797-1:2011 §6.3.3",
          nodes: []
        },
        {
          id: "iso9797_method3",
          name: "ISO 9797-1 Method 3",
          description: "Prefix a block encoding the original bit length and zero-pad the data to a block boundary. Empty data gets one zero block after the length block.",
          spec: "ISO/IEC 9797-1:2011 §6.3.4",
          nodes: []
        },
        {
          id: "merkle_damgard",
          name: "Merkle–Damgård Padding",
          description: "SHA-256 and SHA-512 append a 1 bit, zeros and the original bit length. The length field occupies 64 and 128 bits respectively.",
          spec: "FIPS 180-4 §5.1",
          nodes: []
        },
        {
          id: "pad101",
          name: "pad10*1 (Keccak)",
          description: "Keccak multi-rate padding appends a 1 bit, zero or more 0 bits and a final 1 bit. Domain separation uses separate suffixes.",
          spec: "FIPS 202 §5.1",
          nodes: []
        }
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
        { id: "aes_gcm", name: "AES-GCM", nodes: [] },
        { ...gcmSiv, id: "aes_gcm_siv" },
        { id: "aes_ccm", name: "AES-CCM", nodes: [] },
        { id: "aes_ctr", name: "AES-CTR", nodes: [] },
        { id: "aes_cbc", name: "AES-CBC", nodes: [] },
        { id: "aes_ecb", name: "AES-ECB", status: "legacy", nodes: [] },
        { id: "aes_xts", name: "AES-XTS", nodes: [] },
        { id: "aes_ocb", name: "AES-OCB", nodes: [] },
        { id: "aes_cfb", name: "AES-CFB", nodes: [] },
        { id: "aes_ofb", name: "AES-OFB", nodes: [] },
        { id: "aes_siv", name: "AES-SIV", nodes: [] },
        { id: "aes_eax", name: "AES-EAX", nodes: [] },
      ],
    },
    {
      id: "camellia",
      name: "Camellia-based",
      nodes: [
        { id: "camellia_ctr", name: "Camellia-CTR", nodes: [] },
        { id: "camellia_cbc", name: "Camellia-CBC", nodes: [] },
      ],
    },
    {
      id: "aria",
      name: "ARIA-based",
      nodes: [
        { id: "aria_ccm", name: "ARIA-CCM", nodes: [] },
        { id: "aria_gcm", name: "ARIA-GCM", nodes: [] },
        { id: "aria_eax", name: "ARIA-EAX", nodes: [] },
      ],
    },
    {
      id: "lightweight",
      name: "Lightweight",
      nodes: [
        { id: "present_ctr", name: "PRESENT-CTR", nodes: [] },
        { id: "gift_cbc", name: "GIFT-CBC", nodes: [] },
        { id: "prince_eax", name: "PRINCE-EAX", nodes: [] },
        { id: "simeck_ofb", name: "Simeck-OFB", nodes: [] },
        { id: "skinny_siv", name: "SKINNY-SIV", nodes: [] },
        { id: "lblock_ctr", name: "LBlock-CTR", nodes: [] },
      ],
    },
    {
      id: "modern_others",
      name: "Modern Others",
      nodes: [
        { id: "sm4", name: "SM4", nodes: [] },
        { id: "seed", name: "SEED", nodes: [] },
        { id: "clefia", name: "CLEFIA", nodes: [] },
        { id: "lea", name: "LEA", nodes: [] },
        { id: "kuznyechik", name: "Kuznyechik (GOST)", nodes: [] },
        { id: "twofish", name: "Twofish", nodes: [] },
        { id: "serpent", name: "Serpent", nodes: [] },
        { id: "threefish", name: "Threefish", nodes: [] },
        { id: "rc6", name: "RC6", nodes: [] },
        { id: "cast256", name: "CAST-256", nodes: [] },
        { id: "mars", name: "MARS", nodes: [] },
        { id: "noekeon", name: "NOEKEON", nodes: [] },
        { id: "anubis", name: "Anubis", nodes: [] },
        { id: "khazad", name: "Khazad", nodes: [] },
      ],
    },
    {
      id: "legacy",
      name: "Legacy",
      nodes: [
        { id: "des", name: "DES", status: "legacy", nodes: [] },
        tripleDes,
        { id: "blowfish", name: "Blowfish", status: "legacy", nodes: [] },
        { id: "idea", name: "IDEA", nodes: [] },
        { id: "cast128", name: "CAST-128", nodes: [] },
        { id: "rc5", name: "RC5", nodes: [] },
        { id: "tea", name: "TEA", nodes: [] },
        { id: "xtea", name: "XTEA", nodes: [] },
        { id: "misty1", name: "MISTY1", nodes: [] },
        { id: "kasumi", name: "KASUMI", status: "legacy", nodes: [] },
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
        { id: "xchacha20", name: "XChaCha20", nodes: [] },
        { id: "chacha12",  name: "ChaCha12",  nodes: [] },
        { id: "salsa20",   name: "Salsa20",   nodes: [] },
      ],
    },

    /* 2. HC family */
    {
      id: "hc_family",
      name: "HC Family",
      nodes: [
        { id: "hc128", name: "HC-128", nodes: [] },
        { id: "hc256", name: "HC-256", nodes: [] },
      ],
    },

    /* 3. eSTREAM portfolio (software profile) */
    {
      id: "estream_finalists",
      name: "Other stream ciphers",
      nodes: [
        { id: "rabbit",    name: "Rabbit",     nodes: [] },
        { id: "grain128a", name: "Grain-128a", nodes: [] },
        { id: "trivium",   name: "Trivium",    nodes: [] },
        { id: "mickey_v2", name: "MICKEY v2",  nodes: [] },
        { id: "sober128",  name: "SOBER-128",  nodes: [] },
      ],
    },

    /* 4. Telecom ciphers and proposals ciphers */
    {
      id: "telecom",
      name: "Telecom ciphers and proposals",
      nodes: [
        { id: "snow_3g", name: "SNOW 3G",                     nodes: [] },
        { id: "snow_v",  name: "SNOW-V",                      nodes: [] },
        { id: "zuc",     name: "ZUC (128-EEA3 / 128-EIA3)",   nodes: [] },
      ],
    },

    /* 5. Block-based stream modes (kept for completeness) */
    {
      id: "block_based_modes",
      name: "Stream modes of block ciphers",
      nodes: [
        { id: "ctr_mode", name: "CTR Mode", nodes: [] },
        { id: "ofb_mode", name: "OFB Mode", nodes: [] },
        { id: "cfb_mode", name: "CFB Mode", nodes: [] },
      ],
    },

    /* 6. Legacy / historical */
    {
      id: "legacy_stream",
      name: "Legacy",
      nodes: [
        rc4,
        { id: "a5_1",  name: "A5/1 (GSM)",     nodes: [] },
        { id: "a5_2",  name: "A5/2 (GSM)", nodes: [] },
        { id: "e0",    name: "E0 (Bluetooth)", nodes: [] },
        { id: "fish",  name: "FISH",           nodes: [] },
        { id: "helix", name: "Helix",          nodes: [] },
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
        { id: "gcm", name: "AES-GCM", nodes: [] },
        { id: "ccm", name: "AES-CCM", nodes: [] },
        { id: "ocb", name: "OCB Mode", nodes: [] },
        { id: "eax", name: "EAX", nodes: [] },
        { id: "cwc", name: "CWC", nodes: [] },
      ],
    },
    {
      id: "stream_based_aead",
      name: "Stream Cipher-Based",
      nodes: [
        chacha,
        { id: "xchacha20_poly1305", name: "XChaCha20-Poly1305", nodes: [] },
      ],
    },
    {
      id: "sponge_based_aead",
      name: "Sponge / Permutation-based",
      nodes: [
        ascon,
        { id: "ascon128a", name: "Ascon-128a", nodes: [] },
        { id: "xoodyak", name: "Xoodyak", nodes: [] },
        { id: "drygascon", name: "DryGASCON", nodes: [] },
        { id: "elephant", name: "Elephant", nodes: [] },
      ],
    },
    {
      id: "deterministic_aead",
      name: "SIV-based schemes",
      nodes: [
        { id: "siv", name: "SIV (Synthetic IV)", nodes: [] },
        { id: "hs1_siv", name: "HS1-SIV", nodes: [] },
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
            { id: "gf_p256", name: "GF(p) for NIST P-256", nodes: [] },
            related(x25519, "gf_q25519", "Prime field for Curve25519", "The field contains integers modulo the prime 2²⁵⁵ − 19. Curve25519 is a curve defined over that field."),
            { id: "gf_2n", name: "Binary Fields (GF(2^n))", nodes: [] },
            related(proofDocs.course, "modp_arithmetic", "Arithmetic modulo a prime", "In a prime field, arithmetic wraps around. Modulo 7, adding 5 and 4 gives 2. Every nonzero element has a multiplicative inverse."),
          ],
        },
        {
          id: "ring_structures",
          name: "Rings and Modules",
          nodes: [
            related(proofDocs.course, "modn_arithmetic", "Arithmetic modulo n", "Integers modulo n form a ring. For a composite modulus, some nonzero elements have no multiplicative inverse."),
            { id: "poly_ring_mod_fx", name: "Polynomial Rings (mod f(x))", nodes: [] },
            { id: "module_over_zq", name: "Modules over Z_q[x]/(f(x))", nodes: [] },
          ],
        },
        {
          id: "groups",
          name: "Groups and pairings",
          nodes: [
            related(proofDocs.course, "z_star_n", "Units modulo n", "The residues that have multiplicative inverses form a group under multiplication modulo n."),
            { id: "ffdhe2048", name: "FFDHE2048", nodes: [] },
            { id: "ffdhe4096", name: "FFDHE4096", nodes: [] },
            { id: "bn254", name: "BN254 Pairing Group", nodes: [] },
            { id: "bls12_381_group", name: "BLS12-381 Pairing Group", nodes: [] },
            { id: "bilinear_pairings", name: "Bilinear Groups (Elliptic Curve Pairings)", nodes: [] },
          ],
        },
        {
          id: "elliptic_curves",
          name: "Elliptic Curves over Finite Fields",
          nodes: [
            { id: "secp256k1", name: "secp256k1", nodes: [] },
            { id: "nistp256", name: "NIST P-256", nodes: [] },
            { id: "curve25519", name: "Curve25519", nodes: [] },
            related(ed25519, "ed25519", "Edwards25519 and Ed25519", "Edwards25519 is the curve used by the Ed25519 signature scheme."),
            { id: "curve448", name: "Curve448", nodes: [] },
            { id: "bls12381", name: "BLS12-381", nodes: [] },
          ],
        },
        {
          id: "supersingular_isogenies",
          name: "Supersingular Isogeny Graphs",
          nodes: [
            { id: "sidh_graphs", status: "broken", name: "SIDH Parameter Graphs", nodes: [] },
            { id: "csidh_graphs", status: "research", name: "CSIDH Parameter Sets", nodes: [] },
          ],
        },
        {
          id: "group_actions",
          name: "Group Action-Based Structures",
          nodes: [
            { id: "group_actions_functions", name: "Group Action Functions (e.g., CSIDH)", nodes: [] },
          ],
        },
        {
          id: "number_fields",
          name: "Number Fields and Ideal Class Groups",
          nodes: [
            { id: "ideal_class_groups", name: "Ideal Class Groups", nodes: [] },
            { id: "ring_of_integers", name: "Rings of Integers in Number Fields", nodes: [] },
          ],
        },
        {
          id: "lattices",
          name: "Lattices (Integer / Module)",
          nodes: [
            { id: "lwe_lattice", name: "LWE Lattices", nodes: [] },
            { id: "ring_lwe", name: "Ring-LWE Lattices", nodes: [] },
            related(mlkem, "kyber_lattice", "ML-KEM and Kyber", "FIPS 203 specifies ML-KEM, derived from Kyber. Use the standard’s parameter names for new implementations."),
            related(mldsa, "dilithium_lattice", "ML-DSA and Dilithium", "FIPS 204 specifies ML-DSA, derived from Dilithium. Check which specification an implementation follows."),
            { id: "saber_lattice", status: "research", name: "Saber Parameters", nodes: [] },
            { id: "noise_linear_algebra", name: "Noise-Augmented Linear Algebra", nodes: [] },
          ],
        },
      ],
    },
    {
      id: "code_based_structures",
      name: "Code-Based Structures",
      nodes: [
        { id: "goppa_codes", name: "Goppa Codes (McEliece)", nodes: [] },
        { id: "qc_mdpc", name: "QC-MDPC Codes", nodes: [] },
        related(proofDocs.amd, "algebraic_manipulation_detection", "Algebraic manipulation detection (AMD)", "An error-detecting code designed for a specified class of changes to encoded data. Its guarantee depends on the allowed changes."),
      ],
    },
    {
      id: "multivariate_structures",
      name: "Multivariate Systems",
      nodes: [
        { id: "mq_systems", name: "Multivariate Quadratic Systems", nodes: [] },
        { id: "rainbow_mq", status: "legacy", name: "Rainbow Parameters", nodes: [] },
        { id: "gemss", status: "research", name: "GeMSS Parameters", nodes: [] },
      ],
    },
    {
      id: "protocol_structures",
      name: "Protocol building blocks",
      nodes: [
        related(proofDocs.zk, "zero_knowledge_structure", "Sigma protocols", "A common three-message pattern has a first message, a challenge and a response. The definition specifies which verifier the proof covers."),
        related(proofDocs.course, "commitment_schemes", "Commitment schemes", "A sender commits to a value now and opens it later. The receiver checks the opening against the original commitment."),
        related(proofDocs.zk, "proof_system_models", "Statements and witnesses", "The statement is the public claim. A witness is information that satisfies the relation expressed by that claim."),
        related(proofDocs.beacon, "coin_flipping", "Public randomness beacons", "A beacon publishes time-stamped random values that many parties can reference. The output is public and unsuitable as a private key."),
      ],
    },
  ],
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
        related(proofDocs.relations, "ind_cpa", "IND-CPA", "Chosen-plaintext indistinguishability asks whether an efficient observer can distinguish encryptions of two equal-length messages it selected."),
        related(proofDocs.relations, "ind_cca1", "IND-CCA1", "The model also permits decryption queries before the challenge ciphertext is issued."),
        related(proofDocs.relations, "ind_cca2", "IND-CCA2", "The model permits decryption queries before and after the challenge, excluding the challenge ciphertext itself."),
        related(proofDocs.kem, "ind_cpa_kem", "IND-CPA for a KEM", "Given an encapsulation, the shared secret should look like an independent uniform key. This version gives no decapsulation service."),
        related(proofDocs.kem, "ind_cca2_kem", "IND-CCA for a KEM", "The key must still look random when the model allows decapsulation queries on ciphertexts other than the challenge."),
        related(proofDocs.relations, "nm_cpa", "NM-CPA", "Non-malleability concerns meaningful relations between the plaintexts of a challenge and a different ciphertext. This version assumes chosen-plaintext access."),
        related(proofDocs.relations, "nm_cca", "NM-CCA", "Non-malleability with decryption queries. Check which phase permits those queries and which ciphertexts are excluded."),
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
        related(proofDocs.course, "euf_cma", "EUF-CMA", "Existential unforgeability requires that producing a valid signature on a new message remains infeasible after signatures on selected messages are available."),
        related(proofDocs.course, "suf_cma", "Strong unforgeability (SUF-CMA)", "The stronger definition also counts a new valid signature on a previously signed message. Repeating an identical pair is a separate replay issue."),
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
        related(proofDocs.ck, "ake_security", "Authenticated key exchange (AKE)", "The parties want agreement on a secret session key and the intended peer. The definition specifies which sessions and identities receive those guarantees."),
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
        related(proofDocs.zk, "zk_simulation", "Simulation soundness", "An additional condition asks for soundness on fresh false claims even after exposure to simulated proofs. Zero knowledge alone does not include it."),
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
      id: "number_theory",
      name: "Number-Theoretic",
      nodes: [
        {
          id: "factorization_rsa",
          name: "Integer & Factorization Problems",
          nodes: [
            { id: "rsa", name: "Integer Factorization / RSA Problem", nodes: [] },
            { id: "qr", name: "Quadratic Residuosity", nodes: [] }
          ]
        },
        {
          id: "discrete_log_family",
          name: "DLP and Diffie-Hellman Family",
          nodes: [
            { id: "dlog", name: "Discrete Logarithm Problem (DLP)", nodes: [] },
            { id: "ecdlp", name: "Elliptic Curve Discrete Log (ECDLP)", nodes: [] },
            { id: "cdh", name: "Computational Diffie-Hellman (CDH)", nodes: [] },
            { id: "ddh", name: "Decisional Diffie-Hellman (DDH)", nodes: [] },
            { id: "strong_dh", name: "Strong Diffie-Hellman", nodes: [] },
            { id: "dlp_composite", name: "DLP in Composite Moduli", nodes: [] }
          ]
        }
      ]
    },
    {
      id: "lattice_based",
      name: "Lattice-Based",
      nodes: [
        {
          id: "learning_lattice",
          name: "Learning Problems",
          nodes: [
            { id: "lwe", name: "Learning With Errors (LWE)", nodes: [] },
            { id: "ring_lwe", name: "Ring-LWE", nodes: [] },
            { id: "module_lwe", name: "Module-LWE", nodes: [] },
            { id: "ideal_lwe", name: "Ideal-LWE", nodes: [] },
            { id: "lpn", name: "Learning Parity with Noise (LPN)", nodes: [] }
          ]
        },
        {
          id: "sis_family",
          name: "SIS Family",
          nodes: [
            { id: "sis", name: "Short Integer Solution (SIS)", nodes: [] },
            { id: "msis", name: "Module-SIS", nodes: [] }
          ]
        },
        {
          id: "vector_lattice",
          name: "Lattice Vector Problems",
          nodes: [
            { id: "svp", name: "Shortest Vector Problem (SVP)", nodes: [] },
            { id: "approx_svp", name: "Approximate SVP", nodes: [] },
            { id: "gap_svp", name: "GapSVP", nodes: [] },
            { id: "ideal_svp", name: "Ideal-SVP", nodes: [] },
            { id: "sivp", name: "Shortest Independent Vector Problem", nodes: [] },
            { id: "cvp", name: "Closest Vector Problem (CVP)", nodes: [] },
            { id: "bdd", name: "Bounded Distance Decoding (BDD)", nodes: [] }
          ]
        },
        {
          id: "subset_sum_family",
          name: "Knapsack-Type",
          nodes: [
            { id: "subset_sum", name: "Subset Sum Problem", nodes: [] }
          ]
        }
      ]
    },
    {
      id: "code_based",
      name: "Code-Based",
      nodes: [
        { id: "syndrome_decoding", name: "Syndrome Decoding Problem", nodes: [] },
        { id: "goppa_code", name: "Goppa Code Decoding", nodes: [] },
        { id: "qc_mdpc_decoding", name: "QC-MDPC Code Decoding", nodes: [] },
        { id: "code_equivalence", name: "Code Equivalence Problem", nodes: [] }
      ]
    },
    {
      id: "isogeny_based",
      name: "Isogeny-Based",
      nodes: [
        { id: "sidh", name: "SIDH (historical protocol)", status: "broken", nodes: [] },
        { id: "sscdh", name: "Supersingular CDH (SSCDH)", nodes: [] },
        { id: "csidh", name: "CSIDH Class Group Action", status: "research", nodes: [] },
        { id: "isogeny_path", name: "Isogeny Path Problem", nodes: [] }
      ]
    },
    {
      id: "multivariate",
      name: "Multivariate Polynomial",
      nodes: [
        { id: "mq", name: "MQ Problem (Multivariate Quadratic)", nodes: [] },
        { id: "hfe", name: "Hidden Field Equations (HFE)", nodes: [] },
        { id: "ip", name: "Isomorphism of Polynomials", nodes: [] }
      ]
    },
    {
      id: "hash_based",
      name: "Hash Functions",
      nodes: [
        { id: "preimage", name: "Preimage Resistance", nodes: [] },
        { id: "collision", name: "Collision Resistance", nodes: [] },
        { id: "one_way_hash", name: "One-Wayness", nodes: [] },
        { id: "nm_hash", name: "Non-Malleability", nodes: [] },
        { id: "aowf", name: "Almost One-Wayness", nodes: [] }
      ]
    },
    {
      id: "quantum_relevant",
      name: "Quantum-Relevant Generic Problems",
      nodes: [
        { id: "hsp", name: "Hidden Subgroup Problem (HSP)", nodes: [] },
        { id: "gi", name: "Graph Isomorphism Problem (GI)", nodes: [] }
      ]
    }
  ]
};

// Canonical parameter sets for algebraic groups used in cryptographic schemes.
// Depth and metadata fields are now uniform with the rest of the catalogue.
// Optional fields: bits = classical security level; status ∈ {"recommended","caution","legacy","research","broken"}

// Canonical parameter sets for algebraic groups used in cryptographic schemes.
// Depth and metadata fields are now uniform with the rest of the catalogue.
// Optional fields: bits = classical security level; status ∈ {"recommended","caution","legacy","research","broken"}

export const GroupParametersTree = {
  id: "group_parameters",
  name: "Group Parameters and Families",
  description:
    "Canonical parameter sets for finite-field and elliptic-curve groups referenced across the catalogue.",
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
            { id: "ffdhe2048", name: "FFDHE2048", bits: 112, status: "recommended", nodes: [] },
            { id: "ffdhe3072", name: "FFDHE3072", bits: 128, status: "recommended", nodes: [] },
            { id: "ffdhe4096", name: "FFDHE4096", bits: 152, status: "recommended", nodes: [] },
            { id: "ffdhe6144", name: "FFDHE6144", bits: 176, status: "recommended", nodes: [] },
            { id: "ffdhe8192", name: "FFDHE8192", bits: 192, status: "recommended", nodes: [] }
          ]
        },
        {
          id: "modp_oakley_groups",
          name: "MODP Groups ",
          nodes: [
            { id: "modp1536", name: "MODP 1536 (Group 5)", bits: 96, status: "legacy", nodes: [] },
            { id: "modp2048", name: "MODP 2048 (Group 14)", bits: 112, status: "legacy", nodes: [] },
            { id: "modp3072", name: "MODP 3072 (Group 15)", bits: 128, status: "legacy", nodes: [] },
            { id: "modp4096", name: "MODP 4096 (Group 16)", bits: 152, status: "legacy", nodes: [] },
            { id: "modp6144", name: "MODP 6144 (Group 17)", bits: 176, status: "legacy", nodes: [] },
            { id: "modp8192", name: "MODP 8192 (Group 18)", bits: 192, status: "legacy", nodes: [] }
          ]
        },
        {
          id: "x9_dh_groups",
          name: "ANSI X9.42 DH Groups",
          nodes: [
            { id: "x942_2048", name: "X9.42 2048-bit Prime", bits: 112, status: "legacy", nodes: [] },
            { id: "x942_3072", name: "X9.42 3072-bit Prime", bits: 128, status: "legacy", nodes: [] }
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
            { id: "secp256r1", name: "secp256r1 (P-256)", bits: 128, status: "recommended", nodes: [] },
            { id: "secp384r1", name: "secp384r1 (P-384)", bits: 192, status: "recommended", nodes: [] },
            { id: "secp521r1", name: "secp521r1 (P-521)", bits: 256, status: "recommended", nodes: [] }
          ]
        },
        {
          id: "modern_safe_curves",
          name: "Modern Safe Curves",
          nodes: [
            { id: "curve25519", name: "Curve25519", bits: 128, status: "recommended", nodes: [] },
            { id: "ed25519_curve", name: "Ed25519", bits: 128, status: "recommended", nodes: [] },
            { id: "curve448", name: "Curve448 (Goldilocks)", bits: 224, status: "recommended", nodes: [] },
            { id: "ed448_curve", name: "Ed448", bits: 224, status: "recommended", nodes: [] }
          ]
        },
        {
          id: "brainpool_family",
          name: "Brainpool Curves",
          nodes: [
            { id: "brainpoolp256", name: "brainpoolP256r1", bits: 128, status: "recommended", nodes: [] },
            { id: "brainpoolp384", name: "brainpoolP384r1", bits: 192, status: "recommended", nodes: [] },
            { id: "brainpoolp512", name: "brainpoolP512r1", bits: 256, status: "recommended", nodes: [] }
          ]
        },
        {
          id: "koblitz_family",
          name: "Koblitz Curves",
          nodes: [
            { id: "secp256k1", name: "secp256k1", bits: 128, status: "caution", nodes: [] }
          ]
        },
        {
          id: "pairing_friendly_family",
          name: "Pairing-Friendly Curves",
          nodes: [
            { id: "bls12381", name: "BLS12-381", bits: 128, status: "recommended", nodes: [] },
            { id: "bls12377", name: "BLS12-377", bits: 128, status: "recommended", nodes: [] },
            { id: "bw6_761", name: "BW6-761", bits: 128, status: "recommended", nodes: [] },
            { id: "bn254", name: "BN254", bits: 100, status: "legacy", nodes: [] },
            { id: "mnt4", name: "MNT4", bits: 110, status: "legacy", nodes: [] },
            { id: "mnt6", name: "MNT6", bits: 110, status: "legacy", nodes: [] }
          ]
        },
        {
          id: "isogeny_family",
          name: "Supersingular Isogeny Curves",
          nodes: [
            { id: "sike_p434", name: "SIKE P434", bits: 128, status: "broken", nodes: [] },
            { id: "sidh_p751", name: "SIDH P751", bits: 192, status: "broken", nodes: [] },
            { id: "csidh_512", name: "CSIDH-512", bits: 128, status: "research", nodes: [] }
          ]
        },
        {
          id: "class_group_action_family",
          name: "Class-Group Action Sets",
          nodes: [
            { id: "csidh_1024", name: "CSIDH-1024", bits: 192, status: "research", nodes: [] },
            { id: "ctidh_512", name: "CTIDH-512", bits: 128, status: "research", nodes: [] }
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
        related(trustDocs.federation, "semi_trusted_authority", "Limited authority", "A university may vouch for enrollment while a rail operator decides who qualifies for a discount."),
        related(trustDocs.mpc, "multi_party_computation", "Multiparty computation (MPC)", "Several parties compute a result from private inputs. The protocol states what each party may learn and which parties may collude."),
        related(trustDocs.threshold, "threshold_use", "Threshold signing", "A policy might require two of three participants to cooperate on one signature. The system can distribute the signing operation across key shares."),
      ],
    },
    {
      id: "network_assumptions", name: "Communication and time",
      nodes: [
        related(tls13, "secure_channels", "Secure channels", "TLS protects application data in transit between its endpoints. Each endpoint still handles the plaintext."),
        related(tls13, "authenticated_channels", "Authenticated channels", "Check which peer identities the channel authenticates. A server certificate alone does not identify a passenger."),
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
        related(trustDocs.failure, "fail_secure", "Fail-secure", "Preserve the required security property during a fault. A ticket office can suspend issuance when its signing key is unavailable."),
        related(trustDocs.failure, "fail_open", "Fail-open", "A gate that admits everyone when its reader fails prioritizes passage over ticket enforcement. Consider safety and access policy separately."),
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
        related(trustDocs.policy, "signing_permission", "Signing permission", "A service identity can receive permission to request signatures. The application still has to check the order before requesting one."),
        related(trustDocs.signing, "local_verification", "Offline verification", "A scanner with a trusted copy of the issuer’s public key can verify signatures locally. A signature cannot tell it whether another gate already accepted the ticket."),
        related(trustDocs.envelope, "envelope_encryption", "Envelope encryption", "Encrypt the file with a data key and wrap that key with a separate key in a KMS. Store the wrapped data key alongside the ciphertext."),
      ],
    },
    {
      id: "key_continuity", name: "Keeping service running",
      nodes: [
        related(lifecycle, "issuer_rotation", "Signing key rotation", "Distribute the next trusted public key before switching signers. During routine rotation, keep the old verification key for tickets that are still valid."),
        related(trustDocs.failure, "signer_outage", "Signer outage", "If signing fails, hold the order for retry. An unsigned ticket would break the promise that every ticket has an issuer signature."),
        related(lifecycle, "key_recovery", "Key recovery", "Plan separately for lost decryption keys and unavailable signers. Old encrypted records may require the original decryption key, while a new signer can issue future tickets."),
      ],
    },
    {
      id: "deployment_evidence", name: "Evidence and oversight",
      nodes: [
        related(trustDocs.audit, "kms_audit", "Audit logs", "An operator can review which identity requested a signing operation and when. Correlate that activity with the order record to check why."),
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
            { id: "ind_cpa", name: "IND-CPA", description: "Chosen-plaintext indistinguishability." },
            { id: "ind_cca", name: "IND-CCA", description: "Indistinguishability under chosen-ciphertext attack. The adaptive variant is often called IND-CCA2." },
            { id: "perfect_secrecy", name: "Perfect Secrecy", description: "Observing the ciphertext gives no additional information about the message." },
            { id: "forward_secrecy", name: "Forward Secrecy", description: "Later exposure of long-term keys leaves earlier session content protected when ephemeral secrets have been erased." },
            { id: "post_compromise_security", name: "Post-Compromise Security", description: "Future messages can regain protection after the exposure ends and fresh secret material enters the protocol." }
          ]
        },

        /* 1·B  INTEGRITY (incl. hash and AEAD integrity) */
        {
          id: "integrity",
          name: "Integrity",
          nodes: [
            { id: "euf_cma",  name: "EUF-CMA",  description: "Existential unforgeability of MACs/signatures." },
            { id: "suf_cma",  name: "SUF-CMA",  description: "Strong unforgeability." },
            /* hash-function trio */
            { id: "collision_resistance",       name: "Collision Resistance",       description: "It should be infeasible to find two distinct inputs with the same digest." },
            { id: "preimage_resistance",        name: "Pre-image Resistance",       description: "Given a digest, it should be infeasible to find an input that hashes to it." },
            { id: "second_preimage_resistance", name: "Second-Pre-image Resistance", description: "Given an input, it should be infeasible to find a different input with the same digest." },
            /* AEAD integrity */
            { id: "int_ctxt", name: "INT-CTXT", description: "Ciphertext integrity of AEAD schemes." }
          ]
        },

        /* 1·C  NON-MALLEABILITY */
        {
          id: "non_malleability",
          name: "Non-Malleability",
          nodes: [
            { id: "nm_cpa",            name: "NM-CPA",            description: "Non-malleable under CPA." },
            { id: "nm_cca",            name: "NM-CCA",            description: "Non-malleable under CCA." },
            { id: "misuse_resistance", name: "Misuse Resistance", description: "Some schemes limit the damage of accidental nonce reuse. Their exact guarantees vary." }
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
            { id: "ake_security",        name: "AKE Security",        description: "CK/eCK/ACCE indistinguishability." },
            { id: "mutual_authentication", name: "Mutual Authentication", description: "Two-party identity assurance." },
            { id: "key_confirmation",      name: "Key Confirmation",      description: "Both parties know they share the same key." },
            { id: "kci_resistance",        name: "KCI Resistance",        description: "Key-compromise impersonation resistance." },
            { id: "identity_protection",   name: "Identity Protection",   description: "Hide identities during handshake." }
          ]
        },

        /* 2·B  PRIVACY and ANONYMITY */
        {
          id: "privacy_and_anonymity",
          name: "Privacy and Anonymity",
          nodes: [
            { id: "endpoint_anonymity", name: "Endpoint Anonymity", description: "Sender / receiver indistinguishability." },
            { id: "unlinkability",      name: "Unlinkability",      description: "Sessions cannot be correlated." },
            { id: "deniability",        name: "Deniability",        description: "Transcripts not verifiable proof." },
            { id: "covertness",         name: "Covertness",         description: "Communication undetectable (steganographic sec.)." }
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
            { id: "commitment_basic_properties", name: "Binding and Hiding", description: "Canonical commitment definition." },
            { id: "non_malleable_commitment",     name: "Non-Malleable Commitment",  description: "Commitment resilient to related openings." },
            { id: "extractability",  name: "Extractability",  description: "Witness can be extracted." },
            { id: "equivocability",  name: "Equivocability",  description: "Simulator can open arbitrarily." }
          ]
        },

        /* 3·B  ZERO-KNOWLEDGE */
        {
          id: "zero_knowledge_properties",
          name: "Zero-Knowledge Proofs",
          nodes: [
            { id: "completeness_and_soundness", name: "Completeness and Soundness", description: "Basic correctness for proofs." },
            { id: "special_soundness",          name: "Special Soundness",        description: "Forking lemma property of Σ-protocols." },
            { id: "zero_knowledge",             name: "Zero Knowledge",           description: "Verifier learns nothing beyond validity." },
            { id: "hvzk",                       name: "Honest-Verifier ZK",       description: "ZK vs honest verifier only." },
            { id: "special_hvzk",               name: "Special HVZK",             description: "Statistical variant for Σ-protocols." },
            { id: "knowledge_extraction",       name: "Knowledge Extraction",     description: "Extractor outputs witness from prover." },
            { id: "simulation_soundness",       name: "Simulation Soundness",     description: "Soundness despite simulated proofs." }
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
            { id: "availability", name: "Availability", description: "Service reachable for honest users." },
            { id: "liveness",     name: "Liveness",     description: "Desired events eventually occur." },
            { id: "robustness",   name: "Robustness",   description: "Correct output despite faults, active bugs or DoS pressure." }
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
    "Orthogonal classification of attacker models used in cryptographic proofs. Dimensions: resource bounds, interaction modes, adaptivity, and bundled formal-model families.",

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
            { id: "unbounded", name: "Unbounded", description: "Unlimited computation." },
            { id: "ppt",       name: "Probabilistic Polynomial-Time", description: "Standard bounded adversary." },
            { id: "quantum",   name: "Quantum PPT", description: "Quantum computer within polynomial bound." }
          ]
        },
        /* Memory / storage */
        {
          id: "memory_storage",
          name: "Storage",
          nodes: [
            { id: "streaming",          name: "Streaming" },
            { id: "poly_memory",        name: "Polynomial" },
            { id: "unbounded_memory",   name: "Unbounded" }
          ]
        },
        /* Parallelism */
        {
          id: "parallelism",
          name: "Parallelism",
          nodes: [
            { id: "sequential",         name: "Sequential" },
            { id: "massively_parallel", name: "Parallel" }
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
          name: "Oracle Access",
          nodes: [
            { id: "none",              name: "None" },
            { id: "known_plaintext",   name: "Known-Plaintext" },
{ id: "chosen_plaintext",  name: "Chosen-Plaintext" },
{ id: "chosen_ciphertext", name: "Chosen-Ciphertext" },
            { id: "state_recovery",    name: "Snapshot Access" }
          ]
        },
        /* Network control */
        {
          id: "network_control",
          name: "Network Control",
          nodes: [
            { id: "eavesdropper",        name: "Eavesdropper" },
            { id: "active_nonadaptive",  name: "Active (Non-Adaptive)" },
            { id: "mitm",                name: "Adaptive MITM" }
          ]
        },
        /* Position */
        {
          id: "attacker_position",
          name: "Attacker Position",
          nodes: [
            { id: "external",  name: "External" },
            { id: "insider",   name: "Insider" },
            { id: "colocated", name: "Co-located" }
          ]
        },
        /* Side-channel surface */
        {
          id: "side_channel_surface",
          name: "Side-Channel",
          nodes: [
            { id: "timing_only",  name: "Timing" },
            { id: "physical",     name: "Physical Leakage" },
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
            { id: "static_corruption",   name: "Static" },
            { id: "adaptive_corruption", name: "Adaptive" }
          ]
        },
        {
          id: "query_model",
          name: "Query Model",
          nodes: [
            { id: "non_adaptive_queries", name: "Non-Adaptive Queries" },
            { id: "adaptive_queries",     name: "Adaptive Queries" }
          ]
        },
        {
          id: "identity_targeting",
          name: "Targeting Scope",
          nodes: [
            { id: "selective",  name: "Selective Target" },
            { id: "universal",  name: "Universal Target" }
          ]
        }
      ]
    },

    /*───────────────── 4. BUNDLED MODEL FAMILIES ─────────────────*/
    {
      id: "frameworks",
      name: "Named Models",
      description: "Convenience nodes that package several of the above capabilities.",
      nodes: [
        { id: "shannon",   name: "Shannon / OTP",     description: "Unbounded attacker, perfect secrecy key ≥ message." },
        { id: "dolev_yao", name: "Dolev–Yao", description: "Full network control, zero cryptanalytic power." },
        { id: "uc_model",  name: "Universally Composable", description: "Same PPT bounds, analysed in the UC framework." }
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
        { id: "aes_kw", name: "AES-KW", nodes: [] },
        { id: "aes_kwp", name: "AES-KWP", nodes: [] },
        { id: "rsa_wrap", name: "RSA-Wrapping", nodes: [] },
      ],
    },
    {
      id: "secret_storage",
      name: "Secure Key Storage",
      nodes: [
        { id: "hsm", name: "Hardware Security Module (HSM)", nodes: [] },
        { id: "tpm", name: "Trusted Platform Module (TPM)", nodes: [] },
        { id: "secure_enclave", name: "Secure Enclaves (SGX, TEE)", nodes: [] },
        { id: "os_keystore", name: "OS Key Stores (Keychain, DPAPI, Android Keystore)", nodes: [] },
      ],
    },
    {
      id: "key_rotation",
      name: "Rotation and Revocation",
      nodes: [
        { id: "automated_rotation", name: "Automated Rotation (DevOps / Cloud)", nodes: [] },
        { id: "manual_rotation", name: "Manual / Scheduled Rotation", nodes: [] },
        { id: "revocation_lists", name: "Certificate status (CRLs and OCSP)", nodes: [] },
        { id: "key_expiry", name: "Key Expiry Policies", nodes: [] },
      ],
    },
  ],
};


export const SideChannelProtections = {
  id: "side_channel_protections",
  name: "Side-Channel Resilience",
  description: "Defensive coding and hardened libraries against timing, power, and fault-based attacks.",
  nodes: [
    {
      id: "timing_attacks",
      name: "Timing Attack Defenses",
      nodes: [
        { id: "constant_time_ops", name: "Constant-Time Primitives", nodes: [] },
        { id: "ct_memcmp", name: "Constant-time comparison (OpenSSL CRYPTO_memcmp)", nodes: [] },
        { id: "avoid_branching", name: "Avoiding secret-dependent branches and memory access", nodes: [] },
      ],
    },
    {
      id: "masking_defenses",
      name: "Masking and Blinding Techniques",
      nodes: [
        { id: "blinding", name: "RSA / ECC Blinding", nodes: [] },
        { id: "secret_sharing_masks", name: "Masked intermediate values", nodes: [] },
      ],
    },
    {
      id: "fault_attack_defense",
      name: "Fault Injection Resistance",
      nodes: [
        { id: "redundant_checks", name: "Redundant Signature Checks", nodes: [] },
        { id: "checksum_integrity", name: "Integrity Checks and Checksums", nodes: [] },
      ],
    },
    {
      id: "hardened_libraries",
      name: "Hardened Cryptographic Libraries",
      nodes: [
        { id: "libsodium", name: "libsodium / NaCl", nodes: [] },
        { id: "bearssl", name: "BearSSL ", nodes: [] },
        { id: "fiat_crypto", name: "Fiat-Crypto", nodes: [] },
      ],
    },
  ],
};
