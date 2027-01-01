// Render the same React article used by the reader. Only the controls that
// need browser storage or the clipboard are omitted in the static version.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import process from "node:process";
import { createElement as h } from "react";
import { renderToStaticMarkup as render, renderToString } from "react-dom/server";
import { createServer } from "vite";
import { metadata as pqc } from "../src/pqc/metadata.js";
import * as maps from "../src/mindMaps.js";
import { noteHref, resolveNote } from "../src/topicPages.js";
import { siteTitle, siteDescription, topicMetadata, notePath } from "../src/sitePages.js";

const origin = new URL(process.env.SITE_URL || "https://nutshellcryptography.pages.dev").origin;
const shell = await readFile("dist/index.html", "utf8");
const pages = new Set();
const entries = Object.entries(maps);

function documentHtml({ title, description, path }, body) {
  const url = origin + path;
  const metadata = render([
    h("title", { key: "title" }, title),
    h("link", { key: "canonical", rel: "canonical", href: url }),
    h("meta", { key: "description", name: "description", content: description }),
    h("meta", { key: "og:title", property: "og:title", content: title }),
    h("meta", { key: "og:url", property: "og:url", content: url }),
    h("meta", { key: "og:description", property: "og:description", content: description }),
  ]);
  if (pages.has(url)) throw new Error("Duplicate page " + url);
  pages.add(url);
  return shell.replace(/<title>.*?<\/title>/, () => metadata)
    .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>');
}

const directory = h("main", { className: "page-inner topic-page" },
  h("h1", null, siteTitle), h("p", null, siteDescription), h("a", {href: pqc.path}, "Post-quantum cryptography"),
  h("section", { className: "page-links" }, h("h2", null, "Topic maps"),
    h("ul", null, entries.map(([tree, root]) =>
      h("li", { key: tree }, h("a", { href: notePath(noteHref(tree, root.id)) }, root.name))))));

const vite = await createServer({
  configFile: false, appType: "custom", esbuild: { jsx: "automatic" },
  server: { middlewareMode: true, hmr: false, watch: null },
});
try {
  const { default: Reference } = await vite.ssrLoadModule("/src/pqc/Reference.jsx");
  const reference = documentHtml(pqc, renderToString(h(Reference))).replace("</head>",
    "<noscript><style>.pq-js{display:none!important}#pq-nav{display:block;position:static;max-height:none}</style></noscript></head>");
  await mkdir(join("dist", pqc.path), { recursive: true });
  await writeFile(join("dist", pqc.path, "index.html"), reference);
  const { default: TopicPage } = await vite.ssrLoadModule("/src/components/TopicPage.jsx");
  async function writeTopic(tree, node) {
    if (!/^[A-Za-z0-9_-]+$/.test(node.id)) throw new Error("Invalid output segment " + node.id);
    const topic = resolveNote(noteHref(tree, node.id));
    const metadata = topicMetadata(topic);
    const body = render(h("div", { className: "topic-page" },
      h("header", null, h("div", { className: "page-inner" }, h("a", { href: "/", className: "brand" }, "Nutshell"))),
      h(TopicPage, { topic })));
    const folder = join("dist", metadata.path);
    await mkdir(folder, { recursive: true });
    await writeFile(join(folder, "index.html"), documentHtml(metadata, body));
    for (const child of node.nodes ?? []) await writeTopic(tree, child);
  }
  for (const [tree, root] of entries) await writeTopic(tree, root);
} finally {
  await vite.close();
}

await writeFile("dist/index.html", documentHtml({
  title: siteTitle, description: siteDescription, path: "/",
}, "<noscript>" + render(directory) + "</noscript>"));
await writeFile("dist/sitemap.xml", [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...Array.from(pages, url => '  <url><loc>' + url + '</loc></url>'),
  '</urlset>', '',
].join("\n"));
await writeFile("dist/robots.txt", "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n");
console.log("Generated", pages.size - 2, "topic pages, the PQC reference and a sitemap.");
