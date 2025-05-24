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
                { id: "3des", name: "3DES", status: "legacy", nodes: [] },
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
                { id: "kyber", name: "Kyber (ML-KEM)", nodes: [] },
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
                { id: "dilithium", name: "Dilithium", nodes: [] },
                { id: "falcon", name: "Falcon", nodes: [] },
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
              name: "Kyber Family",
              nodes: [
                { id: "kyber512", name: "Kyber-512", nodes: [] },
                { id: "kyber768", name: "Kyber-768", nodes: [] },
                { id: "kyber1024", name: "Kyber-1024", nodes: [] },
                { id: "mlkem", name: "ML-KEM", nodes: [] },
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
            { id: "sike", name: "SIKE", nodes: [] },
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
        { id: "dilithium", name: "Dilithium", nodes: [] },
        { id: "falcon", name: "Falcon", nodes: [] },
        { id: "sphincs_plus", name: "SPHINCS+", nodes: [] },
        { id: "sphincs_haraka", name: "SPHINCS+ (Haraka)", nodes: [] },
        { id: "xmss", name: "XMSS", nodes: [] },
        { id: "lms_hss", name: "LMS / HSS", nodes: [] },
      ],
    },
    {
      id: "hash_based",
      name: "Hash-based",
      nodes: [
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
  name: "Modes of Operation ",
  nodes: [
    {
      id: "basic_block_modes",
      name: "Basic Block Modes",
      nodes: [
        { id: "ecb", name: "ECB", nodes: [] },
        { id: "cbc", name: "CBC", nodes: [] },
        { id: "pcbc", name: "PCBC", nodes: [] },
        { id: "cfb", name: "CFB", nodes: [] },
        { id: "ofb", name: "OFB", nodes: [] },
      ],
    },
    {
      id: "stream_like",
      name: "Stream-like Modes",
      nodes: [
        { id: "ctr", name: "CTR", nodes: [] },
      ],
    },
    {
      id: "aead",
      name: "AEAD Modes",
      nodes: [
        { id: "gcm", name: "GCM ", nodes: [] },
        { id: "ccm", name: "CCM", nodes: [] },
        { id: "eax", name: "EAX", nodes: [] },
        { id: "cwc", name: "CWC", nodes: [] },
        { id: "ocb", name: "OCB ", nodes: [] },
        { id: "aez", name: "AEZ", nodes: [] },
      ],
    },
    {
      id: "siv_based",
      name: "SIV-Based AEAD Modes",
      nodes: [
        { id: "siv", name: "SIV", nodes: [] },
        { id: "gcm_siv", name: "GCM-SIV", nodes: [] },
        { id: "hs1_siv", name: "HS1-SIV", nodes: [] },
      ],
    },
    {
      id: "tweakable_modes",
      name: "Tweakable Modes",
      nodes: [
        { id: "xts", name: "XTS", nodes: [] },
      ],
    },
    {
      id: "experimental_misc",
      name: "Legacy / Experimental",
      nodes: [
        { id: "hbsh", name: "HBSH", nodes: [] },
      ],
    },
  ],
};


export const PaddingSchemes = {
  id: "padding_schemes",
  name: "Padding Schemes",
  nodes: [
    {
      id: "block_cipher_padding",
      name: "Block Cipher Padding",
      nodes: [
        { id: "pkcs7", name: "PKCS#7", nodes: [] },
        { id: "iso10126", name: "ISO/IEC 10126", nodes: [] },
        { id: "ansix923", name: "ANSI X.923", nodes: [] },
        { id: "zero_padding", name: "Zero Padding", nodes: [] },
        { id: "bit_padding", name: "Bit Padding (1 followed by 0s)", nodes: [] },
      ],
    },
    {
      id: "asymmetric_padding",
      name: "Public-Key Padding",
      nodes: [
        { id: "pkcs1_v15", name: "PKCS#1 v1.5 (Encryption)", nodes: [] },
        { id: "pkcs1_v15_sig", name: "PKCS#1 v1.5 (Signature)", nodes: [] },
        { id: "pss", name: "RSA-PSS", nodes: [] },
      ],
    },
    {
      id: "probabilistic_padding",
      name: "Probabilistic / OAEP-based",
      nodes: [
        { id: "oaep", name: "RSA-OAEP", nodes: [] },
        { id: "rsa_oaep_sha256", name: "RSA-OAEP with SHA-256", nodes: [] },
        { id: "rsa_oaep_sha3", name: "RSA-OAEP with SHA-3", nodes: [] },
      ],
    },
    {
      id: "deterministic_hash_padding",
      name: "Deterministic / Hash-based",
      nodes: [
        { id: "emsa_pkcs1_v15", name: "EMSA-PKCS1-v1_5", nodes: [] },
        { id: "emsa_pss", name: "EMSA-PSS", nodes: [] },
      ],
    },
    {
      id: "auth_padding",
      name: "Message Authentication Padding",
      nodes: [
        { id: "iso9797_1_pad1", name: "ISO/IEC 9797-1 Padding Method 1", nodes: [] },
        { id: "iso9797_1_pad2", name: "ISO/IEC 9797-1 Padding Method 2", nodes: [] },
        { id: "cmac_padding", name: "CMAC Padding", nodes: [] },
      ],
    },
    {
      id: "misc_legacy",
      name: "Legacy / Non-standard",
      nodes: [
        { id: "tls_mac_pad", name: "TLS MAC Padding", nodes: [] },
        { id: "ssh_padding", name: "SSH Binary Packet Padding", nodes: [] },
      ],
    },
  ],
};


export const BlockCiphers = {
  id: "block_ciphers",
  name: "Block Ciphers",
  nodes: [
    {
      id: "standardized",
      name: "Standardized / Widely Deployed",
      nodes: [
        { id: "aes", name: "AES (Rijndael)", nodes: [] },
        { id: "camellia", name: "Camellia", nodes: [] },
        { id: "aria", name: "ARIA", nodes: [] },
        { id: "serpent", name: "Serpent", nodes: [] },
        { id: "twofish", name: "Twofish", nodes: [] },
      ],
    },
    {
      id: "lightweight",
      name: "Lightweight Block Ciphers",
      nodes: [
        { id: "present", name: "PRESENT", nodes: [] },
        { id: "gift", name: "GIFT", nodes: [] },
        { id: "led", name: "LED", nodes: [] },
        { id: "prince", name: "PRINCE", nodes: [] },
        { id: "simeck", name: "SIM-ECK", nodes: [] },
        { id: "simon", name: "SIMON", nodes: [] },
        { id: "speck", name: "SPECK", nodes: [] },
        { id: "klein", name: "KLEIN", nodes: [] },
      ],
    },
    {
      id: "legacy",
      name: "Legacy / Historic",
      nodes: [
        { id: "des", name: "DES", nodes: [] },
        { id: "3des", name: "3DES / Triple DES", nodes: [] },
        { id: "blowfish", name: "Blowfish", nodes: [] },
        { id: "cast5", name: "CAST-128 (CAST5)", nodes: [] },
        { id: "idea", name: "IDEA", nodes: [] },
        { id: "rc5", name: "RC5", nodes: [] },
        { id: "rc6", name: "RC6", nodes: [] },
        { id: "mmb", name: "MMB", nodes: [] },
      ],
    },
    {
      id: "sponge_permutation",
      name: "Sponge / Permutation-based Constructions",
      nodes: [
        { id: "keccakf", name: "Keccak-f (used in SHA-3 / sponge)", nodes: [] },
        { id: "gimli", name: "Gimli", nodes: [] },
        { id: "ascon", name: "Ascon Permutation", nodes: [] },
        { id: "xoodyak", name: "Xoodyak", nodes: [] },
        { id: "quark", name: "Quark", nodes: [] },
        { id: "drygascon", name: "DryGASCON", nodes: [] },
      ],
    },
    {
      id: "experimental",
      name: "Academic / Experimental Designs",
      nodes: [
        { id: "anubis", name: "Anubis", nodes: [] },
        { id: "noekeon", name: "Noekeon", nodes: [] },
        { id: "shark", name: "SHARK", nodes: [] },
        { id: "fantomas", name: "Fantomas", nodes: [] },
        { id: "kalyna", name: "Kalyna (Ukraine)", nodes: [] },
      ],
    },
    {
      id: "national",
      name: "National / Regional Standards",
      nodes: [
        { id: "seed", name: "SEED (Korea)", nodes: [] },
        { id: "sm4", name: "SM4 (China)", nodes: [] },
        { id: "kuznyechik", name: "Kuznyechik (Russia)", nodes: [] },
        { id: "magma", name: "Magma / GOST 28147-89 (Russia)", nodes: [] },
      ],
    },
  ],
};

export const StreamCiphers = {
  id: "stream_ciphers",
  name: "Stream Ciphers",
  nodes: [
    {
      id: "modern_stream",
      name: "Modern Stream Ciphers",
      nodes: [
        { id: "chacha20", name: "ChaCha20", nodes: [] },
        { id: "salsa20", name: "Salsa20", nodes: [] },
        { id: "hc128", name: "HC-128", nodes: [] },
        { id: "hc256", name: "HC-256", nodes: [] },
        { id: "rabbit", name: "Rabbit", nodes: [] },
        { id: "grain128a", name: "Grain-128a", nodes: [] },
        { id: "trivium", name: "Trivium", nodes: [] },
      ],
    },
    {
      id: "legacy_stream",
      name: "Legacy Stream Ciphers",
      nodes: [
        { id: "rc4", name: "RC4", nodes: [] },
        { id: "a5_1", name: "A5/1 (GSM)", nodes: [] },
        { id: "a5_2", name: "A5/2 (GSM, broken)", nodes: [] },
        { id: "e0", name: "E0 (Bluetooth)", nodes: [] },
      ],
    },
    {
      id: "stream_synchronous",
      name: "Synchronous Stream Ciphers",
      nodes: [
        { id: "chacha20_sync", name: "ChaCha20 (synchronous)", nodes: [] },
        { id: "hc256_sync", name: "HC-256 (synchronous)", nodes: [] },
      ],
    },
    {
      id: "stream_block_constructed",
      name: "Stream Ciphers Built from Block Ciphers",
      nodes: [
        { id: "ctr_mode", name: "CTR Mode (e.g., AES-CTR)", nodes: [] },
        { id: "ofb_mode", name: "OFB Mode", nodes: [] },
        { id: "cfb_mode", name: "CFB Mode", nodes: [] },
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
      name: "AEAD from Block Ciphers",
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
      name: "AEAD from Stream Ciphers",
      nodes: [
        { id: "chacha20_poly1305", name: "ChaCha20-Poly1305", nodes: [] },
        { id: "xchacha20_poly1305", name: "XChaCha20-Poly1305", nodes: [] },
      ],
    },
    {
      id: "sponge_based_aead",
      name: "Sponge / Permutation-based AEAD",
      nodes: [
        { id: "ascon128a", name: "Ascon-128a (NIST Lightweight)", nodes: [] },
        { id: "xoodyak", name: "Xoodyak AEAD", nodes: [] },
        { id: "drygascon", name: "DryGASCON", nodes: [] },
        { id: "elephant", name: "Elephant", nodes: [] },
      ],
    },
    {
      id: "deterministic_aead",
      name: "Deterministic AEAD (SIV-based)",
      nodes: [
        { id: "siv", name: "SIV (Synthetic IV)", nodes: [] },
        { id: "hs1_siv", name: "HS1-SIV", nodes: [] },
        { id: "gcm_siv_repeat", name: "AES-GCM-SIV (again, deterministic)", nodes: [] },
      ],
    },
  ],
};



export const SymmetricAlgorithms = {
  id: "symmetric_algorithms",
  name: "Block Ciphers",
  nodes: [
    {
      id: "aes",
      name: "AES-based Algorithms",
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
      ],
    },
    {
      id: "lightweight",
      name: "Lightweight Block Cipher Algorithms",
      nodes: [
        { id: "present_ctr", name: "PRESENT-CTR", nodes: [] },
        { id: "gift_cbc", name: "GIFT-CBC", nodes: [] },
        { id: "prince_eax", name: "PRINCE-EAX", nodes: [] },
        { id: "simeck_ofb", name: "SIM-ECK-OFB", nodes: [] },
      ],
    },
    {
      id: "modern_others",
      name: "Camellia / Other Modern Ciphers",
      nodes: [
        { id: "camellia_ctr", name: "Camellia-CTR", nodes: [] },
        { id: "camellia_cbc", name: "Camellia-CBC", nodes: [] },
        { id: "aria_ccm", name: "ARIA-CCM", nodes: [] },
        { id: "aria_gcm", name: "ARIA-GCM", nodes: [] },
      ],
    },
    {
      id: "legacy",
      name: "Legacy Ciphers + Modes",
      nodes: [
        { id: "3des_cbc", name: "3DES-CBC", nodes: [] },
        { id: "blowfish_ecb", name: "Blowfish-ECB", nodes: [] },
        { id: "idea_cbc", name: "IDEA-CBC", nodes: [] },
        { id: "rc5_cfb", name: "RC5-CFB", nodes: [] },
      ],
    },
    {
      id: "sponge",
      name: "Sponge / Permutation-based AEAD",
      nodes: [
        { id: "ascon_128a", name: "Ascon-128a (Sponge AEAD)", nodes: [] },
        { id: "xoodyak", name: "Xoodyak AEAD", nodes: [] },
        { id: "drygascon", name: "DryGASCON", nodes: [] },
        { id: "keccak_sponge", name: "Keccak (Sponge Encryption)", nodes: [] },
      ],
    },
  ],
};


export const Protocols = {
  id: "crypto_protocols",
  name: "Protocols",
  nodes: [
    {
      id: "secure_comm",
      name: "Secure Communication Protocols",
      nodes: [
        { id: "tls", name: "TLS (Transport Layer Security)", nodes: [] },
        { id: "dtls", name: "DTLS (Datagram TLS)", nodes: [] },
        { id: "ssh", name: "SSH (Secure Shell)", nodes: [] },
        { id: "https", name: "HTTPS (HTTP over TLS)", nodes: [] },
        { id: "noise", name: "Noise Protocol Framework", nodes: [] },
        { id: "wireguard", name: "WireGuard (Noise-based)", nodes: [] },
        { id: "quic", name: "QUIC (with TLS 1.3)", nodes: [] },
      ],
    },
    {
      id: "vpn_network",
      name: "VPN and Network Layer Security",
      nodes: [
        { id: "ipsec", name: "IPsec (IKEv1 / IKEv2)", nodes: [] },
        { id: "openvpn", name: "OpenVPN", nodes: [] },
        { id: "l2tp_ipsec", name: "L2TP/IPsec", nodes: [] },
        { id: "pptp", name: "PPTP (Legacy VPN)", nodes: [] },
        { id: "wireguard_vpn", name: "WireGuard VPN", nodes: [] },
        { id: "sslvpn", name: "SSL VPN", nodes: [] },
      ],
    },
    {
      id: "email_msg",
      name: "Email and Messaging Security",
      nodes: [
        { id: "pgp", name: "PGP (Pretty Good Privacy)", nodes: [] },
        { id: "openpgp", name: "OpenPGP", nodes: [] },
        { id: "s_mime", name: "S/MIME", nodes: [] },
        { id: "dane", name: "DANE (DNS-based Auth)", nodes: [] },
        { id: "mls", name: "MLS (Messaging Layer Security)", nodes: [] },
        { id: "otr", name: "OTR (Off-the-Record Messaging)", nodes: [] },
        { id: "signal", name: "Signal Protocol", nodes: [] },
      ],
    },
    {
      id: "auth_identity",
      name: "Authentication and Identity Protocols",
      nodes: [
        { id: "oauth2", name: "OAuth 2.0", nodes: [] },
        { id: "openidc", name: "OpenID Connect", nodes: [] },
        { id: "kerberos", name: "Kerberos", nodes: [] },
        { id: "saml", name: "SAML (Security Assertion Markup Language)", nodes: [] },
        { id: "fido2", name: "FIDO2 / WebAuthn", nodes: [] },
        { id: "tls_cert", name: "X.509 Certificates", nodes: [] },
      ],
    },
    {
      id: "bootstrapping",
      name: "Key Exchange and Bootstrapping",
      nodes: [
        { id: "dhke", name: "Diffie–Hellman Key Exchange", nodes: [] },
        { id: "ecdhke", name: "Elliptic Curve DH Key Exchange", nodes: [] },
        { id: "tls_handshake", name: "TLS Handshake Protocol", nodes: [] },
        { id: "ike", name: "IKE (Internet Key Exchange)", nodes: [] },
        { id: "spa", name: "Single Packet Authorization", nodes: [] },
        { id: "sigcomp", name: "SIGCOMP (SigComp Key Exchange)", nodes: [] },
      ],
    },
    {
      id: "messaging_protocols",
      name: "Secure Messaging Protocols",
      nodes: [
        {
          id: "signal",
          name: "Signal Protocol",
          nodes: [
            { id: "x3dh", name: "X3DH (Extended Triple DH)", nodes: [] },
            { id: "double_ratchet", name: "Double Ratchet Algorithm", nodes: [] },
            { id: "symmetric_ratchet", name: "Symmetric-key Ratchet", nodes: [] },
            { id: "sealed_sender", name: "Sealed Sender", nodes: [] },
            { id: "pq_signal", name: "Post-Quantum Signal Experiments", nodes: [] },
          ],
        },
        { id: "mls", name: "MLS (Messaging Layer Security)", nodes: [] },
        { id: "otr", name: "OTR (Off-the-Record Messaging)", nodes: [] },
        { id: "axolotl", name: "Axolotl (Predecessor to Signal)", nodes: [] },
        { id: "matrix", name: "Matrix / Olm", nodes: [] },
        { id: "briar", name: "Briar Protocol", nodes: [] },
      ],
    },
    {
      id: "blockchain_crypto",
      name: "Blockchain and Distributed Ledger Protocols",
      nodes: [
        { id: "bitcoin", name: "Bitcoin Protocol", nodes: [] },
        { id: "ethereum", name: "Ethereum Protocol", nodes: [] },
        { id: "libp2p", name: "libp2p (IPFS, Filecoin, etc.)", nodes: [] },
        { id: "tendermint", name: "Tendermint Core (Cosmos)", nodes: [] },
        { id: "zk_snarks", name: "zk-SNARKs (Zero-Knowledge)", nodes: [] },
        { id: "zk_starks", name: "zk-STARKs", nodes: [] },
      ],
    },
    {
      id: "post_quantum_hybrid",
      name: "Post-Quantum / Hybrid Protocols",
      nodes: [
        { id: "pq_tls", name: "Post-Quantum TLS (Hybrid)", nodes: [] },
        { id: "pq_noise", name: "Post-Quantum Noise Variants", nodes: [] },
        { id: "mlkem_tls", name: "ML-KEM Hybrid TLS Draft", nodes: [] },
        { id: "signal_pq", name: "Signal with PQ Experiments", nodes: [] },
      ],
    },
    {
      id: "legacy_protocols",
      name: "Legacy / Obsolete Protocols",
      nodes: [
        { id: "ssl30", name: "SSL 3.0", nodes: [] },
        { id: "tls10", name: "TLS 1.0 / 1.1", nodes: [] },
        { id: "ssh1", name: "SSH-1", nodes: [] },
        { id: "wpa1", name: "WPA1 (TKIP-based)", nodes: [] },
        { id: "eap_md5", name: "EAP-MD5", nodes: [] },
        { id: "mschap", name: "MS-CHAPv2", nodes: [] },
      ],
    },
  ],
};


export const Libraries = {
  id: "crypto_libraries",
  name: "Implementation Libraries",
  nodes: [
    {
      id: "low_level",
      name: "Low-Level Crypto Libraries (Primitives)",
      nodes: [
        { id: "openssl", name: "OpenSSL (C)", nodes: [] },
        { id: "libsodium", name: "libsodium / NaCl (C)", nodes: [] },
        { id: "boringssl", name: "BoringSSL (Google fork of OpenSSL)", nodes: [] },
        { id: "wolfssl", name: "WolfSSL (embedded)", nodes: [] },
        { id: "mbedtls", name: "mbedTLS (ARM)", nodes: [] },
        { id: "libgcrypt", name: "Libgcrypt (GNUPG)", nodes: [] },
        { id: "nettle", name: "Nettle (used in GnuTLS)", nodes: [] },
        { id: "rustcrypto", name: "RustCrypto (Rust crates)", nodes: [] },
      ],
    },
    {
      id: "high_level",
      name: "High-Level Frameworks",
      nodes: [
        { id: "cryptography", name: "cryptography (Python)", nodes: [] },
        { id: "pyca", name: "PyCA (Python Cryptographic Authority)", nodes: [] },
        { id: "nacl_python", name: "PyNaCl (Python NaCl)", nodes: [] },
        { id: "bouncycastle", name: "BouncyCastle (Java, C#)", nodes: [] },
        { id: "netcrypto", name: "System.Security.Cryptography (.NET)", nodes: [] },
        { id: "go_crypto", name: "crypto/* (Go standard lib)", nodes: [] },
        { id: "nodecrypto", name: "crypto module (Node.js)", nodes: [] },
        { id: "ring", name: "Ring (Rust)", nodes: [] },
        { id: "tink", name: "Google Tink (multi-language)", nodes: [] },
      ],
    },
    {
      id: "language_specific",
      name: "Language-Specific Libraries",
      nodes: [
        {
          id: "python",
          name: "Python",
          nodes: [
            { id: "pycryptodome", name: "PyCryptodome", nodes: [] },
            { id: "cryptography_py", name: "cryptography", nodes: [] },
            { id: "pynacl", name: "PyNaCl", nodes: [] },
          ],
        },
        {
          id: "javascript",
          name: "JavaScript / TypeScript",
          nodes: [
            { id: "node_crypto", name: "Node.js crypto", nodes: [] },
            { id: "tweetnacl", name: "TweetNaCl.js", nodes: [] },
            { id: "jose", name: "jose (JWT, JOSE, JWE)", nodes: [] },
            { id: "crypto_js", name: "CryptoJS", nodes: [] },
          ],
        },
        {
          id: "go",
          name: "Go",
          nodes: [
            { id: "crypto_std", name: "crypto/* (std lib)", nodes: [] },
            { id: "golang_tls", name: "x/crypto/tls", nodes: [] },
          ],
        },
        {
          id: "rust",
          name: "Rust",
          nodes: [
            { id: "rustcrypto_crates", name: "RustCrypto (AES, SHA, ECC)", nodes: [] },
            { id: "ring_rust", name: "ring", nodes: [] },
          ],
        },
        {
          id: "java",
          name: "Java",
          nodes: [
            { id: "bouncycastle_java", name: "BouncyCastle", nodes: [] },
            { id: "java_crypto_api", name: "Java Cryptography Architecture (JCA)", nodes: [] },
          ],
        },
      ],
    },
    {
      id: "protocol_formats",
      name: "Protocol / Format Libraries",
      nodes: [
        { id: "jose", name: "JOSE / JWT Libraries", nodes: [] },
        { id: "asn1", name: "ASN.1 Parsers (asn1crypto, asn1.js)", nodes: [] },
        { id: "pem", name: "PEM / DER Encoding Tools", nodes: [] },
        { id: "jwt", name: "JWT libraries (jsonwebtoken, pyjwt, jose)", nodes: [] },
        { id: "saml_libs", name: "SAML Toolkits", nodes: [] },
      ],
    },
    {
      id: "wrappers",
      name: "Bindings and Wrappers",
      nodes: [
        { id: "pyopenssl", name: "PyOpenSSL", nodes: [] },
        { id: "pycryptopp", name: "PyCrypto++", nodes: [] },
        { id: "ruby_openssl", name: "Ruby OpenSSL Bindings", nodes: [] },
        { id: "ffipython", name: "FFI wrappers (e.g., ctypes, cffi)", nodes: [] },
        { id: "sodiumoxide", name: "sodiumoxide (Rust binding for libsodium)", nodes: [] },
      ],
    },
  ],
};

export const TestingTools = {
  id: "crypto_testing",
  name: "Testing and Misuse Detection",
  nodes: [
    {
      id: "misuse",
      name: "Misuse Detection Tools",
      nodes: [
        { id: "wycheproof", name: "Wycheproof (Google test suite)", nodes: [] },
        { id: "cryptolint", name: "CryptoLint (static misuse detection)", nodes: [] },
        { id: "crylogger", name: "CryLogger (dynamic analysis)", nodes: [] }
      ]
    },
    {
      id: "fuzzing",
      name: "Fuzzing and Runtime Testing",
      nodes: [
        { id: "libfuzzer", name: "libFuzzer", nodes: [] },
        { id: "afl", name: "AFL (American Fuzzy Lop)", nodes: [] },
        { id: "ctgrind", name: "ctgrind (constant-time checker)", nodes: [] }
      ]
    }
  ]
};

export const VerificationTools = {
  id: "crypto_verification",
  name: "Formal Verification and Analysis",
  nodes: [
    {
      id: "frameworks",
      name: "Formal Proof Frameworks",
      nodes: [
        { id: "easycrypt", name: "EasyCrypt", nodes: [] },
        { id: "fstar", name: "F* (F star)", nodes: [] },
        { id: "haclstar", name: "HACL*", nodes: [] },
        { id: "evercrypt", name: "EverCrypt", nodes: [] },
        { id: "coqcrypt", name: "CoqCrypt / CertiCrypt", nodes: [] }
      ]
    },
    {
      id: "protocol_verifiers",
      name: "Protocol Analyzers",
      nodes: [
        { id: "proverif", name: "ProVerif", nodes: [] },
        { id: "tamarin", name: "Tamarin Prover", nodes: [] }
      ]
    }
  ]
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
          name: "Finite Fields (GF(p), GF(2^n))",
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
      id: "encryption_models",
      name: "Encryption Security Models",
      nodes: [
        { id: "ind_cpa", name: "IND-CPA (Chosen-Plaintext Attack)", nodes: [] },
        { id: "ind_cca1", name: "IND-CCA1 (Non-Adaptive Chosen-Ciphertext Attack)", nodes: [] },
        { id: "ind_cca2", name: "IND-CCA2 (Adaptive Chosen-Ciphertext Attack)", nodes: [] },
        { id: "nm_cpa", name: "NM-CPA (Non-Malleability under CPA)", nodes: [] },
        { id: "nm_cca", name: "NM-CCA (Non-Malleability under CCA)", nodes: [] },
        { id: "ind_cca2_kem", name: "IND-CCA2-KEM (Key Encapsulation Model)", nodes: [] },
        { id: "priv_oram", name: "PRIV (Privacy for ORAM / PIR)", nodes: [] },
      ],
    },
    {
      id: "signature_models",
      name: "Digital Signature Security Models",
      nodes: [
        { id: "euf_cma", name: "EUF-CMA (Existential Unforgeability under Chosen Message Attack)", nodes: [] },
        { id: "suf_cma", name: "SUF-CMA (Strong Unforgeability under CMA)", nodes: [] },
      ],
    },
    {
      id: "pseudorandom_models",
      name: "Pseudorandomness and Functional Security Models",
      nodes: [
        { id: "prf_security", name: "PRF Security (Pseudorandom Function Indistinguishability)", nodes: [] },
        { id: "prp_security", name: "PRP Security (Pseudorandom Permutations)", nodes: [] },
        { id: "indistinguishability", name: "Indistinguishability from Random (General Model)", nodes: [] },
      ],
    },
    {
      id: "key_exchange_models",
      name: "Key Exchange and Session Security Models",
      nodes: [
        { id: "ake_security", name: "AKE Security (Authenticated Key Exchange)", nodes: [] },
        { id: "ake_ck_model", name: "Canetti–Krawczyk AKE Model", nodes: [] },
        { id: "weak_dh_model", name: "Weak DH Security (Known Ephemeral Keys)", nodes: [] },
      ],
    },
    {
      id: "commitment_zk_models",
      name: "Commitment and Zero-Knowledge Models",
      nodes: [
        { id: "ind_coa", name: "IND-COA (Chosen Opening Attacks - Commitments)", nodes: [] },
        { id: "zk_simulation", name: "Zero-Knowledge Simulation Soundness", nodes: [] },
        { id: "zk_arguments", name: "ZK Arguments of Knowledge (AoK)", nodes: [] },
      ],
    },
    {
      id: "composability_models",
      name: "Composability and Protocol Frameworks",
      nodes: [
        { id: "uc_model", name: "UC Model (Universal Composability)", nodes: [] },
        { id: "guc_model", name: "GUC Model (Generalized UC)", nodes: [] },
        { id: "fuc_model", name: "F-UC (UC with Ideal Functionalities)", nodes: [] },
      ],
    },
  ],
};



