import test from "node:test";
import assert from "node:assert/strict";
import { searchTopics } from "../src/topicSearch.js";

test("compact spellings and prefixes preserve all matching map contexts", () => {
  const matches = searchTopics("aesgcm");
  assert.deepEqual(matches.slice(0, 2).map(item => item.href),
    ["#topic/AEAD/gcm", "#topic/BlockCiphers/aes_gcm"]);
  assert.equal(searchTopics("AESG")[0].title, "AES-GCM");
  assert.equal(searchTopics("mlkem768")[0].title, "ML-KEM-768");
  assert.equal(searchTopics("SPAKE2+")[0].node.id, "spake2_plus");
  assert.equal(searchTopics("SPAKE2")[0].node.id, "spake2");
  assert.deepEqual(searchTopics("..."), []);
});

test("aliases lead to the relevant overview ahead of examples", () => {
  for (const [query, id] of [
    ["KEM", "asymmetric_full"], ["key encapsulation mechanism", "asymmetric_full"],
    ["authenticated encryption with associated data", "aead_algorithms"],
    ["PKI", "x509"], ["digital signature", "signatures"],
    ["advanced encryption standard", "aes"], ["Key derivation function", "kdf"],
  ]) assert.equal(searchTopics(query)[0].node.id, id, query);
});

test("standards numbers rank their primary entries before incidental citations", () => {
  for (const [query, id] of [
    ["RFC5869", "hkdf"], ["rfc 7748", "x25519"], ["fips203", "mlkem"],
    ["FIPS 197", "aes"], ["SP80038D", "gcm"],
  ]) assert.equal(searchTopics(query)[0].node.id, id, query);
});
