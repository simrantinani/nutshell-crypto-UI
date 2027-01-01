import { resolveTopic } from "./topicSearch.js";
import { lookupLesson } from "./cheatsheets/lessons.js";

export function noteHref(tree, id) {
  return "#notes/" + encodeURIComponent(tree) + "/" + encodeURIComponent(id);
}

export function resolveNote(hash) {
  if (!hash.startsWith("#notes/")) return undefined;
  return resolveTopic("#topic/" + hash.slice("#notes/".length));
}

// Cross-map references are explicit. The same ID can have different meanings
// in different maps, and a shared standard need not imply a shared purpose.
const connections = [
  ["primitives/aes", "AEAD/gcm", "BlockCiphers/aes", "Protocols/tls13"],
  ["primitives/sha256", "primitives/hmac", "primitives/hkdf"],
  ["Protocols/tls13", "KeyExchange/x25519", "EncodingFormats/x509", "primitives/hkdf"],
  ["EncodingFormats/x509", "EncodingFormats/der", "EncodingFormats/pem", "DesignTrustModels/trust_anchor"],
  ["AEAD/gcm", "FormalSecurityModels/record_correctness", "FormalSecurityModels/record_replay", "Libraries/tink_context"],
  ["Libraries/tink_rotation", "KeyManagementEntropy/automated_rotation", "KeyManagementEntropy/aes_kw"],
];

export function pageDetails(topic) {
  const { node, tree, ancestors } = topic;
  const local = id => resolveNote(noteHref(tree, id));
  const parents = ancestors.map(local);
  const children = (node.nodes ?? []).map(child => local(child.id));
  const entry = lookupLesson(node.id);
  const lesson = entry?.path.lessons[entry.index];
  const source = node.source ? node : lesson?.source;
  const key = tree + "/" + node.id;
  const related = [...new Set(connections.filter(group => group.includes(key)).flat())]
    .filter(path => path !== key)
    .map(path => resolveTopic("#topic/" + path));
  const siblings = (parents.at(-1)?.node.nodes ?? [])
    .filter(item => item.id !== node.id).map(item => local(item.id));
  return { parents, children, lesson, source, related, siblings };
}
