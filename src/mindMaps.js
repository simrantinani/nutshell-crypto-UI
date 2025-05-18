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
          name: "Deterministic Random Bit Generators (DRBGs)",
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
            { id: "sha224", name: "SHA-224", nodes: [] },
            { id: "sha256", name: "SHA-256", nodes: [] },
            { id: "sha384", name: "SHA-384", nodes: [] },
            { id: "sha512", name: "SHA-512", nodes: [] },
          ],
        },
        { id: "sha1", name: "SHA-1", nodes: [] },
        { id: "sha3", name: "SHA-3 (Keccak)", nodes: [] },
        { id: "blake2", name: "BLAKE2", nodes: [] },
        { id: "ripemd160", name: "RIPEMD-160", nodes: [] },
        { id: "whirlpool", name: "Whirlpool", nodes: [] },
      ],
    },
    {
      id: "kdf",
      name: "Key Derivation Functions (KDFs)",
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
  id: "mindMapOne",
  name: "Mind Map One",
  nodes: [
    {
      id: "alpha",
      name: "Alpha",
      nodes: [
        {
          id: "a1",
          name: "A1",
          nodes: [
            { id: "a1.1", name: "A1.1", nodes: [] },
            { id: "a1.2", name: "A1.2", nodes: [] },
          ],
        },
        {
          id: "a2",
          name: "A2",
          nodes: [
            {
              id: "a2.1",
              name: "A2.1",
              nodes: [
                { id: "a2.1.1", name: "A2.1.1", nodes: [] },
                { id: "a2.1.2", name: "A2.1.2", nodes: [] },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "beta",
      name: "Beta",
      nodes: [
        {
          id: "b1",
          name: "B1",
          nodes: [
            { id: "b1.1", name: "B1.1", nodes: [] },
            { id: "b1.2", name: "B1.2", nodes: [] },
          ],
        },
        { id: "b2", name: "B2", nodes: [] },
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