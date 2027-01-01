import test from "node:test";
import assert from "node:assert/strict";
import { contents, groups, sections, blockId, findPassages, sources } from "../src/pqc/content.js";
import { controls, worksheetCsv } from "../src/pqc/audit.js";

test("each reference passage has a distinct link and resolves to published sources", () => {
  assert.deepEqual(groups.flatMap(group => group.slice(1)), contents.map(item => item.id));
  const ids = new Set(contents.map(item => item.id));
  assert.equal(ids.size, contents.length);
  const cited = new Set();
  for (const section of sections) {
    for (const block of section.blocks) {
      const id = blockId(section, block);
      assert.ok(!ids.has(id), id);
      ids.add(id);
      assert.ok(block.paragraphs.length && block.refs.length);
      for (const ref of block.refs) {
        const source = sources[ref];
        assert.ok(source?.stage && source.title && new URL(source.url).protocol === "https:", ref);
        cited.add(ref);
      }
      if (block.table) {
        const { headers, rows } = block.table;
        assert.ok(rows.length && rows.every(row => row.length === headers.length), id);
      }
    }
  }
  assert.deepEqual(cited, new Set(Object.keys(sources)));
});

test("transport and serialization lengths agree with raw parameter tables", () => {
  const rows = heading => sections.flatMap(s => s.blocks).find(b => b.heading === heading).table.rows;
  const bytes = text => Number(text.replaceAll(",", ""));
  const [, , pk, , ct] = rows("ML-KEM parameter sets")[1];
  const group = rows("TLS 1.3 named groups")[0];
  assert.equal(bytes(group[3]), bytes(pk) + 32);
  assert.equal(bytes(group[4]), bytes(ct) + 32);
  for (const [name,,size,chars] of rows("JOSE and COSE signatures")) {
    assert.equal(size, rows("ML-DSA").find(row => row[0] === name).at(-1));
    assert.equal(bytes(chars), Math.ceil(bytes(size) * 4 / 3));
  }
});

test("lookup supports technical identifiers, table cells and compact RFC queries", () => {
  assert.equal(findPassages("RFC10024")[0].title, "TLS 1.3 named groups");
  assert.ok(findPassages("MLKEM768").some(item => item.id.startsWith("kem-")));
  assert.ok(findPassages("0x11ec").some(item => item.id.startsWith("transport-")));
  assert.deepEqual(findPassages("..."), []);
});

test("worksheet has one row per control and quotes user-entered references safely", () => {
  const ids = new Set(controls.map(([id]) => id));
  assert.equal(ids.size, controls.length);
  for (const [,section] of controls) assert.ok(sections.some(s => s.id === section));
  const csv = worksheetCsv("=1+1", { A01: { status: "Gap", evidence: 'report "7", ID' } }, "edition", "url");
  assert.equal(csv.trim().split("\r\n").length, controls.length + 1);
  assert.ok(csv.includes("'=1+1") && csv.includes('"Gap","report ""7"", ID"'));
  assert.ok(csv.includes('"Unreviewed"'));
});

import { referenceLinks } from "../src/pqc/metadata.js";
import * as maps from "../src/mindMaps.js";

test("map links lead to existing reference sections", () => {
  const ids = new Set();
  function visit(node) {
    ids.add(node.id);
    node.nodes?.forEach(visit);
  }
  Object.values(maps).forEach(visit);
  for (const [id, href] of referenceLinks) {
    assert.ok(ids.has(id), id);
    assert.ok(sections.some(s => href.endsWith("#" + s.id)), href);
  }
});
