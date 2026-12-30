import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as maps from "../src/mindMaps.js";

const app = readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8");

test("each sidebar entry has one distinct destination", () => {
  const sidebar = app.split("const maps = [")[1].split("];")[0];
  const targets = [...sidebar.matchAll(/id: "([^"]+)"/g)].map(match => match[1]);
  const elements = [...app.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.ok(targets.length);
  assert.equal(new Set(targets).size, targets.length);
  for (const id of targets) assert.equal(elements.filter(value => value === id).length, 1, id);
});

test("each displayed tree is mounted once and has unique node IDs", () => {
  const mounted = [...app.matchAll(/raw=\{(\w+)\}/g)].map(match => match[1]);
  assert.equal(new Set(mounted).size, mounted.length);
  assert.deepEqual(mounted.sort(), Object.keys(maps).filter(key => key !== "StandardsByTopic").sort());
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
