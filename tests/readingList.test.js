import test from "node:test";
import assert from "node:assert/strict";
import { parseList, updateList } from "../src/readingList.js";
import { searchTopics } from "../src/topicSearch.js";
import { noteHref } from "../src/topicPages.js";

const aes = "#notes/primitives/aes";
const other = "#notes/BlockCiphers/aes";

test("saved topics retain their map context independently of history", () => {
  const initial = parseList(null);
  let list = updateList(initial, "bookmark", aes);
  list = updateList(list, "bookmark", other);
  list = updateList(list, "visit", aes);
  assert.deepEqual(updateList(list, "clear").saved, [other, aes]);
  assert.deepEqual(updateList(list, "bookmark", aes).saved, [other]);
  assert.deepEqual(initial.saved, []);
});

test("history deduplicates, respects pause, and keeps only the latest 20", () => {
  let list = parseList(null);
  const links = searchTopics("key").slice(0, 22).map(item => noteHref(item.tree, item.node.id));
  for (const link of links) list = updateList(list, "visit", link);
  assert.deepEqual(list.recent, links.slice(-20).reverse());
  list = updateList(list, "visit", links[10]);
  assert.equal(list.recent[0], links[10]);
  assert.equal(new Set(list.recent).size, 20);
  list = updateList(list, "pause");
  assert.equal(updateList(list, "visit", aes), list);
  assert.deepEqual(updateList(list, "clear").recent, []);
});

test("invalid and stale entries are discarded and redirected links are canonicalized", () => {
  assert.deepEqual(parseList("corrupt"), parseList(null));
  const list = parseList(JSON.stringify({ saved: [null, aes, aes, "https://example.org", "#notes/unknown/id"],
    recent: ["#notes/KeyExchange/rlwe_dh"], paused: "false" }));
  assert.deepEqual(list, { saved: [aes], recent: ["#notes/KeyExchange/newhope"], paused: false });
  assert.equal(updateList(list, "visit", "#notes/unknown/id"), list);
});
