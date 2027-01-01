import * as maps from "./mindMaps.js";

// Node IDs are unique within each map. Scope links to that map so a topic
// keeps its URL when it moves between branches in the same tree.
function normalize(text) {
  return text.toLowerCase().normalize("NFKC").replace(/([a-z0-9])\+/g, "$1 plus ").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

// Keep alternate names scoped to a specific map. A glossary entry may link to
// an example or a security definition rather than the corresponding overview.
const aliases = {
  "AEAD/aead_algorithms": ["authenticated encryption", "authenticated encryption with associated data"],
  "AEAD/gcm": ["Galois Counter Mode", "Galois Counter Mode AES"],
  "asymmetric/asymmetric_full": ["KEM", "key encapsulation", "key encapsulation mechanism", "public key encryption"],
  "asymmetric/oaep": ["RSAES OAEP"],
  "primitives/aes": ["advanced encryption standard"],
  "primitives/hash": ["hash function", "message digest"],
  "primitives/sha256": ["secure hash algorithm 256"],
  "primitives/hmac": ["keyed hash message authentication code", "hash based message authentication code"],
  "primitives/hkdf": ["HMAC based extract and expand key derivation function"],
  "primitives/kdf": ["key derivation function", "key derivation"],
  "primitives/mac": ["message authentication code"],
  "Protocols/tls": ["transport layer security"],
  "Protocols/x509": ["PKI", "public key infrastructure"],
  "Protocols/oauth2": ["OAuth 2"],
  "signatures/signatures": ["digital signature", "digital signatures"],
  "KeyExchange/key_exchanges": ["key agreement", "key establishment"],
};

const compact = text => normalize(text).replaceAll(" ", "");
const topics = [];
function visit(tree, node, parents) {
  const title = node.name.trim();
  const trail = parents.map(parent => parent.name.trim()).join(" › ");
  topics.push({
    tree, node, title, trail,
    ancestors: parents.map(parent => parent.id),
    href: "#topic/" + encodeURIComponent(tree) + "/" + encodeURIComponent(node.id),
    label: normalize(title),
    compactTitle: compact(title),
    citation: compact(node.reference ?? ""),
    alternate: (aliases[tree + "/" + node.id] ?? []).map(compact),
    identifier: normalize(node.id),
    words: normalize([node.id, node.reference, node.spec, node.description].join(" ")),
    branch: normalize(trail),
  });
  node.nodes?.forEach(child => visit(tree, child, [...parents, node]));
}
for (const [tree, root] of Object.entries(maps)) visit(tree, root, []);

const links = new Map(topics.map(topic => [topic.href, topic]));
// Keep bookmarks working after a topic changes maps or duplicates are merged.
const redirects = new Map([
  ["AdversarialCapabilities/universal", "AdversarialCapabilities/identity_targeting"],
  ["primitives/ot_flexible", "primitives/oblivious_transfer"],
  ["KeyExchange/sidw", "KeyExchange/isogeny"],
  ["KeyExchange/tacke", "KeyExchange/isogeny"],
  ["KeyExchange/rlwe_dh", "KeyExchange/newhope"],
  // Keep old links when a definition moves. Ambiguous labels open their broader topic.
  // Route misplaced examples to their existing maps. Underspecified names
  // open their parent category without asserting that two terms are synonyms.
  ["HardnessAssumptions/ideal_lwe", "HardnessAssumptions/learning_lattice"],
  ["HardnessAssumptions/goppa_code", "MathematicalStructures/goppa_codes"],
  ["HardnessAssumptions/qc_mdpc_decoding", "MathematicalStructures/qc_mdpc"],
  ["HardnessAssumptions/sidh", "KeyExchange/sidh"],
  ["HardnessAssumptions/csidh", "KeyExchange/csidh"],
  ["HardnessAssumptions/sscdh", "HardnessAssumptions/isogeny_based"],
  ["HardnessAssumptions/hfe", "asymmetric/hfe"],
  ["HardnessAssumptions/one_way_hash", "HardnessAssumptions/preimage"],
  ["HardnessAssumptions/aowf", "HardnessAssumptions/hash_based"],
  ["HardnessAssumptions/idealized_models", "ProofModelsAndTechniques/idealized_models"],
  ["HardnessAssumptions/random_oracle", "ProofModelsAndTechniques/random_oracle"],
  ["HardnessAssumptions/ideal_cipher", "ProofModelsAndTechniques/ideal_cipher_model"],
  ["HardnessAssumptions/generic_group", "ProofModelsAndTechniques/generic_group"],
  ["HardnessAssumptions/zk_commitments", "FormalSecurityModels/commitment_models"],
  ["HardnessAssumptions/zk_soundness", "FormalSecurityModels/zk_soundness"],
  ["HardnessAssumptions/kzg_opening", "FormalSecurityModels/kzg_opening"],
  ["FormalSecurityModels/idealized_models", "ProofModelsAndTechniques/idealized_models"],
  ["FormalSecurityModels/random_oracle_model", "ProofModelsAndTechniques/random_oracle"],
  ["FormalSecurityModels/weak_dh_model", "FormalSecurityModels/key_exchange"],
  ["FormalSecurityModels/ind_coa", "FormalSecurityModels/commitment_models"],
  ["FormalSecurityModels/fuc_model", "FormalSecurityModels/composability_models"],
  ["ProofModelsAndTechniques/bn_model", "ProofModelsAndTechniques/composability_models"],
  ["ProofModelsAndTechniques/reduction_to_model", "ProofModelsAndTechniques/idealized_models"],
  ["ProofModelsAndTechniques/simulation_soundness", "FormalSecurityModels/zk_simulation"],
  ["ProofModelsAndTechniques/algebraic_manipulation_detection", "MathematicalStructures/algebraic_manipulation_detection"],
  // Retired labels land on the surrounding category. maskVerif has one canonical entry.
  ["TestingTools/boring_fuzz", "TestingTools/fuzzing_tools"],
  ["TestingTools/faude", "TestingTools/side_channel_tools"],
  ["TestingTools/maskverif", "VerificationTools/maskverif"],
  ["AEAD/gcm_siv_repeat", "AEAD/gcm_siv"],
  ["BlockCiphers/sponge", "AEAD/sponge_based_aead"],
  ["BlockCiphers/ascon_aead128", "AEAD/ascon_aead128"],
  ["BlockCiphers/ascon_128a", "AEAD/ascon128a"],
  ["BlockCiphers/xoodyak", "AEAD/xoodyak"],
  ["BlockCiphers/drygascon", "AEAD/drygascon"],
  ["asymmetric/csidh", "KeyExchange/csidh"],
  ["asymmetric/hfev", "signatures/hfev"],
  ["asymmetric/quartz", "signatures/quartz"],
  ["signatures/hashlms", "signatures/lms_hss"],
].map(([from, to]) => ["#topic/" + from, "#topic/" + to]));

export function resolveTopic(hash) {
  return links.get(redirects.get(hash) ?? hash);
}

function rank(topic, query, key, terms) {
  const { label, words, branch, compactTitle, citation, alternate } = topic;
  if (label === query) return 0;
  if (compactTitle === key) return 1;
  if (topic.identifier === query || alternate.includes(key)) return 2;
  // Full catalogue records carry a publication stage. Rank them ahead of
  // incidental mentions that cite the same document.
  if (citation === key) return topic.node.stage ? 3 : 3.5;
  if (label.startsWith(query) || (key.length > 1 && compactTitle.startsWith(key))) return 4;
  if (key.length >= 3 && alternate.some(name => name.startsWith(key))) return 5;
  if (key.length >= 4 && /[0-9]/.test(key) && citation.startsWith(key)) return 6;
  if (label.includes(query)) return 7;
  const local = label + " " + words;
  if (!terms.some(term => local.includes(term))) return Infinity;
  if (!terms.every(term => local.includes(term) || branch.includes(term))) return Infinity;
  return terms.every(term => label.includes(term)) ? 8 : 9;
}

export function searchTopics(input) {
  const query = normalize(input);
  if (!query) return [];
  const key = query.replaceAll(" ", "");
  const terms = query.split(" ");
  const matches = [];
  for (const topic of topics) {
    const score = rank(topic, query, key, terms);
    if (Number.isFinite(score)) matches.push({ topic, score });
  }
  return matches.sort((a, b) => a.score - b.score || a.topic.title.localeCompare(b.topic.title))
    .map(match => match.topic);
}
