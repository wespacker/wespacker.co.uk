// Checks the built site in _site/. Run with `npm test`, which builds first.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, globSync, readFileSync } from "node:fs";
import { join } from "node:path";

const pages = globSync("_site/**/*.html").map((file) => ({ file, html: readFileSync(file, "utf8") }));
const css = readFileSync("_site/style.css", "utf8");

test("pages obey the Content-Security-Policy", () => {
  assert.ok(pages.length >= 6);
  for (const { file, html } of pages) {
    assert.doesNotMatch(html, /<script|<style|\sstyle=|\son[a-z]+=/i, file);
    assert.doesNotMatch(html, /<(?:link|img)[^>]+(?:href|src)="(?:https?:)?\/\//i, file);
  }
  assert.doesNotMatch(css, /url\(["']?(?:https?:)?\/\//);
});

test("local links and assets exist", () => {
  const exists = (path) => {
    const target = join("_site", path.split("#")[0]);
    return existsSync(path.split("#")[0].endsWith("/") ? join(target, "index.html") : target);
  };
  for (const { file, html } of pages) {
    for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) assert.ok(exists(path), `${file}: ${path}`);
  }
  const fonts = [...css.matchAll(/url\("(\/[^"]+)"\)/g)].map((m) => m[1]);
  assert.equal(fonts.length, 3);
  for (const font of fonts) assert.ok(exists(font), font);
});

test("every page links to Mastodon, marked as Wes's own account", () => {
  for (const { file, html } of pages) assert.match(html, /<footer[\s\S]*<a href="https:\/\/toot\.wales\/@wespacker" rel="me">/, file);
});

test("drawings are hidden from screen readers", () => {
  for (const { file, html } of pages) {
    for (const [tag] of html.matchAll(/<svg[^>]*>/g)) assert.match(tag, /aria-hidden="true"/, file);
  }
});

test("every page has one h1 and the homepage has its drawings", () => {
  for (const { file, html } of pages) assert.equal(html.match(/<h1/g)?.length, 1, file);
  const home = readFileSync("_site/index.html", "utf8");
  assert.match(home, /class="stamp"[^>]*>\s*Free for charities/);
  assert.equal(home.match(/<svg/g)?.length, 13); // mug, 9 tools, 3 steps
  assert.match(home, /class="feature feature--art"[\s\S]*?Mastodon/);
});

// Colour pairs used for text: [text, background]
const pairs = [
  ["ink", "paper"], ["soft", "paper"], ["link", "paper"],
  ["hero-ink", "hero"], ["loud-ink", "loud"], ["board-ink", "board"], ["board-title", "board"],
  ["card-ink", "card"], ["char", "oat"], ["cream", "rust"], ["cream", "char"], ["rust", "card"],
  ["button-ink", "button"], ["hero", "hero-ink"],
];
const tokens = (block) => Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test("text contrast meets WCAG AA in light and dark mode", () => {
  const [light, dark] = [...css.matchAll(/:root\s*{([^}]*)}/g)].map((m) => tokens(m[1]));
  assert.ok(light && dark);
  for (const [mode, set] of [["light", light], ["dark", { ...light, ...dark }]]) {
    for (const [fg, bg] of pairs) {
      assert.ok(set[fg] && set[bg], `${mode}: missing ${fg} or ${bg}`);
      const ratio = contrast(set[fg], set[bg]);
      assert.ok(ratio >= 4.5, `${mode}: ${fg} on ${bg} is ${ratio.toFixed(2)}`);
    }
  }
});

test("movement only happens when reduced motion is not requested", () => {
  const gate = css.indexOf("@media (prefers-reduced-motion: no-preference)");
  assert.ok(gate > 0);
  assert.doesNotMatch(css.slice(0, gate), /animation:|transition:|:hover[^{]*{[^}]*(?:rotate|transform)/);
});
