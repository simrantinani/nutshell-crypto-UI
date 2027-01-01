import { overview, overviewSources } from "./overview.js";
import { standardsSections, standardsSources } from "./standards.js";
import { protocolsSections, protocolsSources } from "./protocols.js";
import { implementationSections, implementationSources } from "./implementation.js";
import { migrationSections, migrationSources } from "./migration.js";

export const sources = { ...overviewSources, ...standardsSources, ...protocolsSources, ...implementationSources, ...migrationSources };
export const sections = [overview, ...standardsSections, ...protocolsSections, ...implementationSections, ...migrationSections];
export const contents = [
  ...sections.map(({id,title}) => ({id,title})),
  {id: "audit", title: "Audit worksheet"},
  {id: "sources", title: "Source register"},
];

export const groups = [
  ["Foundations", "scope", "kem", "signatures", "pipeline"],
  ["Protocol profiles", "hybrid", "transport", "pki", "formats"],
  ["Engineering", "implementation", "examples", "verification"],
  ["Governance", "policy", "migration", "audit", "sources"],
];

export function blockId(section, block) {
  return section.id + "-" + block.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

const normalize = value => value.toLowerCase().replace(/[^a-z0-9]/g, "");
const index = sections.flatMap(section => section.blocks.map((block, i) => ({
  id: blockId(section, block), title: block.heading, section: section.title,
  body: normalize([block.heading, ...block.paragraphs, ...(block.table?.rows.flat() ?? [])].join(" ")),
  text: normalize([section.title, i === 0 ? section.intro : "", block.heading, ...block.paragraphs,
    ...(block.table?.rows.flat() ?? []), ...block.refs.map(key => sources[key].title)].join(" ")),
})));

export function findPassages(query) {
  const words = query.trim().split(/\s+/).map(normalize).filter(Boolean);
  if (!words.length) return [];
  const phrase = words.join("");
  const score = item => normalize(item.title).includes(phrase) ? 0 :
    item.body.includes(phrase) ? 1 : 2;
  return index.filter(item => words.every(term => item.text.includes(term)))
    .sort((a,b) => score(a) - score(b));
}
