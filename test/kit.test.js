import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const KIT = join(ROOT, "kit");

const htmlFiles = [
  "index.html",
  "room-by-room-checklist.html",
  "box-label-system.html",
  "address-change-list.html",
  "utility-transfer-tracker.html",
  "essentials-box-list.html",
];

const mdFiles = [
  "room-by-room-checklist.md",
  "box-label-system.md",
  "address-change-list.md",
  "utility-transfer-tracker.md",
  "essentials-box-list.md",
];

describe("free moving kit", () => {
  it("every HTML file exists", () => {
    for (const f of htmlFiles) {
      assert.ok(existsSync(join(KIT, f)), `missing ${f}`);
    }
  });

  it("every Markdown file exists", () => {
    for (const f of mdFiles) {
      assert.ok(existsSync(join(KIT, f)), `missing ${f}`);
    }
  });

  it("shared print stylesheet exists", () => {
    assert.ok(existsSync(join(KIT, "kit-styles.css")), "missing kit-styles.css");
  });

  it("README has a Usage section with copy-paste commands", () => {
    const readme = readFileSync(join(ROOT, "README.md"), "utf8");
    assert.ok(/^#{1,6}\s*Usage\s*$/m.test(readme), "README missing Usage section");
    assert.ok(readme.includes("```"), "README missing code blocks");
    assert.ok(
      /open\s+kit\//.test(readme),
      "README missing copy-paste kit commands",
    );
  });

  it("README credits Asdale Dynamics, LLC", () => {
    const readme = readFileSync(join(ROOT, "README.md"), "utf8");
    assert.ok(readme.includes("Asdale Dynamics, LLC"), "README missing credit");
  });

  it("README has a who-this-is-for section", () => {
    const readme = readFileSync(join(ROOT, "README.md"), "utf8");
    assert.ok(
      /who this is for/i.test(readme),
      "README missing who-this-is-for section",
    );
  });

  it("LICENSE has exact copyright line", () => {
    const license = readFileSync(join(ROOT, "LICENSE"), "utf8");
    assert.ok(
      license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
      "LICENSE missing exact copyright line",
    );
  });

  it("every HTML file credits Asdale Dynamics, LLC", () => {
    for (const f of htmlFiles) {
      const html = readFileSync(join(KIT, f), "utf8");
      assert.ok(html.includes("Asdale Dynamics, LLC"), `${f} missing credit`);
    }
  });

  it("every HTML file is printable (inline or via kit-styles.css)", () => {
    const css = readFileSync(join(KIT, "kit-styles.css"), "utf8");
    assert.ok(/@media\s*print/.test(css), "kit-styles.css missing @media print");
    for (const f of htmlFiles) {
      const html = readFileSync(join(KIT, f), "utf8");
      assert.ok(
        /@media\s*print/.test(html) || /kit-styles\.css/.test(html),
        `${f} has no print styles`,
      );
    }
  });

  it("every content HTML file is fillable (form inputs or checkboxes)", () => {
    for (const f of htmlFiles) {
      if (f === "index.html") continue;
      const html = readFileSync(join(KIT, f), "utf8");
      assert.ok(
        /<input\s|<textarea|<select/.test(html),
        `${f} has no fillable form fields`,
      );
    }
  });

  it("all local links between HTML files resolve", () => {
    const allHtml = new Set(htmlFiles);
    for (const f of htmlFiles) {
      const html = readFileSync(join(KIT, f), "utf8");
      const links = [...html.matchAll(/href="([^"]+\.html)"/g)].map((m) => m[1]);
      for (const link of links) {
        const target = link.replace(/^.\//, "");
        assert.ok(
          allHtml.has(target) || existsSync(join(KIT, target)),
          `${f} links to missing ${target}`,
        );
      }
    }
  });

  it("no stub, TODO, or placeholder content", () => {
    const files = [
      join(ROOT, "README.md"),
      join(ROOT, "LICENSE"),
      join(ROOT, "idea.md"),
      ...htmlFiles.map((f) => join(KIT, f)),
      ...mdFiles.map((f) => join(KIT, f)),
      join(KIT, "kit-styles.css"),
    ];
    const bad = /TODO|FIXME|STUB|placeholder|lorem ipsum|XXX|TBD/i;
    for (const file of files) {
      const content = readFileSync(file, "utf8");
      assert.ok(!bad.test(content), `${file} contains placeholder content`);
    }
  });
});
