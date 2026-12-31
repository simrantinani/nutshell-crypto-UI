import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as maps from "../src/mindMaps.js";

import { StandardsByTopic, filterReferences } from "../src/references.js";

const pemLabels = readFileSync(new URL("../src/components/PemLabels.jsx", import.meta.url), "utf8");
const standards = readFileSync(new URL("../src/components/Standards.jsx", import.meta.url), "utf8");
const app = readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8");

test("each sidebar entry has one distinct destination", () => {
  const sidebar = app.split("const maps = [")[1].split("];")[0];
  const targets = [...sidebar.matchAll(/id: "([^"]+)"/g)].map(match => match[1]);
  const elements = [...(app + standards + pemLabels).matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.ok(targets.length);
  assert.equal(new Set(targets).size, targets.length);
  for (const id of targets) assert.equal(elements.filter(value => value === id).length, 1, id);
});

test("each displayed tree is mounted once and has unique node IDs", () => {
  const mounted = [...app.matchAll(/raw=\{(\w+)\}/g)].map(match => match[1]);
  assert.equal(new Set(mounted).size, mounted.length);
  assert.deepEqual(mounted.sort(), Object.keys(maps).sort());
  for (const [key, root] of Object.entries(maps)) {
    const seen = new Set();
    function visit(node) {
      assert.ok(node.name && node.id && !seen.has(node.id), key + " / " + node.id);
      seen.add(node.id);
      node.nodes?.forEach(visit);
    }
    visit(root);
  }
});

test("the reference catalogue has distinct, dated, source-linked records", () => {
  const items = StandardsByTopic.nodes.flatMap(group => group.nodes);
  assert.ok(items.length > 0);
  for (const key of ["id", "reference", "source"]) {
    assert.equal(new Set(items.map(item => item[key])).size, items.length, key);
  }
  for (const item of items) {
    assert.ok(item.reference && item.name && item.description && item.stage, item.id);
    assert.equal(new URL(item.source).protocol, "https:");
    assert.equal(new Date(item.reviewed).toISOString().slice(0, 10), item.reviewed);
    assert.equal(item.stage === "Internet-Draft", item.reference.startsWith("draft-"));
  }
});

test("search separates draft proposals from published standards", () => {
  const ids = query => filterReferences(query).flatMap(group => group.nodes.map(item => item.id));
  assert.deepEqual(ids("  203  fips  "), ["mlkem"]);
  assert.deepEqual(ids("TLS draft"), ["mlkem_tls"]);
  assert.deepEqual(ids("10024"), ["pq_tls"]);
  assert.deepEqual(ids("unknown-reference"), []);
  assert.deepEqual(ids("XTS"), ["nist800_38e"]);
  assert.deepEqual(ids("authenticated XTS"), []);
});

import { lookupLesson, paths } from "../src/cheatsheets/lessons.js";

test("guided lessons have a catalogue source and stable navigation", () => {
  const sources = StandardsByTopic.nodes.flatMap(group => group.nodes);
  for (const path of paths) {
    assert.ok(path.lessons.length > 1);
    assert.ok(app.includes('setCheatSheetNode({ id: "' + path.lessons[0].id + '" })'));
    path.lessons.forEach((lesson, index) => {
      const entry = lookupLesson(lesson.id);
      assert.equal(entry.path, path);
      assert.equal(entry.index, index);
      assert.ok(sources.includes(lesson.source), lesson.id);
      assert.ok(lesson.title && lesson.question && lesson.answer && lesson.example && lesson.limit);
    });
  }
});

test("all AES-GCM leaves lead to the same lesson", () => {
  function leaves(node) {
    return node.nodes?.length ? node.nodes.flatMap(leaves) : [node];
  }
  const matches = Object.values(maps).flatMap(leaves).filter(node => ["AES-GCM", "GCM"].includes(node.name));
  assert.ok(matches.length >= 3);
  for (const node of matches) assert.equal(lookupLesson(node.id), lookupLesson("gcm"));
  assert.equal(lookupLesson("gcm_siv"), undefined);
});

import { searchTopics, resolveTopic } from "../src/topicSearch.js";

test("all map nodes round-trip through a unique link and ancestor path", () => {
  for (const [tree, root] of Object.entries(maps)) {
    function visit(node, ancestors) {
      const topic = resolveTopic("#topic/" + encodeURIComponent(tree) + "/" + encodeURIComponent(node.id));
      assert.equal(topic.node, node);
      assert.deepEqual(topic.ancestors, ancestors);
      node.nodes?.forEach(child => visit(child, [...ancestors, node.id]));
    }
    visit(root, []);
  }
  assert.equal(resolveTopic("#topic/unknown/aes"), undefined);
});

test("search ranks exact names first and preserves repeated topics", () => {
  assert.equal(searchTopics(" SHA-256 ")[0].node.id, "sha256");
  assert.equal(searchTopics("pkcs 7")[0].node.id, "pkcs7");
  assert.deepEqual(searchTopics("aes gcm").slice(0, 2).map(t => t.tree), ["AEAD", "BlockCiphers"]);
  assert.equal(searchTopics("aes gcm")[0].trail, "AEAD › Block Cipher-Based");
  assert.equal(searchTopics("entropy source")[0].node.id, "entropy_source");
  assert.deepEqual(searchTopics(" -- "), []);
});

test("older algorithm bookmarks resolve to the corrected topic", () => {
  const moves = [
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
  ];
  for (const [from, to] of moves) {
    assert.equal(resolveTopic("#topic/" + from)?.href, "#topic/" + to);
  }
});

test("algorithm maps distinguish key agreement, signatures and authenticated encryption", () => {
  const topic = path => resolveTopic("#topic/" + path);
  assert.ok(topic("signatures/hss_hierarchical").ancestors.includes("hash_based"));
  assert.ok(topic("signatures/qtesla").ancestors.includes("lattice_based"));
  assert.equal(topic("signatures/dsa").node.status, "legacy");
  assert.equal(topic("KeyExchange/x25519").node.reference, "RFC 7748");
  assert.equal(topic("signatures/ed25519").node.reference, "RFC 8032");
  assert.equal(topic("KeyExchange/pq_tls").node, topic("Protocols/pq_tls").node);
  assert.equal(searchTopics("AES-GCM-SIV").filter(t => t.tree === "AEAD" && t.title === "AES-GCM-SIV").length, 1);
  for (const size of [512, 768, 1024]) {
    assert.equal(topic("asymmetric/mlkem" + size).node.reference, "FIPS 203");
    assert.equal(topic("asymmetric/kyber" + size).node.status, "legacy");
  }
});

import { docs, tls13 } from "../src/references.js";

test("protocol records use current sources and keep distinct security roles", () => {
  assert.equal(tls13.reference, "RFC 9846");
  assert.deepEqual(filterReferences("RFC 8446").flatMap(group => group.nodes), [tls13]);
  assert.equal(lookupLesson("tls13").path.lessons.at(-1).source, tls13);
  assert.equal(resolveTopic("#topic/EncodingFormats/tls_records").node.source, tls13.source);
  assert.equal(resolveTopic("#topic/Protocols/ikev1").node.status, "legacy");
  assert.equal(resolveTopic("#topic/Protocols/oauth2").node, docs.oauth);
  assert.equal(resolveTopic("#topic/Protocols/openid_connect").node, docs.oidc);
  assert.ok(resolveTopic("#topic/Protocols/dane").ancestors.includes("auth_identity"));
  const catalogue = StandardsByTopic.nodes.flatMap(group => group.nodes);
  for (const record of Object.values(docs)) assert.ok(catalogue.includes(record), record.id);
});

test("each certificate lesson opens from its searchable map entry", () => {
  const steps = ["x509", "spki", "asn1", "der", "pem"];
  steps.forEach((id, index) => {
    const entry = lookupLesson(id);
    assert.equal(entry.index, index);
    assert.equal(entry.path.lessons[index].id, id);
    assert.equal(searchTopics(id)[0].node.id, id);
    assert.equal(resolveTopic("#topic/EncodingFormats/" + id).node.source, entry.path.lessons[index].source.source);
  });
});

test("chapter 5–7 maps and both security definition and proof maps cite their leaves", () => {
  const records = StandardsByTopic.nodes.flatMap(group => group.nodes);
  function check(node) {
    if (node.nodes?.length) return node.nodes.forEach(check);
    assert.ok(node.description?.trim(), node.name);
    const source = records.find(item => item.source === node.source);
    assert.ok(source, node.name);
    assert.equal(node.reference, source.reference, node.name);
    assert.equal(node.reviewed, source.reviewed, node.name);
  }
  check(maps.FormalSecurityModels);
  check(maps.ProofModelsAndTechniques);
  check(maps.Libraries);
  check(maps.VerificationTools);
  check(maps.TestingTools);
  check(maps.DesignTrustModels);
  check(maps.DeploymentArchitectures);
  check(maps.Protocols);
  check(maps.EncodingFormats);
});

test("signature verification lessons follow searchable trust and deployment bookmarks", () => {
  const path = lookupLesson("trust_anchor").path;
  const ids = ["trust_anchor", "managed_signer", "local_verification", "issuer_rotation"];
  assert.deepEqual(path.lessons.map(step => step.id), ids);
  ids.forEach((id, i) => {
    const tree = i === 0 ? "DesignTrustModels" : "DeploymentArchitectures";
    const { node } = resolveTopic("#topic/" + tree + "/" + id);
    assert.ok(searchTopics(node.name).some(result => result.node === node));
    assert.equal(node.source, path.lessons[i].source.source);
  });
});

test("retired libraries remain discoverable and separate from other tools", () => {
  for (const id of ["cryptojs", "tinycrypt", "sodiumoxide"]) {
    const topic = resolveTopic("#topic/Libraries/" + id);
    assert.ok(topic.ancestors.includes("retired_libraries"));
    assert.equal(topic.node.status, "legacy");
    assert.equal(searchTopics(id)[0].node, topic.node);
  }
  assert.equal(resolveTopic("#topic/Libraries/liboqs").node.status, "research");
  assert.equal(resolveTopic("#topic/Libraries/boringssl").node.status, "caution");
  assert.equal(resolveTopic("#topic/Libraries/xcrypto_tls").node.source, "https://pkg.go.dev/crypto/tls");
  assert.equal(resolveTopic("#topic/TestingTools/wycheproof").ancestors.at(-1), "conformance");
  assert.equal(resolveTopic("#topic/TestingTools/maskverif").tree, "VerificationTools");
  assert.equal(resolveTopic("#topic/TestingTools/faude").node.id, "side_channel_tools");
  assert.equal(resolveTopic("#topic/TestingTools/boring_fuzz").node.id, "fuzzing_tools");
});

test("each record encryption lesson links to its own Tink source", () => {
  const steps = lookupLesson("tink_record").path.lessons;
  assert.equal(steps.length, 4);
  for (const { id, source } of steps) {
    assert.equal(resolveTopic("#topic/Libraries/" + id).node, source);
    assert.ok(source.source.startsWith("https://developers.google.com/tink/"));
  }
});

test("the security claim path separates correctness, privacy, integrity and replay", () => {
  const ids = ["record_correctness", "record_privacy", "ae_ind_cpa_int_ctxt", "record_replay"];
  const { path } = lookupLesson(ids[0]);
  assert.deepEqual(path.lessons.map(step => step.id), ids);
  for (const step of path.lessons) {
    const { node } = resolveTopic("#topic/FormalSecurityModels/" + step.id);
    assert.equal(step.source.source, node.source);
    assert.ok(searchTopics(node.name).some(result => result.node === node));
  }
});

test("older proof categories point to the appropriate model or property", () => {
  for (const [old, target] of [
    ["HardnessAssumptions/random_oracle", "ProofModelsAndTechniques/random_oracle"],
    ["HardnessAssumptions/zk_soundness", "FormalSecurityModels/zk_soundness"],
    ["HardnessAssumptions/kzg_opening", "FormalSecurityModels/kzg_opening"],
    ["ProofModelsAndTechniques/algebraic_manipulation_detection", "MathematicalStructures/algebraic_manipulation_detection"],
    ["FormalSecurityModels/ind_coa", "FormalSecurityModels/commitment_models"],
  ]) {
    assert.equal(resolveTopic("#topic/" + old)?.href, "#topic/" + target);
  }
  assert.equal(resolveTopic("#topic/ProofModelsAndTechniques/tight_reduction").ancestors.at(-1), "proof_bounds");
});

import { findTerms, glossary, routes } from "../src/reader.js";

test("glossary definitions have unique names, live map destinations and matching citations", () => {
  const sources = StandardsByTopic.nodes.flatMap(group => group.nodes);
  assert.ok(glossary.length >= 105);
  assert.equal(new Set(glossary.map(item => item.name)).size, glossary.length);
  for (const { name, expansion, definition, topic, source } of glossary) {
    assert.ok(expansion.trim() && definition.trim(), name);
    assert.equal(resolveTopic(topic.href).node, topic.node);
    assert.ok(sources.some(record => record.source === source.source && record.reference === source.reference), name);
    assert.equal(findTerms(name)[0].name, name);
  }
});

test("glossary ranks exact acronyms before mentions and accepts expanded names", () => {
  for (const [query, name] of [
    ["mac", "MAC"], ["  ML KEM ", "ML-KEM"], ["X509", "X.509"], ["sha256", "SHA-256"],
    ["key derivation", "HKDF"], ["json web token", "JWT"], ["transport layer security", "TLS"],
    ["subject public key info", "SPKI"], ["GCM", "AES-GCM"],
  ]) assert.equal(findTerms(query)[0].name, name);
  assert.equal(findTerms(" "), glossary);
  assert.deepEqual(findTerms("..."), []);
  assert.deepEqual(findTerms("nonexistentterm"), []);
});

test("each route has stable step IDs, complete lessons and catalogue sources", () => {
  const sources = StandardsByTopic.nodes.flatMap(group => group.nodes);
  assert.deepEqual(routes.map(route => route.id), ["beginner", "developer", "theory"]);
  for (const { goal, lessons } of routes) {
    assert.ok(goal && lessons.length > 1);
    assert.equal(new Set(lessons.map(item => item.id)).size, lessons.length);
    for (const item of lessons) {
      assert.ok(item.id && item.title && item.question && item.answer && item.example && item.limit);
      assert.ok(sources.some(record => record.source === item.source.source), item.id);
    }
  }
});

test("every map citation uses a matching catalogue entry and review date", () => {
  const catalogue = new Map(StandardsByTopic.nodes.flatMap(group => group.nodes).map(item => [item.source, item]));
  function visit(node) {
    if (node.source) {
      const record = catalogue.get(node.source);
      assert.ok(record, node.name);
      assert.equal(node.reference, record.reference, node.name);
      assert.equal(node.reviewed, record.reviewed, node.name);
    }
    if (node.status) assert.ok(["legacy", "broken", "research", "caution"].includes(node.status), node.name);
    assert.equal(node.name.trim(), node.name);
    node.nodes?.forEach(visit);
  }
  Object.values(maps).forEach(visit);
});

test("shared mode labels retain the same source and warning across chapters", () => {
  const groups = [
    ["modes/ccm", "AEAD/ccm", "BlockCiphers/aes_ccm"],
    ["modes/ocb", "AEAD/ocb", "BlockCiphers/aes_ocb"],
    ["modes/siv", "AEAD/siv", "BlockCiphers/aes_siv"],
    ["modes/ctr", "StreamCiphers/ctr_mode", "BlockCiphers/aes_ctr"],
    ["modes/cbc", "BlockCiphers/aes_cbc"],
    ["modes/ascon_128a", "AEAD/ascon128a"],
    ...["xoodyak", "drygascon", "cwc", "hs1_siv", "eax"].map(id => ["modes/" + id, "AEAD/" + id]),
    ...["3des", "rc5", "rc6", "des"].map(id => ["primitives/" + id, "BlockCiphers/" + id]),
  ];
  for (const paths of groups) {
    const [first, ...others] = paths.map(path => resolveTopic("#topic/" + path).node);
    assert.ok(first.source && first.description, first.id);
    for (const item of others) {
      assert.equal(item.source, first.source, item.id);
      assert.equal(item.status, first.status, item.id);
    }
  }
  assert.equal(resolveTopic("#topic/KeyExchange/rlwe_dh").href, "#topic/KeyExchange/newhope");
  assert.equal(resolveTopic("#topic/EncodingFormats/pkcs1").node.status, undefined);
  assert.equal(resolveTopic("#topic/asymmetric/pkcs1").node.status, "legacy");
  assert.equal(resolveTopic("#topic/PaddingSchemes/pkcs1_v15_enc").node.status, "legacy");
});

test("every map leaf has its own explanation and catalogue citation", () => {
  function check(node) {
    if (node.nodes?.length) return node.nodes.forEach(check);
    assert.ok(node.description?.trim() && node.reference && node.source, node.id);
  }
  Object.values(maps).forEach(check);
});

test("curve and mode entries retain the intended references", () => {
  assert.equal(resolveTopic("#topic/modes/ocb").node.reference, "RFC 7253");
  assert.equal(resolveTopic("#topic/GroupParametersTree/modp2048").node.reference, "RFC 8247");
  assert.equal(resolveTopic("#topic/GroupParametersTree/modp2048").node.status, undefined);
});

test("cipher search preserves publication details and historical warnings", () => {
  const present = resolveTopic("#topic/BlockCiphers/present_ctr").node;
  assert.equal(present.reference, "ISO/IEC 29192-2:2019");
  assert.equal(present.status, undefined);
  assert.equal(resolveTopic("#topic/StreamCiphers/trivium").node.reference, "ISO/IEC 29192-3:2012");
  assert.equal(searchTopics("A5/2")[0].node.status, "broken");
  assert.equal(searchTopics("Yarrow")[0].node.status, "legacy");
  const kasumi = ["primitives", "BlockCiphers"].map(tree => resolveTopic("#topic/" + tree + "/kasumi").node);
  assert.equal(kasumi[0].source, kasumi[1].source);
  assert.ok(kasumi.every(node => node.status === "legacy"));
});

test("threshold signing and secret recovery have separate searchable destinations", () => {
  const frost = resolveTopic("#topic/signatures/frost");
  assert.equal(searchTopics("FROST")[0].href, frost.href);
  assert.equal(frost.node.reference, "RFC 9591");
  assert.equal(frost.node.stage, "Informational");
  for (const id of ["shamir", "vss", "ramp"]) {
    const topic = resolveTopic("#topic/primitives/" + id);
    assert.ok(topic.node.description && topic.node.source);
    assert.equal(searchTopics(topic.title)[0].href, topic.href);
  }
  assert.equal(resolveTopic("#topic/signatures/quartz").node.status, "legacy");
  assert.equal(resolveTopic("#topic/signatures/hfev").node.status, "research");
});

test("hybrid encryption and hybrid TLS point to different specifications", () => {
  for (const [path, reference] of [["asymmetric/hpke", "RFC 9180"], ["KeyExchange/pq_tls", "RFC 10024"]]) {
    const href = "#topic/" + path;
    assert.ok(app.includes('href="' + href + '"'));
    assert.equal(resolveTopic(href).node.reference, reference);
  }
  assert.equal(findTerms("HPKE")[0].topic.href, "#topic/asymmetric/hpke");
});

test("historical names keep their destinations and warnings", () => {
  const topic = path => resolveTopic("#topic/" + path).node;
  for (const path of ["asymmetric/sike", "KeyExchange/sidh", "GroupParametersTree/sike_p434", "GroupParametersTree/sidh_p751"]) {
    assert.equal(topic(path).status, "broken");
    assert.equal(topic(path).source, "https://sike.org/");
  }
  assert.equal(topic("primitives/elgamal_enc").source, topic("asymmetric/elgamal").source);
  assert.equal(topic("asymmetric/elgamal").status, "legacy");
  assert.equal(topic("asymmetric/ntru").reference, "NIST · PQC round one");
  assert.equal(topic("primitives/ntru").reference, "NIST · PQC round three");
  assert.match(topic("KeyExchange/curve3617").name, /Curve41417/);
  assert.equal(topic("KeyExchange/threebears").reference, "NIST · PQC round two");
});

test("the sealed bid example links to separate commitment and proof branches", () => {
  for (const [id, branch] of [["pedersen", "commitments"], ["bulletproofs", "zk"], ["fri", "zk"]]) {
    const href = "#topic/primitives/" + id;
    const topic = resolveTopic(href);
    assert.equal(topic.ancestors.at(-1), branch);
    assert.equal(searchTopics(id)[0].href, href);
    if (id !== "fri") assert.ok(app.includes('href="' + href + '"'));
  }
});

test("special soundness and special HVZK share a source and have distinct definitions", () => {
  const sound = resolveTopic("#topic/SecurityGoalsAndProperties/special_soundness").node;
  const privacy = resolveTopic("#topic/SecurityGoalsAndProperties/special_hvzk").node;
  assert.ok(sound.source && sound.source === privacy.source);
  assert.notEqual(sound.description, privacy.description);
  assert.equal(searchTopics("special HVZK")[0].node, privacy);
});

test("curve entries share references and labels across both parameter maps", () => {
  for (const id of ["bls12381", "bn254"]) {
    const group = resolveTopic("#topic/GroupParametersTree/" + id).node;
    const structure = resolveTopic("#topic/MathematicalStructures/" + id).node;
    assert.equal(group.source, structure.source);
    assert.equal(group.status, structure.status);
  }
  for (const id of ["csidh_512", "csidh_1024", "ctidh_512"]) {
    const topic = resolveTopic("#topic/GroupParametersTree/" + id);
    assert.equal(topic.ancestors.at(-1), "class_group_action_family");
    assert.equal(topic.node.status, "research");
  }
});

test("the field and group examples point to the matching specifications", () => {
  for (const [path, reference] of [
    ["MathematicalStructures/gf_2n", "FIPS 197"],
    ["GroupParametersTree/modp2048", "RFC 8247"],
    ["GroupParametersTree/ffdhe2048", "RFC 7919"],
  ]) {
    const href = "#topic/" + path;
    assert.ok(app.includes('href="' + href + '"'));
    assert.equal(resolveTopic(href).node.reference, reference);
  }
});

test("the discussion of channel security separates network observations and endpoint state", () => {
  for (const [id, parent] of [
    ["eavesdropper", "network_control"], ["mitm", "network_control"],
    ["state_recovery", "endpoint_state"],
  ]) {
    const href = "#topic/AdversarialCapabilities/" + id;
    assert.ok(app.includes('href="' + href + '"'));
    assert.equal(resolveTopic(href).ancestors.at(-1), parent);
  }
  assert.equal(searchTopics("known plaintext")[0].ancestors.at(-1), "oracle_access");
  assert.equal(findTerms("QPT")[0].topic.node.id, "quantum");
});

test("password exchanges keep distinct names, links and RFCs", () => {
  for (const [name, id, number] of [
    ["SPAKE2", "spake2", 9382], ["SPAKE2+", "spake2_plus", 9383], ["OPAQUE", "opaque", 9807],
  ]) {
    const href = "#topic/KeyExchange/" + id;
    const topic = resolveTopic(href);
    assert.equal(topic.node.reference, "RFC " + number);
    assert.equal(topic.node.stage, "Informational");
    assert.equal(searchTopics(name)[0].href, href);
    assert.equal(findTerms(name)[0].topic.href, href);
    assert.ok(app.includes('href="' + href + '"'));
  }
  assert.equal(searchTopics("spake2 plus")[0].node.id, "spake2_plus");
  assert.equal(searchTopics("SPHINCS+")[0].title, "SPHINCS+");
});

test("retired exchange names open the section and published proposals retain warnings", () => {
  for (const id of ["tacke", "sidw"]) {
    assert.equal(resolveTopic("#topic/KeyExchange/" + id).href, "#topic/KeyExchange/isogeny");
  }
  for (const [id, status] of [["bsidh", "caution"], ["csurf", "research"], ["aedh", "caution"]]) {
    assert.equal(resolveTopic("#topic/KeyExchange/" + id).node.status, status);
  }
});

test("older assumption bookmarks lead to the appropriate concept or parent", () => {
  for (const [id, target] of [
    ["sidh", "KeyExchange/sidh"], ["csidh", "KeyExchange/csidh"],
    ["hfe", "asymmetric/hfe"], ["goppa_code", "MathematicalStructures/goppa_codes"],
    ["qc_mdpc_decoding", "MathematicalStructures/qc_mdpc"],
    ["ideal_lwe", "HardnessAssumptions/learning_lattice"],
    ["sscdh", "HardnessAssumptions/isogeny_based"],
    ["one_way_hash", "HardnessAssumptions/preimage"],
    ["aowf", "HardnessAssumptions/hash_based"],
  ]) {
    const topic = resolveTopic("#topic/HardnessAssumptions/" + id);
    assert.equal(topic.href, "#topic/" + target);
    if (topic.node.nodes.length) assert.ok(topic.node.showDescription && topic.node.description);
  }
  assert.equal(resolveTopic("#topic/HardnessAssumptions/sidh").node.status, "broken");
});

test("the reading examples and glossary distinguish similar questions", () => {
  for (const id of ["subset_sum", "cdh", "ddh"]) {
    const href = "#topic/HardnessAssumptions/" + id;
    assert.ok(app.includes('href="' + href + '"'));
    assert.ok(resolveTopic(href).node.source);
  }
  for (const id of ["cdh", "ddh", "svp", "sivp", "cvp"]) {
    assert.equal(findTerms(id)[0].topic.href, "#topic/HardnessAssumptions/" + id);
  }
  for (const id of ["factorization", "rsa", "preimage", "second_preimage", "collision"]) {
    const topic = resolveTopic("#topic/HardnessAssumptions/" + id);
    assert.ok(searchTopics(topic.title).some(result => result.href === topic.href));
  }
});

test("original examples remain searchable alongside newer alternatives", () => {
  for (const [query, path] of [
    ["Keychain", "KeyManagementEntropy/apple_keychain"],
    ["DPAPI", "KeyManagementEntropy/windows_dpapi"],
    ["SGX", "KeyManagementEntropy/intel_sgx"],
    ["asn1crypto", "Libraries/asn1crypto"],
    ["asn1.js", "Libraries/asn1js"],
    ["ECC blinding", "SideChannelProtections/ecc_randomization"],
    ["coin flipping", "MathematicalStructures/coin_flipping"],
    ["public randomness beacons", "MathematicalStructures/public_beacon"],
  ]) {
    assert.equal(searchTopics(query)[0].href, "#topic/" + path, query);
  }
  assert.equal(resolveTopic("#topic/AdversarialCapabilities/universal").node.id, "identity_targeting");
  assert.equal(resolveTopic("#topic/primitives/ot_flexible").node.id, "oblivious_transfer");
});