export const HardnessAssumptions = {
  id: "hardness_assumptions",
  name: "Hardness Assumptions",
  nodes: [
    {
      id: "number_theoretic",
      name: "Number-Theoretic Assumptions",
      nodes: [
        { id: "rsa", name: "Integer Factorization / RSA Problem 📌", nodes: [] },
        { id: "dlog", name: "Discrete Logarithm Problem (DLP) 📌", nodes: [] },
        { id: "ecdlp", name: "Elliptic Curve Discrete Log (ECDLP) 📌", nodes: [] },
        { id: "cdh", name: "Computational Diffie-Hellman (CDH) 📌", nodes: [] },
        { id: "ddh", name: "Decisional Diffie-Hellman (DDH) 📌", nodes: [] },
        { id: "strong_dh", name: "Strong Diffie-Hellman 🧪", nodes: [] },
        { id: "qr", name: "Quadratic Residuosity 📌", nodes: [] },
        { id: "dlp_composite", name: "DLP in Composite Moduli 🧪", nodes: [] },
      ],
    },
    {
      id: "lattice_based",
      name: "Lattice-Based Assumptions",
      nodes: [
        { id: "lwe", name: "Learning With Errors (LWE) 📌⚛️", nodes: [] },
        { id: "ring_lwe", name: "Ring-LWE 📌⚛️", nodes: [] },
        { id: "module_lwe", name: "Module-LWE 📌⚛️", nodes: [] },
        { id: "ideal_lwe", name: "Ideal-LWE 🧪⚛️", nodes: [] },
        { id: "sis", name: "Short Integer Solution (SIS) 📌", nodes: [] },
        { id: "msis", name: "Module-SIS 📌", nodes: [] },
        { id: "svp", name: "Shortest Vector Problem (SVP) 📌", nodes: [] },
        { id: "approx_svp", name: "Approximate SVP 📌", nodes: [] },
        { id: "gap_svp", name: "GapSVP 📌", nodes: [] },
        { id: "ideal_svp", name: "Ideal-SVP 🧪", nodes: [] },
        { id: "sivp", name: "Shortest Independent Vector Problem 🧪", nodes: [] },
        { id: "cvp", name: "Closest Vector Problem (CVP)", nodes: [] },
        { id: "bdd", name: "Bounded Distance Decoding (BDD)", nodes: [] },
        { id: "lpn", name: "Learning Parity with Noise (LPN) 📌", nodes: [] },
        { id: "subset_sum", name: "Subset Sum Problem 🏛️", nodes: [] },
      ],
    },
    {
      id: "code_based",
      name: "Code-Based Assumptions",
      nodes: [
        { id: "syndrome_decoding", name: "Syndrome Decoding Problem 📌", nodes: [] },
        { id: "goppa_code", name: "Goppa Code Decoding 📌", nodes: [] },
        { id: "qc_mdpc_decoding", name: "QC-MDPC Code Decoding 📌", nodes: [] },
        { id: "code_equivalence", name: "Code Equivalence Problem 🧪", nodes: [] },
      ],
    },
    {
      id: "isogeny_based",
      name: "Isogeny-Based Assumptions",
      nodes: [
        { id: "sidh", name: "Supersingular Isogeny Problem (SIDH) 📌⚛️", nodes: [] },
        { id: "sscdh", name: "Supersingular CDH (SSCDH) 📌", nodes: [] },
        { id: "csidh", name: "CSIDH Class Group Action Assumption 📌", nodes: [] },
        { id: "isogeny_path", name: "Isogeny Path Problem 🧪", nodes: [] },
      ],
    },
    {
      id: "multivariate",
      name: "Multivariate Assumptions",
      nodes: [
        { id: "mq", name: "MQ Problem (Multivariate Quadratic) 📌", nodes: [] },
        { id: "hfe", name: "Hidden Field Equations (HFE) 📌", nodes: [] },
        { id: "ip", name: "Isomorphism of Polynomials 🧪", nodes: [] },
      ],
    },
    {
      id: "hash_based",
      name: "Hash-Related Assumptions",
      nodes: [
        { id: "preimage", name: "Preimage Resistance Assumption 📌", nodes: [] },
        { id: "collision", name: "Collision Resistance 📌", nodes: [] },
        { id: "nm_hash", name: "Non-Malleability of Hashes 🧪", nodes: [] },
        { id: "aowf", name: "Almost One-Way Function 🧪", nodes: [] },
        { id: "one_way_hash", name: "One-Wayness of Hash Functions 📌", nodes: [] },
      ],
    },
    {
      id: "generic_models",
      name: "Generic and Idealized Models",
      nodes: [
        { id: "generic_group", name: "Generic Group Model 📌", nodes: [] },
        { id: "ideal_cipher", name: "Ideal Cipher Model 📌", nodes: [] },
        { id: "random_oracle", name: "Random Oracle Model (ROM) 📌", nodes: [] },
      ],
    },
    {
      id: "other_hardness",
      name: "Other / Quantum-Relevant Problems",
      nodes: [
        { id: "hsp", name: "Hidden Subgroup Problem (HSP) ⚛️", nodes: [] },
        { id: "gi", name: "Graph Isomorphism Problem (GI) ⚛️🧪", nodes: [] },
        { id: "zk_soundness", name: "Zero-Knowledge Proof Soundness 📌", nodes: [] },
        { id: "kzg_opening", name: "Polynomial Commitment Opening (KZG) 🧪", nodes: [] },
      ],
    },
  ],
};


