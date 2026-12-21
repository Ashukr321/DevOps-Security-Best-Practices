import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { CONTENT_ROOT, getAllDocs, getCategories, getDoc } from "@/lib/content";

const DIAGRAMS = path.join(CONTENT_ROOT, "diagrams");
const SVG = path.join(DIAGRAMS, "svg");
const read = (p: string) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");

const sourceLines = (name: string) =>
  read(path.join(DIAGRAMS, `${name}.txt`))
    .split("\n")
    .slice(1)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));

describe("diagrams", () => {
  it("every diagram used in the notes has a light and a dark SVG", () => {
    const used = new Set<string>();
    for (const d of getAllDocs()) for (const m of d.body.matchAll(/diagrams\/svg\/([a-z0-9-]+)-(?:light|dark)\.svg/g)) used.add(m[1]);
    expect(used.size).toBeGreaterThan(0);
    for (const name of used) {
      for (const theme of ["light", "dark"]) expect(fs.existsSync(path.join(SVG, `${name}-${theme}.svg`)), `${name}-${theme}.svg`).toBe(true);
      expect(fs.existsSync(path.join(DIAGRAMS, `${name}.txt`)), `source for ${name}`).toBe(true);
    }
  });

  it("every section of the guide is in the mind map and links to a real page", () => {
    const lines = sourceLines("mind-map");
    const svgs = ["light", "dark"].map((t) => read(path.join(SVG, `mind-map-${t}.svg`)));
    for (const c of getCategories()) {
      const line = lines.find((l) => l.includes(`[${c.file}]`));
      expect(line, `${c.file} missing from diagrams/mind-map.txt`).toBeDefined();
      const href = /->\s*(\S+)/.exec(line!)![1];
      const doc = getDoc(href.replace(/^\/docs\//, ""));
      expect(doc?.category, `${href} should open a page of ${c.title}`).toBe(c.slug);
      for (const svg of svgs) expect(svg).toContain(`<a href="${href}" target="_top"`);
    }
  });

  it("every circle diagram closes: the last step leads back to the first", () => {
    const cycles = fs.readdirSync(DIAGRAMS).filter((f) => f.endsWith(".txt") && /^#\s*cycle:/.test(read(path.join(DIAGRAMS, f))));
    expect(cycles.length).toBeGreaterThan(0);
    for (const f of cycles) {
      const ids = sourceLines(f.replace(/\.txt$/, "")).map((l) => l.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
      expect(ids.length).toBeGreaterThanOrEqual(3);
      expect(ids.length).toBeLessThanOrEqual(8);
      for (const theme of ["light", "dark"]) {
        const svg = read(path.join(SVG, f.replace(/\.txt$/, `-${theme}.svg`)));
        ids.forEach((from, i) => {
          const to = ids[(i + 1) % ids.length];
          expect(svg, `${from} → ${to}`).toMatch(new RegExp(`class="arc"[^>]*marker-end[^>]*data-from="${from}" data-to="${to}"`));
        });
      }
    }
  });

  it("ships Archify's LICENSE and NOTICE next to the SVGs", () => {
    expect(fs.existsSync(path.join(SVG, "LICENSE"))).toBe(true);
    expect(fs.existsSync(path.join(SVG, "NOTICE"))).toBe(true);
  });
});
