import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  CONTENT_ROOT,
  IGNORED_IMAGES,
  IMAGE_EXT,
  assetHref,
  getAllDocs,
  getAssetPaths,
  getCategories,
  getDoc,
  resolveLink,
} from "@/lib/content";

const docs = getAllDocs();

describe("content loader (real notes)", () => {
  it("finds categories and docs", () => {
    expect(getCategories().length).toBeGreaterThan(0);
    expect(docs.length).toBeGreaterThan(getCategories().length);
  });

  it("has unique, URL-safe slugs and a title for every doc", () => {
    const slugs = docs.map((d) => d.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const d of docs) {
      expect(d.slug).toMatch(/^[a-z0-9-]+(\/[a-z0-9-]+)*$/);
      expect(d.title.trim()).not.toBe("");
      expect(d.title).not.toBe("Concept");
    }
  });

  it("maps a category file to its first page and a missing note to undefined", () => {
    const cat = getCategories()[1];
    expect(resolveLink("README.md", cat.file)).toBe(`/docs/${cat.docs[0].slug}`);
    expect(getDoc("does/not-exist")).toBeUndefined();
    expect(resolveLink("README.md", "docs/missing.md")).toBeUndefined();
    expect(resolveLink("README.md", "LICENSE")).toBeUndefined();
  });

  it("rewrites heading anchors to the section page", () => {
    const d = docs.find((x) => x.anchor)!;
    expect(resolveLink(d.file, `#${d.anchor}`)).toBe(`/docs/${d.slug}`);
    expect(resolveLink("README.md", `${d.file}#${d.anchor}`)).toBe(`/docs/${d.slug}`);
  });

  it("skips Table of Contents sections and strips number prefixes", () => {
    expect(docs.some((d) => /table of contents/i.test(d.title))).toBe(false);
    expect(docs.some((d) => /^\d/.test(d.title))).toBe(false);
  });

  it("puts every repo image on at least one page", () => {
    const images = getAssetPaths().filter((p) => IMAGE_EXT.test(p) && !IGNORED_IMAGES.includes(p));
    for (const img of images) {
      const name = img.split("/").pop()!;
      const shown = docs.some((d) => d.body.includes(name) || d.body.includes(encodeURI(name)));
      expect(shown, `${img} is not on any page (${assetHref(img)})`).toBe(true);
    }
  });

  it("never serves files from website/, .git or .claude", () => {
    expect(fs.existsSync(path.join(CONTENT_ROOT, "website"))).toBe(true);
    expect(getAssetPaths().some((p) => /^(website|\.git|\.claude|node_modules)\//.test(p))).toBe(false);
  });
});
