import test from "node:test";
import assert from "node:assert/strict";
import * as maps from "../src/mindMaps.js";
import { noteHref, resolveNote } from "../src/topicPages.js";
import { publicPath, routeKey, topicMetadata } from "../src/sitePages.js";

test("each map entry has a distinct public URL that round-trips to its saved key", () => {
  const paths = new Set();
  for (const [tree, root] of Object.entries(maps)) {
    function visit(node) {
      const key = noteHref(tree, node.id);
      const { path, title, description } = topicMetadata(resolveNote(key));
      assert.equal(publicPath(key), path);
      assert.equal(routeKey({ pathname: path, hash: "" }), key);
      assert.equal(routeKey({ pathname: path.slice(0, -1), hash: "" }), key);
      assert.ok(title && description && !paths.has(path), path);
      paths.add(path);
      for (const child of node.nodes ?? []) visit(child);
    }
    visit(root);
  }
});

test("legacy names resolve and map navigation takes precedence over the current note", () => {
  assert.equal(publicPath("#notes/KeyExchange/rlwe_dh"), "/notes/KeyExchange/newhope/");
  const hash = "#topic/primitives/aes";
  assert.equal(routeKey({ pathname: "/notes/primitives/aes/", hash }), hash);
  assert.equal(publicPath(hash), "/" + hash);
  assert.equal(publicPath("#reading-list"), "/#reading-list");
});
