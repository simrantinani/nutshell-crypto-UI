// Reuse the same reference wherever a standard appears in the guide.
function standard(id, name, description, reference, path) {
  return { id, name, description, reference, source: "https://csrc.nist.gov/pubs/" + path + "/final", nodes: [] };
}

const mlkem = standard("mlkem", "ML-KEM", "NIST’s key encapsulation standard derived from Kyber.", "FIPS 203", "fips/203");
const mldsa = standard("mldsa", "ML-DSA", "NIST’s lattice-based signature standard derived from Dilithium.", "FIPS 204", "fips/204");
const slhdsa = standard("slhdsa", "SLH-DSA", "NIST’s stateless hash-based signature standard derived from SPHINCS+.", "FIPS 205", "fips/205");
const ascon = standard("ascon_aead128", "Ascon-AEAD128", "The standardized lightweight authenticated encryption scheme. Ascon-128a is an earlier version.", "SP 800-232", "sp/800/232");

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
            { id: "aes", name: "AES", nodes: [] },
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
            { id: "chacha20", name: "ChaCha20", nodes: [] },
            { id: "salsa20", name: "Salsa20", nodes: [] },
            { id: "hc128", name: "HC-128", nodes: [] },
            { id: "hc256", name: "HC-256", nodes: [] },
            { id: "rabbit", name: "Rabbit", nodes: [] },
            {
              id: "stream_legacy",
              name: "Legacy",
              nodes: [
                { id: "rc4", name: "RC4", status: "legacy", nodes: [] }
              ]
            }
          ]
        },
        {
          id: "mac",
          name: "Message Authentication Codes",
          nodes: [
            { id: "hmac", name: "HMAC", nodes: [] },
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
            { id: "sha256", name: "SHA-256" },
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
                { id: "kyber", name: "Kyber", nodes: [] },
                { id: "frodokem", name: "FrodoKEM", nodes: [] },
                { id: "ntru", name: "NTRU", nodes: [] },
                { id: "hqc", name: "HQC (Hamming Quasi-Cyclic)", nodes: [] },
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
                { id: "rsapss", name: "RSA-PSS", nodes: [] },
                { id: "ecdsa", name: "ECDSA", nodes: [] },
                { id: "eddsa", name: "EdDSA (Ed25519)", nodes: [] }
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
                { id: "rainbow", name: "Rainbow", nodes: [] },
                { id: "picnic", name: "Picnic", nodes: [] }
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
        { id: "csidh", name: "Supersingular Isogeny DH", status: "legacy", nodes: [] },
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
            { id: "hkdf", name: "HKDF", nodes: [] },
            { id: "argon2", name: "Argon2", nodes: [] },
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
            { id: "oaep", name: "RSA-OAEP", nodes: [] },
            { id: "pkcs1", name: "RSAES-PKCS#1 v1.5", nodes: [] },
            { id: "rsa_kem", name: "RSA-KEM", nodes: [] },
            { id: "plain_rsa", name: "Plain RSA (no padding)", nodes: [] },
            { id: "rabin", name: "Rabin Encryption", nodes: [] },
          ],
        },
        {
          id: "ec_based",
          name: "Elliptic Curve-based",
          nodes: [
            { id: "ecies", name: "ECIES", nodes: [] },
            { id: "ecies_curve25519", name: "ECIES (Curve25519 variant)", nodes: [] },
            { id: "elgamal", name: "ElGamal", nodes: [] },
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
                { id: "kyber512", name: "Kyber-512", nodes: [] },
                { id: "kyber768", name: "Kyber-768", nodes: [] },
                { id: "kyber1024", name: "Kyber-1024", nodes: [] },
                mlkem,
              ],
            },
            {
              id: "lwe_based",
              name: "LWE-based",
              nodes: [
                { id: "lwepke", name: "LWE PKE", nodes: [] },
                { id: "frodo", name: "FrodoKEM", nodes: [] },
                { id: "newhope", name: "New Hope", nodes: [] },
              ],
            },
            {
              id: "svp_based",
              name: "SVP/LWR-based",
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
            { id: "hqc", name: "HQC", nodes: [] },
            { id: "mceliece", name: "McEliece", nodes: [] },
            { id: "bike", name: "BIKE", nodes: [] },
          ],
        },
        {
          id: "isogeny_based",
          name: "Isogeny-based",
          nodes: [
            { id: "sike", name: "SIKE", status: "broken", nodes: [] },
            { id: "csidh", name: "CSIDH", nodes: [] },
          ],
        },
        {
          id: "hfe_based",
          name: "HFE-based (Multivariate)",
          nodes: [
            { id: "hfe", name: "HFE", nodes: [] },
            { id: "hfev", name: "HFEv-", nodes: [] },
            { id: "quartz", name: "Quartz", nodes: [] },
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
        { id: "x25519", name: "X25519", nodes: [] },
        { id: "x9_63", name: "X9.63-ECDH", nodes: [] },
        { id: "curve1174", name: "ECDH over Curve1174", nodes: [] },
        { id: "brainpool", name: "ECDH-Brainpool", nodes: [] },
        { id: "curve3617", name: "ECDH over Curve3617", nodes: [] },
        { id: "x448", name: "X448", nodes: [] },
        { id: "hmqv", name: "HMQV", nodes: [] },
        { id: "fhmqv", name: "FHMQV", nodes: [] },
      ],
    },
    {
      id: "isogeny",
      name: "Isogeny-based",
      nodes: [
        { id: "sidh", name: "SIDH", nodes: [] },
        { id: "csidh", name: "CSIDH", nodes: [] },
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
      name: "Other / Hybrid",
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
        { id: "rsa_pss", name: "RSA-PSS", nodes: [] },
        { id: "rsa_pkcs1", name: "RSA-PKCS#1 v1.5", nodes: [] },
        { id: "rsa_fdh", name: "RSA-FDH", nodes: [] },
        { id: "blind_rsa", name: "Blind RSA", nodes: [] },
      ],
    },
    {
      id: "ecc_dsa",
      name: "DSA and ECC-based",
      nodes: [
        { id: "dsa", name: "DSA", nodes: [] },
        { id: "ecdsa", name: "ECDSA", nodes: [] },
        { id: "ed25519", name: "Ed25519", nodes: [] },
        { id: "ed448", name: "Ed448", nodes: [] },
      ],
    },
    {
      id: "lattice_based",
      name: "Lattice-based",
      nodes: [
        mldsa,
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
        { id: "xmss", name: "XMSS", nodes: [] },
        { id: "lms_hss", name: "LMS / HSS", nodes: [] },
        { id: "merkle_orig", name: "Merkle Signature Scheme (original)", nodes: [] },
        { id: "hashlms", name: "HASHLMS / Stateless Merkle Trees", nodes: [] },
      ],
    },
    {
      id: "multivariate_based",
      name: "Multivariate-based",
      nodes: [
        { id: "rainbow", name: "Rainbow", nodes: [] },
        { id: "picnic", name: "Picnic", nodes: [] },
        { id: "gemss", name: "GeMSS", nodes: [] },
      ],
    },
    {
      id: "other_sig",
      name: "Other / Hybrid",
      nodes: [
        { id: "mqdss", name: "MQDSS", nodes: [] },
        { id: "qtesla", name: "qTESLA", nodes: [] },
        { id: "hss_hierarchical", name: "HSS (Hierarchical XMSS)", nodes: [] },
        { id: "lm_ots", name: "LM-OTS", nodes: [] },
      ],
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
        { id: "eax", name: "EAX", description: "Encrypt-then-authenticate AEAD mode; nonce misuse-resistant.", status: "recommended", nodes: [] },
        { id: "cwc", name: "CWC", description: "Carter-Wegman + Counter Mode – AEAD similar to GCM but less common.", status: "legacy", nodes: [] },
        { id: "ocb", name: "OCB", description: "Offset Codebook Mode – efficient AEAD, but patented.", status: "patented", nodes: [] },
        { id: "aez", name: "AEZ", description: "Authenticated Encryption with Associated Data – flexible but complex.", status: "research", nodes: [] }
      ]
    },

    /*──────────────────────────── 3. DETERMINISTIC AEAD MODES ───────────────────────────*/
    {
      id: "deterministic_aead",
      name: "Deterministic AEAD",
      description: "Nonce misuse-resistant AEAD (SIV-style construction).",
      nodes: [
        { id: "siv", name: "SIV", description: "Synthetic IV – AEAD secure under nonce reuse.", status: "recommended", nodes: [] },
        { id: "gcm_siv", name: "GCM-SIV", description: "Deterministic GCM variant with SIV-style nonce-reuse safety.", status: "recommended", nodes: [] },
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
          description: "Appends *n* bytes, each of value *n* (1-to-blockSize).",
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
          description: "Pads with 0x00 until block boundary (unsafe w/merkleised data).",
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
      description: "Encodings that make RSA/ECIES plaintexts semantically secure.",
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
      description: "Structures hashed-then-signed by RSA or mapped into ECDSA.",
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
              description: "ASN.1 SEQUENCE of r‖s (default in FIPS 186-5).",
              spec: "FIPS 186-5 §5.6.1",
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
          description: "No padding (message length must be multiple of block).",
          spec: "ISO/IEC 9797-1:2011 §5.2.1",
          nodes: []
        },
        {
          id: "iso9797_method2",
          name: "ISO 9797-1 Method 2",
          description: "Single 0x80 byte then zeros (like ISO 7816-4).",
          spec: "ISO/IEC 9797-1:2011 §5.2.2",
          nodes: []
        },
        {
          id: "iso9797_method3",
          name: "ISO 9797-1 Method 3",
          description: "Like Method 2, but final block XORed with 0xFF mask.",
          spec: "ISO/IEC 9797-1:2011 §5.2.3",
          nodes: []
        },
        {
          id: "merkle_damgard",
          name: "Merkle–Damgård Padding",
          description: "0x80 + zeros + 64-bit length; foundation of HMAC with SHA-1/2.",
          spec: "FIPS 180-4 §5.1.1",
          nodes: []
        },
        {
          id: "pad101",
          name: "pad10*1 (Keccak)",
          description: "Domain-separation padding for sponge family (SHA-3, KMAC).",
          spec: "FIPS 202 §5.1",
          nodes: []
        }
      ]
    }
  ]
};


