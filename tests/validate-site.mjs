import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

test("no tracked .env files, archives, or node_modules", () => {
  const tracked = execFileSync("git", ["ls-files", "-z"], {
    cwd: root,
    encoding: "utf8",
  })
    .split("\0")
    .filter(Boolean);

  for (const file of tracked) {
    const base = path.basename(file);
    assert.ok(
      !file.includes("node_modules/"),
      `Tracked node_modules path found: ${file}`
    );
    assert.ok(
      !/\.(zip|tar|tar\.gz|tgz|rar|7z)$/i.test(base),
      `Tracked archive file found: ${file}`
    );
    assert.ok(
      !(base === ".env" || (base.startsWith(".env.") && base !== ".env.example")),
      `Tracked env file found: ${file}`
    );
  }
});

test("index.html includes required document and SEO metadata", () => {
  assert.match(html, /^<!DOCTYPE html>/i);
  assert.match(html, /<html[^>]+lang="en"/i);
  assert.match(html, /<meta[^>]+name="viewport"/i);
  assert.match(html, /<meta[^>]+name="description"/i);
  assert.match(html, /<title>.+<\/title>/is);
});

test("external target=_blank links include rel=noopener noreferrer", () => {
  const anchors = html.match(/<a\b[^>]*target="_blank"[^>]*>/gi) ?? [];
  assert.ok(anchors.length > 0, "Expected at least one external link");
  for (const tag of anchors) {
    const relMatch = tag.match(/rel="([^"]*)"/i);
    assert.ok(relMatch, `Missing rel attribute on: ${tag}`);
    const tokens = relMatch[1].toLowerCase().split(/\s+/);
    assert.ok(tokens.includes("noopener"), `Missing noopener on: ${tag}`);
    assert.ok(tokens.includes("noreferrer"), `Missing noreferrer on: ${tag}`);
  }
});

test("all local href/src assets referenced by index.html exist", () => {
  const attrRegex = /\b(?:href|src)="([^"]+)"/gi;
  for (const match of html.matchAll(attrRegex)) {
    const ref = match[1];
    if (
      ref.startsWith("#") ||
      ref.startsWith("http://") ||
      ref.startsWith("https://") ||
      ref.startsWith("mailto:") ||
      ref.startsWith("tel:") ||
      ref.startsWith("/")
    ) {
      continue;
    }
    const cleanRef = ref.split("?")[0].split("#")[0];
    const target = path.join(root, cleanRef);
    assert.ok(fs.existsSync(target), `Missing referenced asset: ${cleanRef}`);
  }
});

test("contact form labels are associated with matching input ids", () => {
  const formMatch = html.match(/<form[^>]*id="contactForm"[^>]*>([\s\S]*?)<\/form>/i);
  assert.ok(formMatch, "Missing #contactForm");
  const formHtml = formMatch[1];
  const labels = [...formHtml.matchAll(/<label\b[^>]*>/gi)];
  assert.ok(labels.length >= 4, "Expected at least 4 labels in contact form");
  for (const [labelTag] of labels) {
    const forMatch = labelTag.match(/for="([^"]+)"/i);
    assert.ok(forMatch, `Label missing 'for' attribute: ${labelTag}`);
    const id = forMatch[1];
    assert.match(
      formHtml,
      new RegExp(`id="${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`),
      `No form control matches label for="${id}"`
    );
  }
});

test("no placeholder href='#' links remain", () => {
  const placeholderLinks = html.match(/<a\b[^>]*href="#"[^>]*>/gi) ?? [];
  assert.deepEqual(
    placeholderLinks,
    [],
    `Found placeholder links: ${placeholderLinks.join(", ")}`
  );
});

test("client JavaScript files pass syntax validation", () => {
  const jsDir = path.join(root, "js");
  const files = fs.readdirSync(jsDir).filter((f) => f.endsWith(".js"));
  assert.ok(files.length > 0, "Expected JS files in js/");
  for (const file of files) {
    execFileSync(process.execPath, ["--check", path.join(jsDir, file)]);
  }
});
