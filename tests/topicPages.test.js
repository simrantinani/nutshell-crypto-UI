import test from "node:test";
import assert from "node:assert/strict";
import * as maps from "../src/mindMaps.js";
import { noteHref, pageDetails, resolveNote } from "../src/topicPages.js";
import { resolveTopic } from "../src/topicSearch.js";

test("every note links to its own map and preserves its context and citation", () => {
  for (const [name, root] of Object.entries(maps)) {
    function visit(node, path) {
      const topic = resolveNote(noteHref(name, node.id));
      assert.equal(topic.node, node);
      assert.equal(resolveTopic(topic.href), topic);
      const { parents, children, related, siblings, source } = pageDetails(topic);
      assert.deepEqual(parents.map(item => item.node.id), path);
      assert.deepEqual(children.map(item => item.node.id), (node.nodes ?? []).map(child => child.id));
      if (!children.length) assert.ok(source?.source && source.reference, topic.href);
      for (const item of [...related, ...siblings]) {
        assert.ok(item && item !== topic);
        assert.equal(resolveNote(noteHref(item.tree, item.node.id)), item);
      }
      for (const child of node.nodes ?? []) visit(child, [...path, node.id]);
    }
    visit(root, []);
  }
});

test("note URLs preserve redirects and remain separate from map bookmarks", () => {
  assert.equal(resolveNote("#notes/KeyExchange/rlwe_dh"), resolveTopic("#topic/KeyExchange/newhope"));
  assert.equal(resolveNote("#topic/primitives/aes"), undefined);
  assert.equal(resolveNote("#notes/unknown/%"), undefined);
  assert.notEqual(resolveNote("#notes/primitives/aes"), resolveNote("#notes/BlockCiphers/aes"));
});
