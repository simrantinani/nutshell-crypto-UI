import { noteHref, resolveNote } from "./topicPages.js";

export const siteTitle = "Cryptography in a Nutshell";
export const siteDescription = "A reference to cryptographic primitives, protocols and implementations, with topic maps, notation, comparisons and links to standards.";

export function topicMetadata(topic) {
  const { tree, node, title, trail } = topic;
  const context = trail || "Topic map";
  const description = node.description || (node.nodes?.length
    ? title + " — " + node.nodes.map(child => child.name).join(", ") + "."
    : context + " — " + title + ".");
  return {
    path: notePath(noteHref(tree, node.id)),
    title: title + " · " + context + " · " + siteTitle,
    description: description.replace(/\s+/g, " ").trim(),
  };
}

// Storage and existing bookmarks use the original fragment identifiers.
export function notePath(hash) {
  return "/" + hash.slice(1) + "/";
}

export function routeKey({ pathname, hash }) {
  if (hash) return hash;
  if (!pathname.startsWith("/notes/")) return "";
  return "#" + pathname.slice(1).replace(/\/$/, "");
}

export function publicPath(key) {
  const topic = resolveNote(key);
  return topic ? notePath(noteHref(topic.tree, topic.node.id)) : "/" + key;
}