export const GroupParametersTree = {
  id: "group_parameters",
  name: "Parameters and Families",
  nodes: [
    {
      id: "finite_field_groups",
      name: "Finite Field Groups",
      nodes: [
        { id: "ffdhe2048", name: "FFDHE2048", nodes: [] },
        { id: "ffdhe4096", name: "FFDHE4096", nodes: [] },
        { id: "ffdhe8192", name: "FFDHE8192", nodes: [] },
      ],
    },
    {
      id: "elliptic_curve_families",
      name: "Elliptic Curve Families",
      nodes: [
        {
          id: "nist_curves",
          name: "NIST Standard Curves",
          nodes: [
            { id: "secp256r1", name: "secp256r1 (P-256)", nodes: [] },
            { id: "secp384r1", name: "secp384r1 (P-384)", nodes: [] },
            { id: "secp521r1", name: "secp521r1 (P-521)", nodes: [] },
          ],
        },
        {
          id: "safe_curves",
          name: "Modern Curves",
          nodes: [
            { id: "curve25519", name: "Curve25519", nodes: [] },
            { id: "ed25519", name: "Ed25519", nodes: [] },
            { id: "curve448", name: "Curve448 (Goldilocks)", nodes: [] },
            { id: "ed448", name: "Ed448", nodes: [] },
          ],
        },
        {
          id: "brainpool",
          name: "Brainpool Curves",
          nodes: [
            { id: "brainpoolp256", name: "brainpoolP256r1", nodes: [] },
            { id: "brainpoolp512", name: "brainpoolP512r1", nodes: [] },
          ],
        },
        {
          id: "koblitz",
          name: "Koblitz Curves",
          nodes: [
            { id: "secp256k1", name: "secp256k1 (used in Bitcoin)", nodes: [] },
          ],
        },
      ],
    },
    {
      id: "pairing_friendly",
      name: "Pairing-Friendly Curves",
      nodes: [
        { id: "bls12381", name: "BLS12-381", nodes: [] },
        { id: "bls12377", name: "BLS12-377", nodes: [] },
        { id: "bn254", name: "BN254 (Barreto–Naehrig)", nodes: [] },
        { id: "mnt4", name: "MNT4", nodes: [] },
        { id: "mnt6", name: "MNT6", nodes: [] },
      ],
    },
    {
      id: "isogeny_curve_sets",
      name: "Isogeny-Based Curves",
      nodes: [
        { id: "sidh_p751", name: "SIDH P751", nodes: [] },
        { id: "csidh_512", name: "CSIDH-512", nodes: [] },
      ],
    },
    {
      id: "class_group_action_params",
      name: "Class Group Action Sets",
      nodes: [
        { id: "csidh", name: "CSIDH Parameter Sets", nodes: [] },
        { id: "ctidh", name: "CTIDH (Compressed Isogeny)", nodes: [] },
      ],
    },
  ],
};

