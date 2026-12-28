import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { parse } from "parse5";
import { createCatalog, pages } from "../scripts/content-catalog.mjs";
const catalog = createCatalog();
test("built pages bind every editable field and all local images exist", () => {
  const seen = new Set();
  const fields = new Map(catalog.fields.map((f) => [f.id, f]));
  for (const page of pages) {
    const html = readFileSync("dist/" + page.file, "utf8");
    const tree = parse(html);
    function walk(node) {
      for (const attr of node.attrs || []) {
        if (!attr.name.startsWith("data-cms-")) continue;
        assert.ok(
          fields.has(attr.value),
          "Unknown field on " + page.id + ": " + attr.value,
        );
        seen.add(attr.value);
        if (attr.name.startsWith("data-cms-text-")) {
          const index = Number(attr.name.slice("data-cms-text-".length));
          const texts = node.childNodes.filter(
            (n) => n.nodeName === "#text" && n.value.trim(),
          );
          assert.equal(
            texts[index].value.replace(/\s+/g, " ").trim(),
            fields.get(attr.value).default,
          );
        }
      }
      for (const child of node.childNodes || []) walk(child);
    }
    walk(tree);
  }
  assert.equal(seen.size, catalog.fields.length);
  for (const field of catalog.fields.filter(
    (f) => f.type === "image" && f.default.startsWith("/"),
  ))
    assert.ok(existsSync("dist" + field.default), field.default);
});
test("website and dashboard use the same content contract", () => {
  assert.deepEqual(
    JSON.parse(
      readFileSync("../biome-dashboard/lib/website-catalog.json", "utf8"),
    ),
    catalog,
  );
});
