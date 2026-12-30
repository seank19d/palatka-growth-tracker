import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import { spreadMarks } from "../src/components/maps/spread.ts";
import { THEME_COLORS, THEME_KEY, THEME_SCRIPT } from "../src/lib/theme.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const css = readFileSync(join(root, "src/styles.css"), "utf8");
const furniture = readFileSync(join(root, "src/editorial.css"), "utf8");

function block(selector) {
  const start = css.indexOf(`${selector} {`);
  assert.ok(start >= 0, selector);
  const body = css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
  return Object.fromEntries(
    [...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [
      m[1],
      m[2].replace(/\s+/g, " ").trim(),
    ]),
  );
}
const light = { ...block("@theme"), ...block(":root") };
const device = block(':root:not([data-theme="light"])');
const chosen = block(':root[data-theme="dark"]');

function luminance(hex) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test("the device's dark mode and a chosen dark mode are the same theme", () => {
  assert.ok(Object.keys(device).length > 20);
  assert.deepEqual(chosen, device);
  for (const name of Object.keys(device)) assert.ok(name in light, `${name} has no light value`);
});

test("text, link and stage colours meet WCAG AA on every surface in both themes", () => {
  const text = [
    "--color-fg",
    "--color-muted",
    "--color-subtle",
    "--color-primary",
    "--color-azalea",
  ];
  const stages = ["planning", "permits", "building", "selling", "built"].map(
    (s) => `--status-${s}`,
  );
  const surfaces = ["bg", "card", "secondary", "bg-sunken", "accent"].map((s) => `--color-${s}`);
  for (const [name, theme] of [
    ["light", light],
    ["dark", { ...light, ...device }],
  ]) {
    for (const ink of [...text, ...stages]) {
      for (const surface of surfaces) {
        const ratio = contrast(theme[ink], theme[surface]);
        assert.ok(ratio >= 4.5, `${name}: ${ink} on ${surface} is ${ratio.toFixed(2)}`);
      }
    }
    for (const stage of stages) {
      assert.ok(contrast(theme["--status-on"], theme[stage]) >= 4.5, `${name}: number on ${stage}`);
    }
    const button = contrast(theme["--color-primary-fg"], theme["--color-primary"]);
    assert.ok(button >= 4.5, `${name}: button text is ${button.toFixed(2)}`);
  }
});

test("the page styles only use variables that exist", () => {
  const pins = ["--x", "--y", "--compact-x", "--compact-y"];
  const known = new Set([...Object.keys(light), ...pins, "--tone", "--mark-cut"]);
  const used = new Set([...furniture.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]));
  const missing = [...used].filter((name) => !known.has(name) && !css.includes(`${name}:`));
  assert.deepEqual(missing, []);
});

test("the head script applies a saved theme and ignores anything else", () => {
  const run = (saved) => {
    const attrs = {};
    const meta = { setAttribute: (k, v) => (meta[k] = v) };
    runInNewContext(THEME_SCRIPT, {
      localStorage: { getItem: (k) => (k === THEME_KEY ? saved : null) },
      document: {
        documentElement: { setAttribute: (k, v) => (attrs[k] = v) },
        querySelectorAll: () => [meta],
      },
    });
    return [attrs["data-theme"], meta.content];
  };
  assert.deepEqual(run("dark"), ["dark", THEME_COLORS.dark]);
  assert.deepEqual(run("light"), ["light", THEME_COLORS.light]);
  assert.deepEqual(run(null), [undefined, undefined]);
  assert.deepEqual(run("<b>"), [undefined, undefined]);
  assert.equal(THEME_COLORS.light, light["--color-bg"]);
  assert.equal(THEME_COLORS.dark, device["--color-bg"]);
});

test("overlapping map pins are eased apart, and lone pins stay on their exact spot", () => {
  const at = (slug, x, y) => ({ slug, name: slug, x, y });
  const [a, b, c, lone] = spreadMarks(
    [at("a", 40, 50), at("b", 40, 50), at("c", 41, 51), at("lone", 80, 20)],
    1.5,
    8,
  );
  for (const [p, q] of [
    [a, b],
    [b, c],
    [a, c],
  ]) {
    assert.ok(Math.hypot((p.ox - q.ox) * 1.5, p.oy - q.oy) >= 7.9, `${p.slug} and ${q.slug}`);
  }
  assert.deepEqual([lone.ox, lone.oy], [80, 20]);
  assert.deepEqual([a.x, a.y], [40, 50]);
});
