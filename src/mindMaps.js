export const primitives = {
  id: "primitives",
  name: "Primitives",
  nodes: [
    {
      id: "block",
      name: "Block Ciphers",
      nodes: [
        { id: "aes", name: "AES" },
        { id: "camellia", name: "Camellia" },
        { id: "3des", name: "3DES" },
        { id: "blowfish", name: "Blowfish" },
        { id: "twofish", name: "Twofish" },
        { id: "rc5", name: "RC5" },
        { id: "rc6", name: "RC6" },
        { id: "seed", name: "SEED" },
        { id: "sm4", name: "SM4" },
      ],
    },
    {
      id: "stream",
      name: "Stream Ciphers",
      nodes: [
        { id: "chacha20", name: "ChaCha20" },
        { id: "salsa20", name: "Salsa20" },
        { id: "rc4", name: "RC4" },
        { id: "hc128", name: "HC-128" },
        { id: "hc256", name: "HC-256" },
        { id: "rabbit", name: "Rabbit" },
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