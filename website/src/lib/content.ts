import fs from "node:fs";
import path from "node:path";

/**
 * Notes live outside website/ (repo root). This repo keeps them as numbered
 * files in docs/: each file is a category and each `## ` section is a page.
 * Everything is read at build time; pages are prerendered.
 */
export const CONTENT_ROOT = process.env.CONTENT_DIR
  ? path.resolve(/*turbopackIgnore: true*/ process.env.CONTENT_DIR)
  : path.join(/*turbopackIgnore: true*/ process.cwd(), "..");

const NOTES_DIR = "docs";
const SKIP_DIRS = new Set(["website", "node_modules", ".git", ".claude"]);
export const ASSET_EXT = /\.(svg|png|jpe?g|webp|gif|html)$/i;
export const IMAGE_EXT = /\.(svg|png|jpe?g|webp|gif)$/i;
/** Repo images that belong to no page. Ask before adding to this list. */
export const IGNORED_IMAGES: string[] = [];
const SKIP_SECTIONS = new Set(["table of contents", "contents"]);
const ACRONYMS = ["XSS", "CSRF", "API", "CI", "CD", "IAM", "IaC", "SAST", "DAST", "SCA", "SBOM", "OWASP", "AWS", "K8S"];
export const EMPTY_BODY = "_This topic is still being written._";

export type Doc = {
  slug: string; // e.g. "security-best-practices/secrets-management"
  title: string;
  description: string;
  body: string;
  category: string; // category slug
  categoryTitle: string;
  group?: string;
  file: string; // repo-relative source file, posix
  anchor?: string; // GitHub heading id in the source file
};

export type Category = { slug: string; title: string; file: string; docs: Doc[] };

const stripNumber = (s: string) => s.replace(/^\d+[\s._-]*/, "");

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s/g, "-");

