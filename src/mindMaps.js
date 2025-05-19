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
        {
          id: "key_exchange",
          name: "Key Exchange",
          nodes: [
            { id: "dh", name: "Diffie-Hellman (Finite Field)", nodes: [] },
            { id: "ecdh", name: "ECDH", nodes: [] },
            { id: "x25519", name: "X25519 / X448", nodes: [] },
            {
              id: "pq_kem_ke",
              name: "Post-Quantum KEM-based",
              nodes: [
                { id: "kyber-kemke", name: "Kyber (for KEM)", nodes: [] },
                { id: "frodokem-kemke", name: "FrodoKEM", nodes: [] },
                { id: "ntru-kemke", name: "NTRU", nodes: [] },
                { id: "hqc-kemke", name: "HQC", nodes: [] },
                { id: "mceliece-kemke", name: "McEliece", nodes: [] },
              ],
            },
          ],
        },
      ],
    },
  ],
};


export const mindMapOne = {
  id: "asymenc",
  name: "Asymmetric Algorithms",
  nodes: [
    {
      id: "rsa",
      name: "RSA-based",
      nodes: [
        {
          id: "rsa-variants",
          name: "Variants",
          nodes: [
            { id: "plain", name: "Plain RSA (no padding)", nodes: [] },
            { id: "oaep", name: "RSA-OAEP", nodes: [] },
            { id: "pkcs1", name: "RSAES-PKCS#1 v1.5", nodes: [] },
            { id: "kem", name: "RSA-KEM", nodes: [] },
            { id: "rabin", name: "Rabin Encryption", nodes: [] },
          ],
        },
      ],
    },
    {
      id: "ecc",
      name: "Elliptic Curve-based",
      nodes: [
        {
          id: "ecies-group",
          name: "ECIES Variants",
          nodes: [
            { id: "ecies", name: "ECIES", nodes: [] },
            { id: "curve25519", name: "ECIES (Curve25519 variant)", nodes: [] },
          ],
        },
        {
          id: "elgamal-group",
          name: "ElGamal Variants",
          nodes: [
            { id: "elgamal", name: "ElGamal", nodes: [] },
            { id: "ecelgamal", name: "EC-ElGamal", nodes: [] },
          ],
        },
      ],
    },
    {
      id: "lattice",
      name: "Lattice-based",
      nodes: [
        {
          id: "kyber",
          name: "Kyber Family",
          nodes: [
            { id: "kyber512", name: "Kyber-512", nodes: [] },
            { id: "kyber768", name: "Kyber-768", nodes: [] },
            { id: "kyber1024", name: "Kyber-1024", nodes: [] },
          ],
        },
        {
          id: "lattice-others",
          name: "Other Lattice-based",
          nodes: [
            { id: "mlkem", name: "ML-KEM", nodes: [] },
            { id: "lwepke", name: "LWE PKE", nodes: [] },
            { id: "newhope", name: "New Hope", nodes: [] },
            { id: "ntru", name: "NTRUEncrypt", nodes: [] },
            { id: "ntruprime", name: "NTRU Prime", nodes: [] },
            { id: "saber", name: "Saber", nodes: [] },
            { id: "frodo", name: "FrodoKEM", nodes: [] },
          ],
        },
      ],
    },
    {
      id: "codebased",
      name: "Code-based",
      nodes: [
        { id: "hqc", name: "HQC", nodes: [] },
        { id: "mceliece", name: "McEliece", nodes: [] },
        { id: "bike", name: "BIKE", nodes: [] },
      ],
    },
    {
      id: "isogeny",
      name: "Isogeny-based",
      nodes: [
        { id: "sike", name: "SIKE", nodes: [] },
        { id: "csidh", name: "CSIDH", nodes: [] },
      ],
    },
    {
      id: "multivariate",
      name: "Multivariate-based",
      nodes: [
        { id: "hfe", name: "HFE", nodes: [] },
        { id: "hfev", name: "HFEv-", nodes: [] },
        { id: "quartz", name: "Quartz", nodes: [] },
      ],
    },
    {
  id: "legacy",
  name: "Other / Legacy",
  nodes: [
    { id: "mh", name: "Merkle–Hellman", nodes: [] },
    { id: "knapsack", name: "Knapsack-based", nodes: [] },
    { id: "ffs", name: "Feige–Fiat–Shamir", nodes: [] },
    { id: "gm", name: "Goldwasser–Micali", nodes: [] },
    { id: "bg", name: "Blum–Goldwasser", nodes: [] },
  ],
},
  ],
};


export const mindMapTwo = {
  id: "mindMapTwo",
  name: "Mind Map Two",
  nodes: [
    {
      id: "gamma",
      name: "Gamma",
      nodes: [
        {
          id: "g1",
          name: "G1",
          nodes: [
            {
              id: "g1.1",
              name: "G1.1",
              nodes: [
                { id: "g1.1.1", name: "G1.1.1", nodes: [] },
                { id: "g1.1.2", name: "G1.1.2", nodes: [] },
              ],
            },
            { id: "g1.2", name: "G1.2", nodes: [] },
          ],
        },
        { id: "g2", name: "G2", nodes: [] },
        { id: "g3", name: "G3", nodes: [] },
      ],
    },
    {
      id: "delta",
      name: "Delta",
      nodes: [
        {
          id: "d1",
          name: "D1",
          nodes: [
            {
              id: "d1.1",
              name: "D1.1",
              nodes: [
                {
                  id: "d1.1.1",
                  name: "D1.1.1",
                  nodes: [{ id: "d1.1.1.1", name: "D1.1.1.1", nodes: [] }],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "epsilon",
      name: "Epsilon",
      nodes: [
        { id: "e1", name: "E1", nodes: [] },
        { id: "e2", name: "E2", nodes: [] },
      ],
    },
  ],
};

export const mindMapThree = {
  id: "mindMapThree",
  name: "Mind Map Three",
  nodes: [
    {
      id: "root",
      name: "Root",
      nodes: [
        {
          id: "child1",
          name: "Child 1",
          nodes: [
            { id: "child1.1", name: "Child 1.1", nodes: [] },
            { id: "child1.2", name: "Child 1.2", nodes: [] },
          ],
        },
        {
          id: "child2",
          name: "Child 2",
          nodes: [
            {
              id: "child2.1",
              name: "Child 2.1",
              nodes: [
                { id: "child2.1.1", name: "Child 2.1.1", nodes: [] },
              ],
            },
          ],
        },
      ],
    },
  ],
};