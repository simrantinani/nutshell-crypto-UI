import * as maps from "./mindMaps.js";

// Node IDs are unique within each map. Scope links to that map so a topic
// keeps its URL when it moves between branches in the same tree.
function normalize(text) {
  return text.toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

const topics = [];
function visit(tree, node, parents) {
  const title = node.name.trim();
  const trail = parents.map(parent => parent.name.trim()).join(" › ");
  topics.push({
    tree, node, title, trail,
    ancestors: parents.map(parent => parent.id),
    href: "#topic/" + encodeURIComponent(tree) + "/" + encodeURIComponent(node.id),
    label: normalize(title),
    words: normalize([node.id, node.reference, node.spec, node.description].join(" ")),
    branch: normalize(trail),
  });
  node.nodes?.forEach(child => visit(tree, child, [...parents, node]));
}
for (const [tree, root] of Object.entries(maps)) visit(tree, root, []);

const links = new Map(topics.map(topic => [topic.href, topic]));
export function resolveTopic(hash) {
  return links.get(hash);
}

export function searchTopics(input) {
  const query = normalize(input);
  if (!query) return [];
  const terms = query.split(" ");
  const matches = [];
  for (const topic of topics) {
    const { label, words, branch } = topic;
    const local = label + " " + words;
    if (!terms.some(term => local.includes(term))) continue;
    if (!terms.every(term => local.includes(term) || branch.includes(term))) continue;
    const score = label === query ? 0 : label.startsWith(query) ? 1 :
      label.includes(query) ? 2 : terms.every(term => label.includes(term)) ? 3 : 4;
    matches.push({ topic, score });
  }
  return matches.sort((a, b) => a.score - b.score || a.topic.title.localeCompare(b.topic.title))
    .map(match => match.topic);
}
