export const primitives = {
  id: "primitives",
  name: "Primitives",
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
            { id: "3des", name: "3DES", nodes: [] },
            { id: "blowfish", name: "Blowfish", nodes: [] },
            { id: "twofish", name: "Twofish", nodes: [] },
            { id: "rc5", name: "RC5", nodes: [] },
            { id: "rc6", name: "RC6", nodes: [] },
            { id: "seed", name: "SEED", nodes: [] },
            { id: "sm4", name: "SM4", nodes: [] },
          ],
        },
        {
          id: "stream",
          name: "Stream Ciphers",
          nodes: [
            { id: "chacha20", name: "ChaCha20", nodes: [] },
            { id: "salsa20", name: "Salsa20", nodes: [] },
            { id: "rc4", name: "RC4", nodes: [] },
            { id: "hc128", name: "HC-128", nodes: [] },
            { id: "hc256", name: "HC-256", nodes: [] },
            { id: "rabbit", name: "Rabbit", nodes: [] },
          ],
        },
        {
          id: "mac",
          name: "Message Authentication Codes (MACs)",
          nodes: [
            { id: "hmac", name: "HMAC", nodes: [] },
            { id: "cmac", name: "CMAC", nodes: [] },
            { id: "gmac", name: "GMAC", nodes: [] },
            { id: "poly1305", name: "Poly1305", nodes: [] },
            { id: "tuplehash", name: "TupleHash", nodes: [] },
            { id: "siphash", name: "SipHash", nodes: [] },
            { id: "cbcmac", name: "CBC-MAC", nodes: [] },
            { id: "xcbcmac", name: "XCBC-MAC", nodes: [] },
            { id: "umac", name: "UMAC", nodes: [] },
            { id: "vmac", name: "VMAC", nodes: [] },
          ],
        },
        {
          id: "drbg",
          name: "DRBGs",
          nodes: [
            { id: "ctr_drbg", name: "CTR_DRBG (AES)", nodes: [] },
            { id: "hash_drbg", name: "Hash_DRBG (SHA-2)", nodes: [] },
            { id: "hmac_drbg", name: "HMAC_DRBG", nodes: [] },
            { id: "chacha20_drbg", name: "ChaCha20-based DRBG", nodes: [] },
            { id: "fortuna", name: "Fortuna", nodes: [] },
            { id: "yarrow", name: "Yarrow", nodes: [] },
            { id: "dual_ec_drbg", name: "Dual_EC_DRBG", nodes: [] },
          ],
        },
      ],
    },
    {   
    id: "dder",
          name: "Digest and Derivation",
          nodes: [
      { 
      id: "hash",
      name: "Hash Functions",
      nodes: [
        {
          id: "sha-family",
          name: "SHA family",
          nodes: [
            { id: "sha1", name: "SHA-1", nodes: [] },
            { id: "sha3", name: "SHA-3 (Keccak)", nodes: [] },
            { id: "sha224", name: "SHA-224", nodes: [] },
            { id: "sha256", name: "SHA-256", nodes: [] },
            { id: "sha384", name: "SHA-384", nodes: [] },
            { id: "sha512", name: "SHA-512", nodes: [] },
          ],
        },
        { id: "blake2", name: "BLAKE2", nodes: [] },
        { id: "ripemd160", name: "RIPEMD-160", nodes: [] },
        { id: "whirlpool", name: "Whirlpool", nodes: [] },
      ],
    },
    {
      id: "kdf",
      name: "KDFs",
      nodes: [
        { id: "pbkdf2", name: "PBKDF2", nodes: [] },
        { id: "scrypt", name: "scrypt", nodes: [] },
        { id: "hkdf", name: "HKDF", nodes: [] },
        { id: "argon2", name: "Argon2", nodes: [] },
        { id: "blake3kdf", name: "BLAKE3 KDF", nodes: [] },
      ],
    },
  ],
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
                { id: "elgamal", name: "ElGamal", nodes: [] },
              ],
            },
            {
              id: "postquantum_kem",
              name: "Post-Quantum KEM",
              nodes: [
                { id: "kyber", name: "Kyber (ML-KEM)", nodes: [] },
                { id: "frodokem", name: "FrodoKEM", nodes: [] },
                { id: "ntru", name: "NTRU", nodes: [] },
                { id: "hqc", name: "HQC (Hamming Quasi-Cyclic)", nodes: [] },
                { id: "ntruprime", name: "NTRU Prime", nodes: [] },
                { id: "mceliece", name: "McEliece", nodes: [] },
              ],
            },
          ],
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
                { id: "eddsa", name: "EdDSA (Ed25519)", nodes: [] },
              ],
            },
            {
              id: "postquantum_sig",
              name: "Post-Quantum",
              nodes: [
                { id: "dilithium", name: "Dilithium", nodes: [] },
                { id: "falcon", name: "Falcon", nodes: [] },
                { id: "sphincs", name: "SPHINCS+", nodes: [] },
                { id: "rainbow", name: "Rainbow", nodes: [] },
                { id: "picnic", name: "Picnic", nodes: [] },
                 ],
            },
          ],
        },
      ],
    },
  ],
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
      name: "DSA & ECC-based",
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
        { id: "ecb", name: "ECB (Electronic Codebook)", nodes: [] },
        { id: "cbc", name: "CBC (Cipher Block Chaining)", nodes: [] },
        { id: "pcbc", name: "PCBC (Propagating CBC)", nodes: [] },
        { id: "cfb", name: "CFB (Cipher Feedback)", nodes: [] },
        { id: "ofb", name: "OFB (Output Feedback)", nodes: [] },
      ],
    },
    {
      id: "stream_like",
      name: "Stream-like Modes",
      nodes: [
        { id: "ctr", name: "CTR (Counter Mode)", nodes: [] },
      ],
    },
    {
      id: "aead",
      name: "Authenticated Encryption with Associated Data (AEAD)",
      nodes: [
        { id: "gcm", name: "GCM (Galois/Counter Mode)", nodes: [] },
        { id: "ccm", name: "CCM (Counter with CBC-MAC)", nodes: [] },
        { id: "eax", name: "EAX", nodes: [] },
        { id: "cwc", name: "CWC (Carter-Wegman + CTR)", nodes: [] },
        { id: "ocb", name: "OCB (Offset Codebook Mode)", nodes: [] },
        { id: "aez", name: "AEZ", nodes: [] },
      ],
    },
    {
      id: "siv_based",
      name: "SIV / Deterministic AEAD Modes",
      nodes: [
        { id: "siv", name: "SIV (Synthetic IV)", nodes: [] },
        { id: "gcm_siv", name: "GCM-SIV", nodes: [] },
        { id: "hs1_siv", name: "HS1-SIV", nodes: [] },
      ],
    },
    {
      id: "tweakable_modes",
      name: "Tweakable Block Cipher Modes",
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
      name: "Block Cipher Padding (Symmetric)",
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
      name: "Public-Key Padding (Asymmetric)",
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
      name: "VPN & Network Layer Security",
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
      name: "Email & Messaging Security",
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
      name: "Authentication & Identity Protocols",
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
      name: "Key Exchange & Bootstrapping",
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
      name: "Blockchain & Distributed Ledger Protocols",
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
  name: " Libraries & Tools",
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
      name: "Bindings & Wrappers",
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
      name: "Key & Certificate Formats",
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
      name: "Pseudorandomness & Functional Security Models",
      nodes: [
        { id: "prf_security", name: "PRF Security (Pseudorandom Function Indistinguishability)", nodes: [] },
        { id: "prp_security", name: "PRP Security (Pseudorandom Permutations)", nodes: [] },
        { id: "indistinguishability", name: "Indistinguishability from Random (General Model)", nodes: [] },
      ],
    },
    {
      id: "key_exchange_models",
      name: "Key Exchange & Session Security Models",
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



export const SecurityAssumptions = {
  id: "security_frameworks",
  name: "Security Models, Goals, and Properties",
  nodes: [
    {
      id: "formal_models",
      name: "Formal Security Models",
      nodes: [
        { id: "ind_cpa", name: "IND-CPA (Chosen-Plaintext Security)", nodes: [] },
        { id: "ind_cca1", name: "IND-CCA1 (Non-Adaptive CCA Security)", nodes: [] },
        { id: "ind_cca2", name: "IND-CCA2 (Adaptive CCA Security)", nodes: [] },
        { id: "nm_cpa", name: "NM-CPA (Non-Malleability under CPA)", nodes: [] },
        { id: "nm_cca", name: "NM-CCA (Non-Malleability under CCA)", nodes: [] },
        { id: "euf_cma", name: "EUF-CMA (Unforgeability under CMA)", nodes: [] },
        { id: "suf_cma", name: "SUF-CMA (Strong Unforgeability under CMA)", nodes: [] },
        { id: "ind_cca2_kem", name: "IND-CCA2-KEM (KEM Confidentiality)", nodes: [] },
        { id: "ake_model", name: "AKE Security (e.g., Canetti–Krawczyk)", nodes: [] },
        { id: "priv_model", name: "PRIV (Privacy for ORAM / PIR)", nodes: [] },
        { id: "uc_model", name: "UC Security (Universal Composability)", nodes: [] },
        { id: "ind_coa", name: "IND-COA (Commitment Chosen Opening Security)", nodes: [] },
        { id: "zk_soundness", name: "ZK Soundness & Simulation (Zero-Knowledge)", nodes: [] },
      ],
    },
    {
      id: "security_goals",
      name: "Security Goals & Assumptions",
      nodes: [
        { id: "forward_secrecy", name: "Forward Secrecy (PFS)", nodes: [] },
        { id: "weak_dh", name: "Weak DH Security (Ephemeral Key Leakage)", nodes: [] },
        { id: "prf", name: "PRF Security (Pseudorandom Functions)", nodes: [] },
        { id: "indist_random", name: "Indistinguishability from Random", nodes: [] },
      ],
    },
    {
      id: "primitive_properties",
      name: "Properties of Cryptographic Primitives",
      nodes: [
        { id: "collision_resistance", name: "Collision Resistance", nodes: [] },
        { id: "preimage_resistance", name: "Preimage Resistance", nodes: [] },
        { id: "second_preimage", name: "Second Preimage Resistance", nodes: [] },
        { id: "nm_hash", name: "Non-Malleability of Hash Functions", nodes: [] },
      ],
    },
  ],
};