export const DesignTrustModels = {
  id: "design_trust_models",
  name: "Design and Trust Models",
  nodes: [
    {
      id: "adversarial_capabilities",
      name: "Adversarial Assumptions",
      nodes: [
        { id: "honest_but_curious", name: "Honest-but-Curious (Semi-Honest)", nodes: [] },
        { id: "malicious", name: "Malicious Adversary", nodes: [] },
        { id: "covert", name: "Covert Adversary", nodes: [] },
        { id: "adaptive", name: "Adaptive Adversary", nodes: [] },
        { id: "static", name: "Static Adversary", nodes: [] },
        { id: "insider", name: "Insider Attacker", nodes: [] },
        { id: "quantum", name: "Quantum Adversary", nodes: [] },
      ],
    },
    {
      id: "participant_roles",
      name: "Trust in Participants",
      nodes: [
        { id: "trusted_setup", name: "Trusted Setup Assumption", nodes: [] },
        { id: "no_trusted_setup", name: "Transparent Setup (No Trusted Setup)", nodes: [] },
        { id: "semi_trusted_authority", name: "Semi-Trusted Authorities (e.g., KDC, CA)", nodes: [] },
        { id: "multi_party_computation", name: "Threshold / MPC Trust Model", nodes: [] },
      ],
    },
    {
      id: "infrastructure_assumptions",
      name: "Infrastructure Trust Assumptions",
      nodes: [
        { id: "secure_channels", name: "Secure Channels (e.g., TLS)", nodes: [] },
        { id: "authenticated_channels", name: "Authenticated Channels", nodes: [] },
        { id: "global_clock", name: "Global Time / Clock Assumption", nodes: [] },
        { id: "randomness_model", name: "Randomness Generation Assumption", nodes: [] },
        { id: "crs_model", name: "Common Reference String (CRS) Model", nodes: [] },
      ],
    },
    {
      id: "failure_models",
      name: "Failure and Recovery Models",
      nodes: [
        { id: "fail_secure", name: "Fail-Secure", nodes: [] },
        { id: "fail_open", name: "Fail-Open", nodes: [] },
        { id: "leakage_resilience", name: "Leakage Resilience", nodes: [] },
        { id: "robustness", name: "Robustness to Faults or Corruption", nodes: [] },
      ],
    },
  ],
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
        { id: "aes_kw", name: "AES-KW (RFC 3394)", nodes: [] },
        { id: "aes_kwp", name: "AES-KWP (RFC 5649)", nodes: [] },
        { id: "rsa_wrap", name: "RSA-Wrapping (Hybrid)", nodes: [] },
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
        { id: "bearssl", name: "BearSSL (constant-time primitives)", nodes: [] },
        { id: "fiat_crypto", name: "Fiat-Crypto (formally verified)", nodes: [] },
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
        { id: "rfc9180", name: "RFC 9180 (HPKE)", nodes: [] },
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
        { id: "rfc8446", name: "RFC 8446 (TLS 1.3)", nodes: [] },
      ],
    },
    {
      id: "post_quantum",
      name: "Post-Quantum Cryptography",
      nodes: [
        { id: "nist_pqc_draft", name: "NIST PQC Finalists / Drafts (FIPS 203–206)", nodes: [] },
        { id: "rfc9180_pq", name: "RFC 9180 (PQ-HPKE Hybrid)", nodes: [] },
        { id: "etsi_qsc", name: "ETSI Quantum-Safe Cryptography (QSC)", nodes: [] },
      ],
    },
  ],
};
