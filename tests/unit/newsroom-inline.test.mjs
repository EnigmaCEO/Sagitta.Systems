// Inline links and numbered lists in newsroom body text.
//
// Run: npm run test

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadTsModules } from "../../scripts/lib/load-ts.mjs";

const content = loadTsModules(["src/content/index.ts"], "inline-tests")["src/content/index.ts"];
const { inlineProblems, isInlineHref, newsroomBodyText, parseInline, videosForSystem } = content;

describe("newsroom inline text", () => {
  it("reads bold and links in order", () => {
    assert.deepEqual(parseInline("A **bold** [label](https://example.com/a) end"), [
      { kind: "text", text: "A " },
      { kind: "strong", text: "bold" },
      { kind: "text", text: " " },
      { kind: "link", text: "label", href: "https://example.com/a" },
      { kind: "text", text: " end" },
    ]);
  });

  it("links only to HTTPS and this site's own routes", () => {
    for (const ok of ["https://example.com", "/newsroom"]) assert.equal(isInlineHref(ok), true, ok);
    for (const bad of ["javascript:alert(1)", "http://example.com", "//example.com", "/\\example.com", "x"])
      assert.equal(isInlineHref(bad), false, bad);
  });

  it("reports links that would not render", () => {
    assert.deepEqual(inlineProblems("Fine [a](/newsroom)."), []);
    assert.equal(inlineProblems("[a](http://example.com)").length, 1);
    assert.equal(inlineProblems("[a](https://example.com/a b)").length, 1);
  });

  it("carries links and list numbers into the feed text", () => {
    const text = newsroomBodyText([
      "See [the alert](https://example.com/1) and [our page](/newsroom).",
      { kind: "numbered-list", items: ["**First**", "Second"] },
      { kind: "table", caption: "C", columns: ["Feed"], rows: [["[Base](https://example.com/b)"]] },
    ]);
    assert.ok(text.includes("See the alert (https://example.com/1) and our page."));
    assert.ok(text.includes("1. First\n2. Second"));
    assert.ok(text.includes("Base (https://example.com/b)"));
    assert.ok(!text.includes("]("));
  });

  it("keeps the product overview on the Radar page", () => {
    assert.equal(videosForSystem("sagitta-radar")[0].id, "radar-overview-2026");
  });
});