export const BlockCiphers = {
  id: "block_ciphers",
  name: "Block Ciphers",
  nodes: [
    {
      id: "aes",
      name: "AES-based",
      nodes: [
        { id: "aes_gcm", name: "AES-GCM", nodes: [] },
        { id: "aes_gcm_siv", name: "AES-GCM-SIV", nodes: [] },
        { id: "aes_ccm", name: "AES-CCM", nodes: [] },
        { id: "aes_ctr", name: "AES-CTR", nodes: [] },
        { id: "aes_cbc", name: "AES-CBC", nodes: [] },
        { id: "aes_ecb", name: "AES-ECB", nodes: [] },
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
    {
      id: "sponge",
      name: "Sponge / Permutation-based AEAD",
      nodes: [
        ascon,
        { id: "ascon_128a", name: "Ascon-128a", nodes: [] },
        { id: "xoodyak", name: "Xoodyak AEAD", nodes: [] },
        { id: "drygascon", name: "DryGASCON", nodes: [] },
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
      name: "ChaCha Family",
      nodes: [
        { id: "chacha20",  name: "ChaCha20",  nodes: [] },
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
      name: "eSTREAM Portfolio",
      nodes: [
        { id: "rabbit",    name: "Rabbit",     nodes: [] },
        { id: "grain128a", name: "Grain-128a", nodes: [] },
        { id: "trivium",   name: "Trivium",    nodes: [] },
        { id: "mickey_v2", name: "MICKEY v2",  nodes: [] },
        { id: "sober128",  name: "SOBER-128",  nodes: [] },
      ],
    },

    /* 4. Telecom (3GPP / 5G) ciphers */
    {
      id: "telecom",
      name: "Telecom (3GPP / 5G)",
      nodes: [
        { id: "snow_3g", name: "SNOW 3G",                     nodes: [] },
        { id: "snow_v",  name: "SNOW-V",                      nodes: [] },
        { id: "zuc",     name: "ZUC (128-EEA3 / 128-EIA3)",   nodes: [] },
      ],
    },

    /* 5. Block-based stream modes (kept for completeness) */
    {
      id: "block_based_modes",
      name: "Block-Based Modes",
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
        { id: "rc4",   name: "RC4",            status: "legacy", nodes: [] },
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
  name: "AEAD ",
  nodes: [
    {
      id: "block_based_aead",
      name: "Block Cipher-Based",
      nodes: [
        { id: "gcm", name: "AES-GCM", nodes: [] },
        { id: "gcm_siv", name: "AES-GCM-SIV", nodes: [] },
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
        { id: "chacha20_poly1305", name: "ChaCha20-Poly1305", nodes: [] },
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
      name: "Deterministic (SIV-based)",
      nodes: [
        { id: "siv", name: "SIV (Synthetic IV)", nodes: [] },
        { id: "hs1_siv", name: "HS1-SIV", nodes: [] },
        { id: "gcm_siv_repeat", name: "AES-GCM-SIV", nodes: [] },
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
            { id: "tls13", name: "TLS 1.3", nodes: [] },
            { id: "tls12", name: "TLS 1.2", nodes: [] },
            {
              id: "tls_legacy",
              name: "Deprecated (SSL 3.0, TLS 1.0/1.1)",
              nodes: [
                { id: "ssl30", name: "SSL 3.0", nodes: [] },
                { id: "tls10", name: "TLS 1.0 / 1.1", nodes: [] },
              ],
            },
          ],
        },
        { id: "dtls",  name: "DTLS",        nodes: [] },
        { id: "quic",  name: "QUIC ", nodes: [] },
        { id: "ssh2",  name: "SSH-2",       nodes: [] },
        { id: "noise", name: "Noise Framework", nodes: [] },
        { id: "srtp",  name: "SRTP", nodes: [] },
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
            { id: "ikev2", name: "IKEv2", nodes: [] },
            { id: "ikev1", name: "IKEv1", nodes: [] },
          ],
        },
        { id: "openvpn",     name: "OpenVPN",       nodes: [] },
        { id: "wireguard",   name: "WireGuard",     nodes: [] },
        { id: "l2tp_ipsec",  name: "L2TP/IPsec",    nodes: [] },
        { id: "sslvpn",      name: "SSL VPN",       nodes: [] },
        { id: "pptp",        name: "PPTP (legacy)", nodes: [] },
        { id: "softether",   name: "SoftEther", nodes: [] },
      ],
    },

    /* 3. Email & Messaging Security */
    {
      id: "email_messaging",
      name: "Email & Messaging",
      nodes: [
        { id: "openpgp",  name: "OpenPGP",  nodes: [] },
        { id: "s_mime",   name: "S/MIME",   nodes: [] },
        { id: "dane",     name: "DANE",     nodes: [] },
        { id: "mls",      name: "MLS",      nodes: [] },
        { id: "signal",   name: "Signal", nodes: [] },
        { id: "otr",      name: "OTR",      nodes: [] },
        { id: "matrix",   name: "Matrix / Olm", nodes: [] },
        { id: "briar",    name: "Briar",    nodes: [] },
        { id: "autocrypt",name: "Autocrypt",nodes: [] },
      ],
    },

    /* 4. Authentication & Identity */
    {
      id: "auth_identity",
      name: "Authentication & Identity",
      nodes: [
        { id: "oauth2",        name: "OAuth 2.0",        nodes: [] },
        { id: "openid_connect",name: "OpenID Connect",   nodes: [] },
        { id: "kerberos",      name: "Kerberos",         nodes: [] },
        { id: "saml",          name: "SAML",             nodes: [] },
        { id: "fido2",         name: "FIDO2 / WebAuthn", nodes: [] },
        { id: "x509",          name: "X.509 PKI",        nodes: [] },
      ],
    },

    /* 5. Blockchain / Distributed-ledger Protocols */
    {
      id: "blockchain",
      name: "Blockchain",
      nodes: [
        { id: "bitcoin",    name: "Bitcoin",           nodes: [] },
        { id: "ethereum",   name: "Ethereum",          nodes: [] },
        { id: "lightning",  name: "Lightning Network", nodes: [] },
        { id: "tendermint", name: "Tendermint Core",   nodes: [] },
        { id: "libp2p",     name: "libp2p",            nodes: [] },
      ],
    },

    /* 6. Post-Quantum / Hybrid Drafts */
    {
      id: "post_quantum",
      name: "Post-Quantum / Hybrid",
      nodes: [
        { id: "pq_tls",      name: "PQ TLS (hybrid)",   nodes: [] },
        { id: "mlkem_tls",   name: "ML-KEM TLS draft",  nodes: [] },
        { id: "pq_noise",    name: "PQ Noise variants", nodes: [] },
        { id: "pq_ikev2",    name: "PQ IKEv2 drafts",   nodes: [] },
      ],
    },

    /* 7. Legacy / Obsolete (not covered elsewhere) */
    {
      id: "legacy_misc",
      name: "Legacy / Obsolete Misc",
      nodes: [
        { id: "ssh1",    name: "SSH-1",       nodes: [] },
        { id: "wpa1",    name: "WPA1 (TKIP)", nodes: [] },
        { id: "eap_md5", name: "EAP-MD5",     nodes: [] },
        { id: "mschapv2",name: "MS-CHAPv2",   nodes: [] },
      ],
    },
  ],
};
export const Libraries = {
  id: "crypto_libraries",
  name: "Implementation Libraries",
  nodes: [
    {
      id: "platform_crypto",
      name: "Platform Cryptography",
      nodes: [
        { id: "corecrypto", name: "Apple CoreCrypto / CommonCrypto", nodes: [] },
        { id: "cng", name: "Windows CNG / bcrypt", nodes: [] },
        { id: "android_keystore", name: "Android Keystore", nodes: [] },
        { id: "webcrypto", name: "WebCrypto API (browser)", nodes: [] },
      ],
    },
    {
      id: "low_level",
      name: "Low-Level Libraries",
      nodes: [
        { id: "openssl", name: "OpenSSL (C)", nodes: [] },
        { id: "boringssl", name: "BoringSSL (Google, TLS-focused)", nodes: [] },
        { id: "libressl", name: "LibreSSL (OpenBSD fork)", nodes: [] },
        { id: "wolfssl", name: "WolfSSL (embedded)", nodes: [] },
        { id: "mbedtls", name: "mbedTLS (ARM)", nodes: [] },
        { id: "nss", name: "NSS (Mozilla)", nodes: [] },
        { id: "botan", name: "Botan (C++)", nodes: [] },
        { id: "crypto_pp", name: "Crypto++ (C++)", nodes: [] },
        { id: "tinycrypt", name: "tinycrypt (IoT)", nodes: [] },
        { id: "libgcrypt", name: "Libgcrypt (GNUPG)", nodes: [] },
        { id: "nettle", name: "Nettle (GnuTLS)", nodes: [] },
        { id: "liboqs", name: "liboqs (Post-Quantum)", nodes: [] },
        { id: "rustcrypto", name: "RustCrypto crates", nodes: [] },
        { id: "rustls", name: "rustls (TLS in Rust)", nodes: [] },
        { id: "s2n_tls", name: "s2n-tls (AWS)", nodes: [] },
      ],
    },
    {
      id: "high_level",
      name: "High-Level Libraries and Frameworks",
      nodes: [
        { id: "libsodium", name: "libsodium / NaCl", nodes: [] },
        { id: "tink", name: "Google Tink (multi-language)", nodes: [] },
        { id: "ring", name: "Ring (Rust)", nodes: [] },
        { id: "bouncycastle", name: "BouncyCastle (Java / C#)", nodes: [] },
        { id: "pyca_cryptography", name: "cryptography (Python)", nodes: [] },
        { id: "pynacl", name: "PyNaCl (Python)", nodes: [] },
        { id: "fernet", name: "Fernet (Python symmetric encryption)", nodes: [] },
        { id: "go_crypto", name: "crypto/* (Go standard library)", nodes: [] },
        { id: "node_crypto", name: "Node.js crypto module", nodes: [] },
        { id: "java_jca", name: "Java Cryptography Architecture (JCA)", nodes: [] },
      ],
    },
    {
      id: "format_helpers",
      name: "Format / Protocol-Specific Helpers",
      nodes: [
        { id: "jose", name: "JOSE / JWT / JWE libraries", nodes: [] },
        { id: "asn1_parsers", name: "ASN.1 Parsers (asn1crypto, asn1.js)", nodes: [] },
        { id: "pem_tools", name: "PEM / DER encoders & decoders", nodes: [] },
        { id: "saml_toolkits", name: "SAML Toolkits", nodes: [] },
        { id: "acme_clients", name: "ACME Clients (Let's Encrypt, Certbot)", nodes: [] },
      ],
    },
    {
      id: "language_specific",
      name: "Language-Specific Index",
      nodes: [
        {
          id: "python",
          name: "Python",
          nodes: [
            { id: "pyca_cryptography_ref", name: "cryptography", nodes: [] },
            { id: "pynacl_ref", name: "PyNaCl", nodes: [] },
            { id: "fernet_ref", name: "Fernet", nodes: [] },
            { id: "pyopenssl", name: "PyOpenSSL (OpenSSL wrapper)", nodes: [] },
          ],
        },
        {
          id: "javascript",
          name: "JavaScript / TypeScript",
          nodes: [
            { id: "node_crypto_ref", name: "Node.js crypto", nodes: [] },
            { id: "tweetnacl_js", name: "TweetNaCl.js", nodes: [] },
            { id: "jose_ref", name: "jose / JWT libs", nodes: [] },
            { id: "cryptojs", name: "CryptoJS", nodes: [] },
          ],
        },
        {
          id: "go",
          name: "Go",
          nodes: [
            { id: "go_crypto_ref", name: "crypto/* std lib", nodes: [] },
            { id: "xcrypto_tls", name: "x/crypto/tls", nodes: [] },
          ],
        },
        {
          id: "rust",
          name: "Rust",
          nodes: [
            { id: "ring_ref", name: "Ring", nodes: [] },
            { id: "rustcrypto_ref", name: "RustCrypto", nodes: [] },
            { id: "rustls_ref", name: "rustls", nodes: [] },
            { id: "sodiumoxide", name: "sodiumoxide (libsodium wrapper)", nodes: [] },
          ],
        },
        {
          id: "java",
          name: "Java",
          nodes: [
            { id: "bouncycastle_ref", name: "BouncyCastle", nodes: [] },
            { id: "java_jca_ref", name: "JCA", nodes: [] },
          ],
        },
        {
          id: "csharp",
          name: "C# / .NET",
          nodes: [
            { id: "dotnet_crypto", name: "System.Security.Cryptography", nodes: [] },
            { id: "bouncycastle_dotnet", name: "BouncyCastle (C# port)", nodes: [] },
          ],
        },
      ],
    },
  ],
};

export const TestingTools = {
  id: "crypto_testing",
  name: "Testing and Misuse Detection",
  nodes: [
    {
      id: "misuse_detection",
      name: "Static Misuse Detection",
      nodes: [
        { id: "wycheproof",     name: "Wycheproof (Google test suite)", nodes: [] },
        { id: "cryptolint",     name: "CryptoLint (C static analyzer)", nodes: [] },
        { id: "cryptoguard",    name: "CryptoGuard (Java analyzer)", nodes: [] },
        { id: "semgrep_crypto", name: "Semgrep Crypto Rules", nodes: [] },
      ],
    },
    {
      id: "dynamic_analysis",
      name: "Dynamic Analysis",
      nodes: [
        { id: "crylogger", name: "CryLogger (dynamic misuse logger)", nodes: [] },
        { id: "cifuzz",    name: "CIFuzz (CI fuzzing tool)", nodes: [] },
      ],
    },
    {
      id: "fuzzing_tools",
      name: "Fuzzing and Runtime Testing",
      nodes: [
        { id: "libfuzzer",    name: "libFuzzer", nodes: [] },
        { id: "afl",          name: "AFL ", nodes: [] },
        { id: "aflplusplus",  name: "AFL++", nodes: [] },
        { id: "honggfuzz",    name: "honggfuzz", nodes: [] },
        { id: "oss_fuzz",     name: "OSS-Fuzz ", nodes: [] },
        { id: "tls_fuzzer",   name: "TLS-Fuzzer", nodes: [] },
        { id: "boring_fuzz",  name: "BORING-Fuzz ", nodes: [] },
      ],
    },
    {
      id: "side_channel_tools",
      name: "Side-Channel Analysis",
      nodes: [
        { id: "ctgrind",     name: "ctgrind ", nodes: [] },
        { id: "ct_fuzz",     name: "ct-fuzz ", nodes: [] },
        { id: "maskverif",   name: "MaskVerif ", nodes: [] },
        { id: "faude",       name: "Faude", nodes: [] },
      ],
    },
    {
      id: "randomness_tests",
      name: "Randomness and Conformance Testing",
      nodes: [
        { id: "nist_sts",     name: "NIST STS", nodes: [] },
        { id: "dieharder",    name: "DieHarder", nodes: [] },
        { id: "practrand",    name: "PractRand", nodes: [] },
        { id: "ent",          name: "ENT ", nodes: [] },
        { id: "test_vectors", name: "Standard Test Vectors", nodes: [] },
      ],
    },
  ],
};

export const VerificationTools = {
  id: "crypto_verification",
  name: "Formal Verification and Analysis",
  nodes: [
    {
      id: "theorem_provers",
      name: "General Theorem Provers",
      nodes: [
        { id: "coq",            name: "Coq / FCF / CertiCrypt", nodes: [] },
        { id: "isabelle_hol",   name: "Isabelle/HOL (CryptoHOL)", nodes: [] },
        { id: "pvs",            name: "PVS / SPARK", nodes: [] },
        { id: "lean",           name: "Lean (Mathlib)", nodes: [] },
        { id: "why3",           name: "Why3 / WhyML", nodes: [] },
      ],
    },
    {
      id: "crypto_specific_frameworks",
      name: "Crypto Proof Frameworks",
      nodes: [
        { id: "easycrypt",          name: "EasyCrypt", nodes: [] },
        { id: "cryptoverif",        name: "CryptoVerif", nodes: [] },
        { id: "fstar",              name: "F* / EverCrypt", nodes: [] },
        { id: "fiat_cryptography",  name: "Fiat Cryptography", nodes: [] },
      ],
    },
    {
      id: "symbolic_protocol_verifiers",
      name: "Symbolic Verifiers",
      nodes: [
        { id: "proverif",    name: "ProVerif", nodes: [] },
        { id: "tamarin",     name: "Tamarin Prover", nodes: [] },
        { id: "scyther",     name: "Scyther", nodes: [] },
        { id: "avispa",      name: "AVISPA (OFMC, CL-AtSe)", nodes: [] },
        { id: "maude_npa",   name: "Maude-NPA", nodes: [] },
      ],
    },
    {
      id: "verified_implementations",
      name: "Verified Implementations & Compilers",
      nodes: [
        { id: "kremlin",      name: "KreMLin", nodes: [] },
        { id: "hacl_star",    name: "HACL*", nodes: [] },
        { id: "evercrypt",    name: "EverCrypt", nodes: [] },
        { id: "vale",         name: "Vale ", nodes: [] },
        { id: "ct_verif",     name: "Ct-verif / Micromega ", nodes: [] },
        { id: "klee",         name: "KLEE ", nodes: [] },
        { id: "maskverif",    name: "MaskVerif ", nodes: [] },
      ],
    },
  ],
};



export const EncodingFormats = {
  id: "encoding_formats",
  name: " Encoding Formats",
  nodes: [
    {
      id: "binary_encoding",
      name: "Binary Encoding Formats",
      nodes: [
        { id: "asn1", name: "ASN.1 (Abstract Syntax Notation One)", nodes: [] },
        { id: "der", name: "DER (Distinguished Encoding Rules)", nodes: [] },
        { id: "ber", name: "BER (Basic Encoding Rules)", nodes: [] },
        { id: "cer", name: "CER (Canonical Encoding Rules)", nodes: [] },
        { id: "cose", name: "COSE (CBOR Object Signing and Encryption)", nodes: [] },
        { id: "cbor", name: "CBOR (Concise Binary Object Representation)", nodes: [] },
      ],
    },
    {
      id: "textual_encoding",
      name: "Textual Encoding Formats",
      nodes: [
        { id: "pem", name: "PEM (Privacy Enhanced Mail)", nodes: [] },
        { id: "base64", name: "Base64 / Base64URL", nodes: [] },
        { id: "hex", name: "Hexadecimal (e.g. SHA-256 digests)", nodes: [] },
        { id: "armor", name: "ASCII Armor (PGP style)", nodes: [] },
      ],
    },
    {
      id: "key_cert_formats",
      name: "Key and Certificate Formats",
      nodes: [
        { id: "x509", name: "X.509 Certificates", nodes: [] },
        { id: "pkcs1", name: "PKCS#1 (RSA keys)", nodes: [] },
        { id: "pkcs8", name: "PKCS#8 (Private Key Info)", nodes: [] },
        { id: "spki", name: "SPKI (Subject Public Key Info)", nodes: [] },
        { id: "jwk", name: "JWK (JSON Web Key)", nodes: [] },
        { id: "ssh_pub", name: "OpenSSH Public Key Format", nodes: [] },
      ],
    },
    {
      id: "token_signature",
      name: "Signature / Token Formats",
      nodes: [
        { id: "jwt", name: "JWT (JSON Web Token)", nodes: [] },
        { id: "jws", name: "JWS (JSON Web Signature)", nodes: [] },
        { id: "jwe", name: "JWE (JSON Web Encryption)", nodes: [] },
        { id: "macaroons", name: "Macaroons (Authorization tokens)", nodes: [] },
      ],
    },
    {
      id: "protocol_encodings",
      name: "Encoding Formats for Protocols",
      nodes: [
        { id: "tls_records", name: "TLS Records (binary framing)", nodes: [] },
        { id: "ssh_packets", name: "SSH Binary Packet Format", nodes: [] },
        { id: "pgp_packet", name: "OpenPGP Packet Format", nodes: [] },
        { id: "dnssec_format", name: "DNSSEC Resource Record Format", nodes: [] },
      ],
    },
    {
      id: "legacy_special",
      name: "Legacy / Specialized Encodings",
      nodes: [
        { id: "asn1_per", name: "ASN.1 PER (Packed Encoding Rules)", nodes: [] },
        { id: "asn1_xer", name: "ASN.1 XER (XML Encoding Rules)", nodes: [] },
        { id: "xdr", name: "XDR (External Data Representation)", nodes: [] },
        { id: "bencode", name: "Bencode (BitTorrent)", nodes: [] },
        { id: "capnp", name: "Cap’n Proto (experimental use)", nodes: [] },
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
            { id: "gf_q25519", name: "GF(p) for Curve25519", nodes: [] },
            { id: "gf_2n", name: "Binary Fields (GF(2^n))", nodes: [] },
            { id: "modp_arithmetic", name: "Integers mod p (Finite Field Arithmetic)", nodes: [] },
          ],
        },
        {
          id: "ring_structures",
          name: "Rings and Modules",
          nodes: [
            { id: "modn_arithmetic", name: "Integers mod n (Ring Arithmetic)", nodes: [] },
            { id: "poly_ring_mod_fx", name: "Polynomial Rings (mod f(x))", nodes: [] },
            { id: "module_over_zq", name: "Modules over Z_q[x]/(f(x))", nodes: [] },
          ],
        },
        {
          id: "groups",
          name: "Groups (Cyclic / Abelian / Pairings)",
          nodes: [
            { id: "z_star_n", name: "Z*_n (Multiplicative Modulo n)", nodes: [] },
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
            { id: "ed25519", name: "Ed25519", nodes: [] },
            { id: "curve448", name: "Curve448", nodes: [] },
            { id: "bls12381", name: "BLS12-381", nodes: [] },
          ],
        },
        {
          id: "supersingular_isogenies",
          name: "Supersingular Isogeny Graphs",
          nodes: [
            { id: "sidh_graphs", name: "SIDH Parameter Graphs", nodes: [] },
            { id: "csidh_graphs", name: "CSIDH Parameter Sets", nodes: [] },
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
            { id: "kyber_lattice", name: "Kyber Parameters", nodes: [] },
            { id: "dilithium_lattice", name: "Dilithium Parameters", nodes: [] },
            { id: "saber_lattice", name: "Saber Parameters", nodes: [] },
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
      ],
    },
    {
      id: "multivariate_structures",
      name: "Multivariate Systems",
      nodes: [
        { id: "mq_systems", name: "Multivariate Quadratic Systems", nodes: [] },
        { id: "rainbow_mq", name: "Rainbow Parameters", nodes: [] },
        { id: "gemss", name: "GeMSS Parameters", nodes: [] },
      ],
    },
    {
      id: "protocol_structures",
      name: "Interactive Protocol Structures",
      nodes: [
        { id: "zero_knowledge_structure", name: "ZK Protocol Structures (e.g., Sigma Protocols)", nodes: [] },
        { id: "commitment_schemes", name: "Commitment Scheme Models", nodes: [] },
        { id: "proof_system_models", name: "Proof Systems (e.g., SNARKs, STARKs)", nodes: [] },
        { id: "coin_flipping", name: "Coin Flipping / Random Beacon Structures", nodes: [] },
      ],
    },
  ],
};
export const FormalSecurityModels = {
  id: "formal_security_models",
  name: "Formal Security Models",
  nodes: [
    {
      id: "encryption",
      name: "Encryption",
      nodes: [
        { id: "ind_cpa",      name: "IND-CPA", nodes: [] },
        { id: "ind_cca1",     name: "IND-CCA1", nodes: [] },
        { id: "ind_cca2",     name: "IND-CCA2", nodes: [] },
        { id: "ind_cpa_kem",  name: "IND-CPA-KEM", nodes: [] },
        { id: "ind_cca2_kem", name: "IND-CCA2-KEM", nodes: [] },
        { id: "nm_cpa",       name: "NM-CPA", nodes: [] },
        { id: "nm_cca",       name: "NM-CCA", nodes: [] }
      ],
    },
    {
      id: "authenticated_encryption",
      name: "AEAD",
      nodes: [
        { id: "ae_ind_cpa_int_ctxt", name: "AE-IND-CPA + INT-CTXT", nodes: [] }
      ],
    },
    {
      id: "message_authentication",
      name: "MAC",
      nodes: [
        { id: "uf_cma_mac", name: "UF-CMA (MACs)", nodes: [] }
      ],
    },
    {
      id: "signature_models",
      name: "Digital Signature",
      nodes: [
        { id: "euf_cma", name: "EUF-CMA", nodes: [] },
        { id: "suf_cma", name: "SUF-CMA", nodes: [] }
      ],
    },
    {
      id: "pseudorandomness",
      name: "Pseudorandomness",
      nodes: [
        { id: "prf_security", name: "PRF Security", nodes: [] },
        { id: "prp_security", name: "PRP Security", nodes: [] },
        { id: "prg_security", name: "PRG Security", nodes: [] }
      ],
    },
    {
      id: "idealized_models",
      name: "Idealized Assumption",
      nodes: [
        { id: "random_oracle_model", name: "Random Oracle Model", nodes: [] }
      ],
    },
    {
      id: "key_exchange",
      name: "Key Exchange",
      nodes: [
        { id: "ake_security", name: "AKE Security", nodes: [] },
        { id: "ck_model", name: "Canetti–Krawczyk (CK) Model", nodes: [] },
        { id: "acce_model", name: "ACCE Model", nodes: [] },
        { id: "weak_dh_model", name: "Weak DH Security Model", nodes: [] }
      ],
    },
    {
      id: "commitment_models",
      name: "Commitment Security",
      nodes: [
        { id: "ind_coa", name: "IND-COA (Chosen Opening Attacks)", nodes: [] }
      ],
    },
    {
      id: "zk_models",
      name: "Zero-Knowledge",
      nodes: [
        { id: "zk_simulation",    name: "Zero-Knowledge Simulation Soundness", nodes: [] },
        { id: "zk_aok",           name: "ZK Argument of Knowledge (AoK)", nodes: [] },
        { id: "zk_statistical",   name: "Statistical Zero-Knowledge", nodes: [] },
        { id: "zk_computational", name: "Computational Zero-Knowledge", nodes: [] }
      ],
    },
    {
      id: "composability_models",
      name: "Protocol Composability",
      nodes: [
        { id: "uc_model",     name: "UC Model (Universal Composability)", nodes: [] },
        { id: "guc_model",    name: "GUC Model (Generalized UC)", nodes: [] },
        { id: "fuc_model",    name: "F-UC Model (Functional UC)", nodes: [] },
        { id: "rsim_model",   name: "Reactive Simulatability (RSIM)", nodes: [] }
      ],
    },
    {
      id: "leakage_privacy",
      name: "Leakage & Privacy",
      nodes: [
        { id: "priv_oram", name: "PRIV (Privacy for ORAM/PIR)", nodes: [] }
        // Future: add differential privacy, leakage resilience
      ],
    }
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
        { id: "sidh", name: "Supersingular Isogeny Problem (SIDH)", nodes: [] },
        { id: "sscdh", name: "Supersingular CDH (SSCDH)", nodes: [] },
        { id: "csidh", name: "CSIDH Class Group Action", nodes: [] },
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
      id: "idealized_models",
      name: "Idealized Models",
      nodes: [
        { id: "random_oracle", name: "Random Oracle Model (ROM)", nodes: [] },
        { id: "ideal_cipher", name: "Ideal Cipher Model", nodes: [] },
        { id: "generic_group", name: "Generic Group Model", nodes: [] }
      ]
    },
    {
      id: "zk_commitments",
      name: "Commitments and Proof Systems",
      nodes: [
        { id: "zk_soundness", name: "Zero-Knowledge Proof Soundness", nodes: [] },
        { id: "kzg_opening", name: "Polynomial Commitment Opening (KZG)", nodes: [] }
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
  id: "design_trust_models",
  name: "Design and Trust Models",
  nodes: [
    {
      id: "adversarial_models",
      name: "Adversary Models",
      nodes: [
        {
          id: "by_capability",
          name: "By Capability",
          nodes: [
            { id: "honest_but_curious", name: "Honest-but-Curious (Semi-Honest)", nodes: [] },
            { id: "malicious", name: "Malicious Adversary", nodes: [] },
            { id: "covert", name: "Covert Adversary", nodes: [] }
          ]
        },
        {
          id: "by_positioning",
          name: "By Positioning or Adaptivity",
          nodes: [
            { id: "static", name: "Static Adversary", nodes: [] },
            { id: "adaptive", name: "Adaptive Adversary", nodes: [] },
            { id: "insider", name: "Insider Attacker", nodes: [] },
            { id: "quantum", name: "Quantum Adversary", nodes: [] }
          ]
        }
      ]
    },
    {
      id: "participant_models",
      name: "Participant & Authority Trust",
      nodes: [
        { id: "trusted_setup", name: "Trusted Setup Assumption", nodes: [] },
        { id: "no_trusted_setup", name: "Transparent Setup", nodes: [] },
        { id: "semi_trusted_authority", name: "Semi-Trusted Authorities", nodes: [] },
        { id: "multi_party_computation", name: "Threshold / MPC Trust Model", nodes: [] }
      ]
    },
    {
      id: "network_assumptions",
      name: "Network & Communication Assumptions",
      nodes: [
        { id: "secure_channels", name: "Secure Channels ", nodes: [] },
        { id: "authenticated_channels", name: "Authenticated Channels", nodes: [] },
        { id: "global_clock", name: "Global Time / Clock Assumption", nodes: [] }
      ]
    },
    {
      id: "setup_models",
      name: "Setup and Environment Models",
      nodes: [
        { id: "crs_model", name: "Common Reference String (CRS) Model", nodes: [] },
        { id: "randomness_model", name: "Randomness Generation Assumption", nodes: [] }
      ]
    },
    {
      id: "failure_resilience",
      name: "Failure and Resilience Models",
      nodes: [
        { id: "fail_secure", name: "Fail-Secure", nodes: [] },
        { id: "fail_open", name: "Fail-Open", nodes: [] },
        { id: "robustness", name: "Robustness to Faults or Corruption", nodes: [] },
        { id: "leakage_resilience", name: "Leakage Resilience", nodes: [] }
      ]
    }
  ]
};



/**
 * Compact + **complete** catalogue of formal cryptographic goals.
 * 34 leaf-level notions → 34 cheat-sheets.
 * “DoS-Resistance” has been merged into Robustness (not a separate sheet).
 */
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
            { id: "ind_cca", name: "IND-CCA", description: "Adaptive chosen-ciphertext indistinguishability." },
            { id: "perfect_secrecy", name: "Perfect Secrecy", description: "Shannon confidentiality (OTP)." },
            { id: "forward_secrecy", name: "Forward Secrecy", description: "Past keys safe after compromise." },
            { id: "post_compromise_security", name: "Post-Compromise Security", description: "Healing after state exposure." }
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
            { id: "collision_resistance",       name: "Collision Resistance",       description: "Find two equal digests." },
            { id: "preimage_resistance",        name: "Pre-image Resistance",       description: "Invert a given digest." },
            { id: "second_preimage_resistance", name: "Second-Pre-image Resistance", description: "Match a chosen digest." },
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
            { id: "misuse_resistance", name: "Misuse Resistance", description: "Nonce/IV re-use security (SIV, deterministic AEAD)." }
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
      id: "reduction_styles",
      name: "Reduction Styles",
      nodes: [
        { id: "tight_reduction", name: "Tight Reduction", nodes: [] },
        { id: "loose_reduction", name: "Loose Reduction", nodes: [] },
        { id: "black_box", name: "Black-Box Reduction", nodes: [] },
        { id: "non_black_box", name: "Non-Black-Box Techniques", nodes: [] },
        { id: "reduction_to_hardness", name: "Reduction to Assumption (e.g. LWE)", nodes: [] },
        { id: "reduction_to_model", name: "Reduction to Idealized Model (e.g. ROM)", nodes: [] },
      ],
    },
    {
      id: "idealized_models",
      name: "Idealized Models",
      nodes: [
        { id: "random_oracle", name: "Random Oracle Model (ROM)", nodes: [] },
        { id: "generic_group", name: "Generic Group Model", nodes: [] },
        { id: "ideal_cipher_model", name: "Ideal Cipher Model", nodes: [] },
        { id: "crs_model", name: "Common Reference String (CRS) Model", nodes: [] },
        { id: "algebraic_group_model", name: "Algebraic Group Model", nodes: [] },
      ],
    },
    {
      id: "simulation_frameworks",
      name: "Simulation-Based Proofs",
      nodes: [
        { id: "simulation_soundness", name: "Simulation Soundness", nodes: [] },
        { id: "zero_knowledge_simulation", name: "Zero-Knowledge Simulation", nodes: [] },
        { id: "simulatability", name: "Simulatability in UC Framework", nodes: [] },
        { id: "straight_line_extractor", name: "Straight-Line Extractor", nodes: [] },
        { id: "rewinding", name: "Rewinding Techniques", nodes: [] },
      ],
    },
    {
      id: "composability_models",
      name: "Composability Models",
      nodes: [
        { id: "uc_model", name: "Universal Composability (UC)", nodes: [] },
        { id: "guc_model", name: "Generalized UC (GUC)", nodes: [] },
        { id: "juc_model", name: "Joint UC (JUC)", nodes: [] },
        { id: "bn_model", name: "BN Model (Ben-Or–Nissim)", nodes: [] },
      ],
    },
    {
      id: "proof_techniques",
      name: "Common Proof Techniques",
      nodes: [
        { id: "hybrid_arguments", name: "Hybrid Argument", nodes: [] },
        { id: "sequence_of_games", name: "Sequence of Games", nodes: [] },
        { id: "forking_lemma", name: "Forking Lemma", nodes: [] },
        { id: "rewinding_extractor", name: "Rewinding Extractor", nodes: [] },
        { id: "algebraic_manipulation_detection", name: "Algebraic Manipulation Detection (AMD)", nodes: [] },
      ],
    },
  ],
};


export const KeyManagementEntropy = {
  id: "key_management_entropy",
  name: "Key Management",
  description: "Generate, protect, and rotate keys using secure randomness and trusted storage.",
  nodes: [
    {
      id: "key_wrapping",
      name: "Key-Wrapping Algorithms",
      nodes: [
        { id: "aes_kw", name: "AES-KW ", nodes: [] },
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
        { id: "revocation_lists", name: "Revocation Lists (CRL, OCSP)", nodes: [] },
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
        { id: "ct_memcmp", name: "Safe memcmp / memeq (e.g., OpenSSL CRYPTO_memcmp)", nodes: [] },
        { id: "avoid_branching", name: "Branchless Cryptographic Code", nodes: [] },
      ],
    },
    {
      id: "masking_defenses",
      name: "Masking and Blinding Techniques",
      nodes: [
        { id: "blinding", name: "RSA / ECC Blinding", nodes: [] },
        { id: "secret_sharing_masks", name: "Masked Arithmetic (ZK, MPC)", nodes: [] },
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


export const StandardsByTopic = {
  id: "crypto_standards",
  name: "Standards by Topic",
  nodes: [
    {
      id: "crypto_modules",
      name: "Cryptographic Modules",
      nodes: [
        { id: "fips140_3", name: "FIPS 140-3", nodes: [] },
        { id: "iso19790", name: "ISO/IEC 19790", nodes: [] },
        { id: "bsi_tr_03116", name: "BSI TR-03116", nodes: [] },
      ],
    },
    {
      id: "symmetric_crypto",
      name: "Symmetric Encryption",
      nodes: [
        { id: "fips197", name: "FIPS 197 (AES)", nodes: [] },
        { id: "nist800_38a", name: "NIST SP 800-38A (Block Cipher Modes)", nodes: [] },
        { id: "iso18033", name: "ISO/IEC 18033", nodes: [] },
      ],
    },
    {
      id: "asymmetric_crypto",
      name: "Asymmetric Crypto and KEMs",
      nodes: [
        { id: "nist800_56a", name: "NIST SP 800-56A (Finite Field and ECC Key Exchange)", nodes: [] },
        { id: "nist800_56b", name: "NIST SP 800-56B (RSA Encryption)", nodes: [] },
        { id: "iso14888", name: "ISO/IEC 14888 (Digital Signatures)", nodes: [] },
        { id: "iso18033_2", name: "ISO/IEC 18033-2 (Asymmetric Ciphers)", nodes: [] },
      ],
    },
    {
      id: "aead_modes",
      name: "AEAD and Authenticated Encryption",
      nodes: [
        { id: "nist800_38d", name: "NIST SP 800-38D (GCM)", nodes: [] },
        { id: "nist800_38e", name: "NIST SP 800-38E (XTS)", nodes: [] },
        { id: "iso19772", name: "ISO/IEC 19772", nodes: [] },
      ],
    },
    {
      id: "randomness_kdf",
      name: "Randomness and Key Derivation",
      nodes: [
        { id: "nist800_90a", name: "NIST SP 800-90A (DRBGs)", nodes: [] },
        { id: "nist800_108", name: "NIST SP 800-108 (KDFs in CTR/HMAC modes)", nodes: [] },
        { id: "nist800_133", name: "NIST SP 800-133 (Key Generation)", nodes: [] },
      ],
    },
    {
      id: "protocols_encoding",
      name: "Protocols and Encoding",
      nodes: [
        { id: "rfc5280", name: "RFC 5280 (X.509 Certificates)", nodes: [] },
        { id: "rfc7515", name: "RFC 7515 (JWS)", nodes: [] },
        { id: "rfc7516", name: "RFC 7516 (JWE)", nodes: [] },
        { id: "rfc7517", name: "RFC 7517 (JWK)", nodes: [] },
        { id: "rfc9180", name: "RFC 9180 (Hybrid Public Key Encryption)", nodes: [] },
        { id: "rfc8446", name: "RFC 8446 (TLS 1.3)", nodes: [] },
      ],
    },
    {
      id: "post_quantum",
      name: "Post-Quantum Cryptography",
      nodes: [
        mlkem,
        mldsa,
        slhdsa,
        { id: "etsi_qsc", name: "ETSI Quantum-Safe Cryptography (QSC)", nodes: [] },
      ],
    },
  ],
};
