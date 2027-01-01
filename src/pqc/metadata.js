export const metadata = {
  title: "Post-quantum cryptography · Cryptography in a Nutshell",
  description: "A technical reference for post-quantum key establishment and signatures, protocol profiles, implementation, migration policy and audit evidence.",
  path: "/post-quantum-cryptography/",
  reviewed: "2027-01-01",
};

// Existing map entries point to the corresponding section of the reference.
const targets = {
  scope: ["post_quantum", "postquantum_kem", "postquantum_sig", "postquantum_kex"],
  kem: ["mlkem", "mlkem512", "mlkem768", "mlkem1024", "kyber", "kyber_family", "kyber_lattice"],
  signatures: ["mldsa", "slhdsa", "dilithium", "dilithium_lattice", "sphincs", "sphincs_plus", "xmss", "xmssmt"],
  pipeline: ["falcon", "hqc"],
  transport: ["pq_tls", "mlkem_tls", "hybrid_tls", "pq_ikev2"],
};
export const referenceLinks = new Map(Object.entries(targets).flatMap(([anchor, ids]) =>
  ids.map(id => [id, metadata.path + "#" + anchor])));
