import test from "node:test";
import assert from "node:assert/strict";
import { comparisonFor, operations, pairs, pairHref, resolveComparison } from "../src/comparisons.js";
import { resolveNote } from "../src/topicPages.js";

test("every operation has a topic, a cited specification and a default comparison", () => {
  assert.equal(new Set(operations.map(item => item.id)).size, operations.length);
  for (const operation of operations) {
    const topic = resolveNote(operation.href);
    assert.equal(operation.title, topic.title);
    assert.ok(operation.reference && operation.source.startsWith("https://"));
    assert.equal(operation.source, topic.node.source);
    assert.equal(resolveComparison(comparisonFor(topic)).left, operation);
    for (const key of ["role", "input", "output", "use", "scope"]) assert.ok(operation[key]);
  }
});

test("all ordered pairs round-trip, with the same editorial note in either order", () => {
  for (const left of operations) for (const right of operations) {
    const pair = resolveComparison(pairHref(left.id, right.id));
    if (left === right) assert.equal(pair, null);
    else {
      assert.ok(pair.distinction, left.id + " / " + right.id);
      assert.equal(pair.distinction, resolveComparison(pairHref(right.id, left.id)).distinction);
      assert.equal(pair.left, left);
      assert.equal(pair.right, right);
    }
  }
  for (const [a,b,text] of pairs) {
    assert.equal(resolveComparison(pairHref(a,b)).distinction, text);
    assert.equal(resolveComparison(pairHref(b,a)).distinction, text);
  }
});

test("invalid comparison addresses do not select an unrelated pair", () => {
  for (const hash of ["#compare", "#compare/gcm", "#compare/unknown/hmac",
    "#compare/hmac/ed25519/extra", "#notes/hmac/ed25519"]) assert.equal(resolveComparison(hash), null);
});
