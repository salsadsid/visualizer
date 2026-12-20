import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Chart series colours are too low-contrast to use as text (yellow 1.96:1, magenta 2.44:1,
// aqua 2.56:1 on the card surface). The mood line must use the normal text colour and carry
// the series colour in a dot instead.
const SRC = readFileSync(new URL("../src/components/algorithms/ComplexityLearn.jsx", import.meta.url), "utf8");

test("mood line does not use the series colour as its text colour", () => {
    assert.doesNotMatch(SRC, /style=\{\{\s*color:\s*c\.color\s*\}\}\s*>\s*\{c\.mood\}/);
});

test("no series colour is used as a text colour on the complexity pages", () => {
    const PLAYGROUND = readFileSync(new URL("../src/components/algorithms/ComplexityPlayground.jsx", import.meta.url), "utf8");
    for (const source of [SRC, PLAYGROUND]) {
        assert.doesNotMatch(source, /\bcolor:\s*[\w.]+\.color\b/);
    }
});

test("series colour is still shown on each card as a dot beside the mood line", () => {
    assert.match(SRC, /className="h-2 w-2 rounded-full shrink-0"\s*style=\{\{\s*background:\s*c\.color\s*\}\}/);
});
