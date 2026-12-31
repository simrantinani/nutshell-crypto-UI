// Run with node scripts/audit-guide.mjs [--missing]. This checks local data.
// Publisher status and link availability still require an editorial review.
import * as maps from "../src/mindMaps.js";
import { lookupLesson } from "../src/cheatsheets/lessons.js";
import { StandardsByTopic } from "../src/references.js";
import { resolveTopic } from "../src/topicSearch.js";
import process from "node:process";

const references = StandardsByTopic.nodes.flatMap(group => group.nodes);
const byUrl = new Map(references.map(record => [record.source, record]));
const labels = new Map();
const errors = [];
const missing = [];
const rows = [];
const statuses = new Set(["legacy", "broken", "caution", "research"]);
const visit = (tree, node, row) => {
  const link = "#topic/" + tree + "/" + encodeURIComponent(node.id);
  row.topics++;
  if (resolveTopic(link)?.node !== node) errors.push(link + " does not round-trip");
  if (node.name.trim() !== node.name) errors.push(link + " has surrounding whitespace");
  if (node.status && !statuses.has(node.status)) errors.push(link + " has an unrecognized warning");
  if (node.nodes?.length) {
    const siblings = new Set();
    for (const child of node.nodes) {
      const key = child.name.trim().toLowerCase();
      if (siblings.has(key)) errors.push(link + " repeats " + child.name);
      siblings.add(key);
      visit(tree, child, row);
    }
    return;
  }

  row.leaves++;
  const entry = lookupLesson(node.id);
  const lesson = entry?.path.lessons[entry.index];
  // A lesson may supplement a topic. It must not mask an uncited map entry.
  const gaps = [];
  if (!node.description?.trim()) {
    row.noExplanation++;
    gaps.push("explanation");
  }
  if (!node.source || !node.reference || !node.reviewed) {
    row.noSource++;
    gaps.push("source");
  }
  if (gaps.length) missing.push([link, node.name, gaps.join(" + ")]);
  for (const item of new Set([node, lesson?.source])) {
    if (!item?.source) continue;
    const record = byUrl.get(item.source);
    if (!record || record.reference !== item.reference || record.reviewed !== item.reviewed) {
      errors.push(link + " has a missing or inconsistent catalogue record");
    }
  }

  // IDs are scoped to a map. PKCS #1 key formats and encryption can share an ID.
  const key = node.name.trim().toLowerCase();
  const previous = labels.get(key);
  if (previous && previous.status !== node.status) {
    errors.push(previous.link + " and " + link + " disagree on the warning for " + node.name);
  }
  labels.set(key, { link, status: node.status });
};

for (const [tree, root] of Object.entries(maps)) {
  const row = { tree, topics: 0, leaves: 0, noExplanation: 0, noSource: 0 };
  visit(tree, root, row);
  rows.push(row);
}
const totals = { tree: "All maps" };
for (const key of ["topics", "leaves", "noExplanation", "noSource"]) {
  totals[key] = rows.reduce((sum, row) => sum + row[key], 0);
}
console.table([...rows, totals]);
if (process.argv.includes("--missing")) {
  for (const line of missing) console.log(line.join("\t"));
}
console.log(references.length + " references, " + missing.length + " incomplete topics, " + errors.length + " consistency errors");
if (missing.length) process.exitCode = 1;
if (errors.length) {
  for (const message of errors) console.error(message);
  process.exitCode = 1;
}