function titleFromName(name: string) {
  const words = stripNumber(name.replace(/\.md$/i, "")).split(/[-_\s]+/);
  return words
    .map((w) => ACRONYMS.find((a) => a.toLowerCase() === w.toLowerCase()) ?? w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function plain(md: string) {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const clip = (t: string) => (t.length > 160 ? t.slice(0, 157).trimEnd() + "…" : t);

/** First real paragraph (or list item); a section that is only a table uses its first row. */
function describe(body: string) {
  let inFence = false;
  let tableRow = "";
  let afterSeparator = false;
  for (const raw of body.split("\n")) {
    if (raw.startsWith("```")) inFence = !inFence;
    const line = raw.trim();
    if (line.startsWith("|")) {
      if (/^\|[\s:|-]+\|$/.test(line)) afterSeparator = true;
      else if (afterSeparator && !tableRow) tableRow = plain(line.split("|").filter((c) => c.trim()).join(" — "));
      continue;
    }
    if (inFence || !line || /^(#|```|---|<)/.test(line)) continue;
    const text = plain(line.replace(/^(>\s*|[-*+]\s+(\[[ xX]\]\s+)?|\d+\.\s+)/, ""));
    if (/[a-z]{3}/i.test(text)) return clip(text);
  }
  return clip(tableRow);
}

/** Split markdown on `## ` headings outside code fences. */
function splitSections(md: string) {
  const intro: string[] = [];
  const sections: { heading: string; lines: string[] }[] = [];
  let inFence = false;
  for (const line of md.split("\n")) {
    if (line.startsWith("```")) inFence = !inFence;
    const h2 = !inFence && /^## (.+)/.exec(line);
    if (h2) sections.push({ heading: h2[1].trim(), lines: [] });
    else (sections.at(-1)?.lines ?? intro).push(line);
  }
  return { intro: intro.join("\n"), sections };
}

/** Section bodies start one level deeper than the page H1, so lift ### → ##. */
function promoteHeadings(md: string) {
  let inFence = false;
  return md
    .split("\n")
    .map((l) => {
      if (l.startsWith("```")) inFence = !inFence;
      return !inFence && /^#{3,6} /.test(l) ? l.slice(1) : l;
    })
    .join("\n");
}

const tidy = (md: string) => md.replace(/^\s*(---\s*)+/, "").replace(/(\s*---)+\s*$/, "").trim();

function takeH1(md: string) {
  const m = /^\s*# (.+)\n?/.exec(md);
  return m ? { h1: m[1].trim(), rest: md.slice(m[0].length) } : { h1: undefined, rest: md };
}

const read = (rel: string) => fs.readFileSync(path.join(/*turbopackIgnore: true*/ CONTENT_ROOT, rel), "utf8").replace(/\r\n/g, "\n");

function makeDoc(d: Omit<Doc, "description" | "body"> & { body: string }): Doc {
  const body = tidy(d.body);
  return { ...d, body: body || EMPTY_BODY, description: describe(body) };
}

let cache: Category[] | undefined;

export function getCategories(): Category[] {
  if (cache) return cache;
  const dir = path.join(/*turbopackIgnore: true*/ CONTENT_ROOT, NOTES_DIR);
  const files = fs
    .readdirSync(/*turbopackIgnore: true*/ dir)
    .filter((f) => /^\d+.*\.md$/i.test(f))
    .sort();

  const categories = files.map((name): Category => {
    const file = `${NOTES_DIR}/${name}`;
    const { h1, rest } = takeH1(read(file));
    const slug = slugify(stripNumber(name.replace(/\.md$/i, "")));
    const title = h1 && h1.length <= 60 ? h1 : titleFromName(name);
    const { intro, sections } = splitSections(rest);
    const base = { category: slug, categoryTitle: title, file };
    const docs: Doc[] = [];
    if (tidy(intro)) docs.push(makeDoc({ ...base, slug, title, body: intro }));
    const used = new Set(docs.map((d) => d.slug));
    for (const s of sections) {
      const heading = stripNumber(s.heading);
      if (SKIP_SECTIONS.has(heading.toLowerCase())) continue;
      let docSlug = `${slug}/${slugify(heading) || "section"}`;
      while (used.has(docSlug)) docSlug += "-2";
      used.add(docSlug);
      docs.push(
        makeDoc({ ...base, slug: docSlug, title: heading, anchor: slugify(s.heading), body: promoteHeadings(s.lines.join("\n")) }),
      );
    }
    return { slug, title, file, docs };
  });

  // Root README becomes the "Overview" page of the first category.
  if (categories[0] && fs.existsSync(path.join(/*turbopackIgnore: true*/ CONTENT_ROOT, "README.md"))) {
    const first = categories[0];
    const { rest } = takeH1(read("README.md"));
    first.docs.unshift(
      makeDoc({ slug: `${first.slug}/overview`, title: "Overview", body: rest, category: first.slug, categoryTitle: first.title, file: "README.md" }),
    );
  }
  cache = categories;
  return categories;
}

export const getAllDocs = () => getCategories().flatMap((c) => c.docs);

export const getDoc = (slug: string) => getAllDocs().find((d) => d.slug === slug);

export function getAdjacent(slug: string) {
  const docs = getAllDocs();
  const i = docs.findIndex((d) => d.slug === slug);
  return { prev: i > 0 ? docs[i - 1] : undefined, next: i >= 0 ? docs[i + 1] : undefined };
}

export const docHref = (d: Pick<Doc, "slug">) => `/docs/${d.slug}`;

/** The doc a source file (+ optional heading anchor) maps to. */
function docForFile(file: string, anchor?: string) {
  const docs = getAllDocs().filter((d) => d.file === file);
  return (anchor && docs.find((d) => d.anchor === anchor)) || docs[0];
}

const isExternal = (href: string) => /^([a-z][a-z0-9+.-]*:|\/\/)/i.test(href);

/**
 * Rewrite a link found in `fromFile`. Returns undefined for a relative link
 * that points at no note or asset, so it can render as plain text.
 */
export function resolveLink(fromFile: string, href: string): string | undefined {
  if (!href || isExternal(href)) return href;
  const [p, hash] = href.split("#");
  if (!p) {
    const d = docForFile(fromFile, hash);
    return d ? docHref(d) + (d.anchor === hash ? "" : `#${hash}`) : `#${hash}`;
  }
  const target = path.posix.normalize(path.posix.join(path.posix.dirname(fromFile), decodeURI(p)));
  if (target.startsWith("..")) return undefined;
  if (/\.md$/i.test(target)) {
    const d = docForFile(target, hash);
    return d ? docHref(d) : undefined;
  }
  return getAssetPaths().includes(target) ? assetHref(target) : undefined;
}

export const assetHref = (rel: string) => "/content/" + rel.split("/").map(encodeURIComponent).join("/");

/** Image src in a note → served URL (relative paths resolved from the note's folder). */
export function resolveImage(fromFile: string, src: string) {
  if (!src || isExternal(src) || src.startsWith("/")) return src;
  const target = path.posix.normalize(path.posix.join(path.posix.dirname(fromFile), decodeURI(src)));
  return getAssetPaths().includes(target) ? assetHref(target) : undefined;
}

let assets: string[] | undefined;

/** Repo-relative paths of every servable asset (images + html), website/ etc. excluded. */
export function getAssetPaths(): string[] {
  if (assets) return assets;
  const out: string[] = [];
  const walk = (rel: string) => {
    for (const e of fs.readdirSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ CONTENT_ROOT, rel), { withFileTypes: true })) {
      if (e.name.startsWith(".") && e.isDirectory()) continue;
      const child = rel ? `${rel}/${e.name}` : e.name;
      if (e.isDirectory()) {
        if (!SKIP_DIRS.has(e.name)) walk(child);
      } else if (ASSET_EXT.test(e.name)) out.push(child);
    }
  };
  walk("");
  assets = out.sort();
  return assets;
}

export const readAsset = (rel: string) => fs.readFileSync(path.join(/*turbopackIgnore: true*/ CONTENT_ROOT, rel));

/** Natural size of a served SVG asset, from its width/height or viewBox. */
export function svgSize(rel: string) {
  const head = readAsset(rel).subarray(0, 4096).toString("utf8");
  const tag = /<svg\b[^>]*>/.exec(head)?.[0] ?? "";
  const num = (a: string) => Number(new RegExp(`\\s${a}="([\\d.]+)`).exec(tag)?.[1]);
  const vb = /viewBox="[\d.\s-]*?([\d.]+)\s+([\d.]+)"/.exec(tag);
  const width = num("width") || Number(vb?.[1]) || 800;
  const height = num("height") || Number(vb?.[2]) || 400;
  return { width, height };
}

/** Diagrams stay readable down to this share of their natural width; narrower screens scroll. */
export const DIAGRAM_MIN_SCALE = 0.72;
