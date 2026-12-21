#!/usr/bin/env node
// Builds diagrams/svg/<name>-light.svg and -dark.svg from the *.txt sources here.
//
//   ARCHIFY_DIR=<clone>/archify ARCHIFY_CHROME=<chrome.exe> node diagrams/build.mjs
//
// ARCHIFY_DIR is the archify/ folder of a local clone of https://github.com/tt-a1i/archify
// (with `npm install` run in it). Archify is never installed into this repo.
//
// Source format (one file per diagram):
//   # <type>: <title>          type = lifecycle | architecture | cycle
//   # any other comment line
//   Label: sublabel -> /site/url [source note]   (sublabel, url and note are optional)
//
// lifecycle and architecture go through `archify export-svg`. Archify has no circular
// layout, so `cycle` diagrams are drawn here with Archify's palette and font.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, "svg");
const THEMES = ["light", "dark"];

export function parseSource(text) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const head = /^#\s*(lifecycle|architecture|cycle)\s*:\s*(.+)$/.exec(lines[0] ?? "");
  if (!head) throw new Error(`first line must be "# <type>: <title>", got: ${lines[0]}`);
  const items = lines
    .slice(1)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"))
    .map((l) => {
      const m = /^([^:\->[]+?)\s*(?::\s*([^>[]*?))?\s*(?:->\s*(\S+))?\s*(?:\[(.+)\])?$/.exec(l);
      if (!m) throw new Error(`cannot parse line: ${l}`);
      return { label: m[1].trim(), sublabel: m[2]?.trim() || undefined, href: m[3], note: m[4] };
    });
  return { type: head[1], title: head[2].trim(), items };
}

const idOf = (label) => label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function toIR({ type, title, items }, name) {
  const meta = { title, output: `${name}.html`, feedback_links: false };
  if (type === "lifecycle") {
    const ids = items.map((i) => idOf(i.label));
    return {
      schema_version: 3,
      diagram_type: "lifecycle",
      meta,
      mainPath: ids,
      states: items.map((it, i) => ({
        id: ids[i],
        type: i === 0 ? "start" : i === items.length - 1 ? "success" : "active",
        label: it.label,
        ...(it.sublabel && { sublabel: it.sublabel }),
        step: String(i + 1).padStart(2, "0"),
      })),
      transitions: ids.slice(1).map((to, i) => ({ id: `${ids[i]}-${to}`, from: ids[i], to })),
    };
  }
  // architecture: a mind map, centre node with the sections around it
  const W = 210, H = 64;
  const centre = { x: 330, y: 200, w: 240 };
  // clockwise from the top-left, so the sections read in guide order
  const spots = [[40, 40], [650, 40], [650, 360], [345, 400], [40, 360], [345, 0]];
  if (items.length > spots.length) throw new Error(`mind map supports up to ${spots.length} sections`);
  return {
    schema_version: 1,
    diagram_type: "architecture",
    meta,
    components: [
      { id: "root", type: "security", label: title, sublabel: "DevSecOps guide", pos: [centre.x, centre.y], size: [centre.w, H] },
      ...items.map((it, i) => ({
        id: idOf(it.label),
        type: "backend",
        label: it.label,
        ...(it.sublabel && { sublabel: it.sublabel }),
        pos: spots[i],
        size: [W, H],
      })),
    ],
    connections: items.map((it) => ({ id: `root-${idOf(it.label)}`, from: "root", to: idOf(it.label) })),
  };
}

// ---------- SVG clean-up: drop unused CSS rules and font subsets ----------

function splitTop(css) {
  const blocks = [];
  let depth = 0, start = 0, preludeEnd = -1;
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (c === "/" && css[i + 1] === "*") { i = css.indexOf("*/", i + 2) + 1; if (depth === 0) start = i + 1; continue; }
    if (c === "{") { if (depth === 0) preludeEnd = i; depth++; }
    else if (c === "}") {
      depth--;
      if (depth === 0) { blocks.push({ prelude: css.slice(start, preludeEnd).trim(), body: css.slice(preludeEnd + 1, i) }); start = i + 1; }
    } else if (c === ";" && depth === 0) {
      const stmt = css.slice(start, i + 1).trim();
      if (stmt) blocks.push({ prelude: stmt, body: null });
      start = i + 1;
    }
  }
  return blocks;
}

function splitSelectors(prelude) {
  const out = []; let depth = 0, cur = "";
  for (const ch of prelude) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) { out.push(cur); cur = ""; } else cur += ch;
  }
  return [...out, cur].map((s) => s.trim()).filter(Boolean);
}

function selectorCanMatch(sel, doc) {
  const s = sel.replace(/:(not|where|is|has)\((?:[^()]|\([^()]*\))*\)/g, "").replace(/::?[a-z-]+(\([^)]*\))?/g, "");
  for (const m of s.matchAll(/\.([A-Za-z0-9_-]+)/g)) if (!doc.classes.has(m[1])) return false;
  for (const m of s.matchAll(/#([A-Za-z][A-Za-z0-9_-]*)/g)) if (!doc.ids.has(m[1])) return false;
  for (const m of s.matchAll(/\[([a-z-]+)(?:([~|^$*]?=)["']?([^"'\]]*)["']?)?\]/g)) {
    const [, attr, op, val] = m;
    if (!doc.attrs.has(attr)) return false;
    if (op === "=" && !doc.markup.includes(`${attr}="${val}"`)) return false;
  }
  return true;
}

function pruneCss(css, doc) {
  const out = [];
  for (const b of splitTop(css)) {
    if (b.body === null) { out.push(b.prelude); continue; }
    if (b.prelude.startsWith("@font-face")) {
      // keep only the Latin subset of the fonts the diagram uses (labels are ASCII)
      const family = /font-family:\s*['"]?([^'";]+)/.exec(b.body)?.[1];
      const latin = !/unicode-range/.test(b.body) || /U\+0000-00FF/i.test(b.body);
      if (family && doc.families.has(family) && latin) out.push(`${b.prelude}{${b.body}}`);
      continue;
    }
    if (b.prelude.startsWith("@keyframes")) {
      const name = b.prelude.split(/\s+/)[1];
      if (new RegExp(`animation[^;]*\\b${name}\\b`).test(css)) out.push(`${b.prelude}{${b.body}}`);
      continue;
    }
    if (/^@(media|supports|container|layer)/.test(b.prelude)) {
      const inner = pruneCss(b.body, doc);
      if (inner.trim()) out.push(`${b.prelude}{${inner}}`);
      continue;
    }
    if (b.prelude.startsWith("@")) { out.push(`${b.prelude}{${b.body}}`); continue; }
    const keep = splitSelectors(b.prelude).filter((s) => selectorCanMatch(s, doc));
    if (keep.length) out.push(`${keep.join(",")}{${b.body.trim()}}`);
  }
  return out.join("\n");
}

function cleanSvg(svg) {
  const styles = [...svg.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)];
  const markup = svg.replace(/<style[^>]*>[\s\S]*?<\/style>/g, "");
  const doc = {
    markup,
    classes: new Set([...markup.matchAll(/\bclass="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/))),
    ids: new Set([...markup.matchAll(/\bid="([^"]*)"/g)].map((m) => m[1])),
    attrs: new Set([...markup.matchAll(/\s([a-z][a-z0-9-]*)=/g)].map((m) => m[1])),
    families: new Set(),
  };
  // which font families do the surviving rules ask for?
  const cssAll = styles.map((m) => m[1].replace(/^<!\[CDATA\[|\]\]>$/g, "")).join("\n");
  const kept = pruneCss(cssAll.replace(/@font-face\s*{[^}]*}/g, ""), doc);
  for (const m of kept.matchAll(/font-family:\s*['"]?([^'",;}]+)/g)) doc.families.add(m[1].trim());
  for (const m of markup.matchAll(/font-family="['"]?([^'",]+)/g)) doc.families.add(m[1].trim());
  let first = true;
  return svg.replace(/<style([^>]*)>[\s\S]*?<\/style>/g, (_all, attrs) => {
    if (!first) return "";
    first = false;
    return `<style${attrs}><![CDATA[\n${pruneCss(cssAll, doc)}\n]]></style>`;
  });
}

// Wrap each mind-map node in a link (target _top so it works inside <object>).
function addLinks(svg, links) {
  for (const [id, href, label] of links) {
    const start = svg.indexOf(`<g id="node-${id}"`);
    if (start < 0) throw new Error(`node ${id} not found in SVG`);
    let depth = 0, i = start, end = -1;
    const re = /<g[\s>]|<\/g>/g;
    re.lastIndex = start;
    for (let m; (m = re.exec(svg)); ) {
      depth += m[0] === "</g>" ? -1 : 1;
      if (depth === 0) { end = m.index + 4; break; }
      i = m.index;
    }
    if (end < 0) throw new Error(`unclosed node ${id}`);
    const node = svg
      .slice(start, end)
      .replace(/\s(tabindex|role)="[^"]*"/g, "")
      .replace(/\saria-label="[^"]*"/, "");
    svg = `${svg.slice(0, start)}<a href="${href}" target="_top" aria-label="${label}">${node}</a>${svg.slice(end)}`;
  }
  return svg.replace(/<desc id="archify-diagram-description">[^<]*<\/desc>/, (d) =>
    d.replace(/>[^<]*</, `>Mind map of the guide's sections. Each section links to its page.<`),
  );
}

// ---------- circular diagram for true cycles ----------

function cycleSvg({ title, items }, theme, fontFace) {
  const p = theme === "dark"
    ? { bg: "#020617", card: "#0f172a", stroke: "#22d3ee", text: "#ffffff", muted: "#94a3b8", arrow: "#34d399", ring: "#1e293b" }
    : { bg: "#f4f5f7", card: "#f0f8fa", stroke: "#0891b2", text: "#111827", muted: "#5b6474", arrow: "#059669", ring: "#e9edf2" }; // Archify classic theme
  const size = 640, c = size / 2, r = 225, w = 124, h = 44, gap = 8;
  const n = items.length;
  const angle = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / n; // clockwise from the top
  const at = (a) => [c + r * Math.cos(a), c + r * Math.sin(a)];
  // angular half-width of a node box along the ring (+gap), found numerically
  const inside = (pt, a0) => { const [x, y] = at(a0); return Math.abs(pt[0] - x) <= w / 2 + gap && Math.abs(pt[1] - y) <= h / 2 + gap; };
  const halfSpan = (a0) => { let d = 0; while (inside(at(a0 + d), a0) && d < Math.PI / n) d += 0.002; return d; };
  const f = (v) => v.toFixed(1);
  const arcs = items.map((_, i) => {
    const a1 = angle(i) + halfSpan(angle(i));
    const next = (i + 1) % n;
    let a2 = angle(next) - halfSpan(angle(next));
    if (next === 0) a2 += 2 * Math.PI;
    const [x1, y1] = at(a1), [x2, y2] = at(a2);
    return `<path class="arc" d="M${f(x1)} ${f(y1)} A${r} ${r} 0 0 1 ${f(x2)} ${f(y2)}" marker-end="url(#arrow-${theme})" data-from="${idOf(items[i].label)}" data-to="${idOf(items[next].label)}"/>`;
  });
  const nodes = items.map((it, i) => {
    const [x, y] = at(angle(i));
    return `<g class="step" data-node-id="${idOf(it.label)}"><rect x="${f(x - w / 2)}" y="${f(y - h / 2)}" width="${w}" height="${h}" rx="10"/><text x="${f(x)}" y="${f(y + 5)}" text-anchor="middle">${it.label}</text></g>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-labelledby="t d" data-theme="${theme}">
<title id="t">${title}</title>
<desc id="d">A loop of ${n} steps, clockwise from the top: ${items.map((i) => i.label).join(", ")}, then back to ${items[0].label}.</desc>
<style><![CDATA[
${fontFace}
text{font-family:'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace;fill:${p.text}}
.step rect{fill:${p.card};stroke:${p.stroke};stroke-width:1.5}
.step text{font-size:15px;font-weight:600}
.arc{fill:none;stroke:${p.arrow};stroke-width:2}
.ring{fill:none;stroke:${p.ring};stroke-width:1;stroke-dasharray:3 6}
.name{font-size:20px;font-weight:700}
.sub{font-size:12px;fill:${p.muted}}
]]></style>
<defs><marker id="arrow-${theme}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${p.arrow}"/></marker></defs>
<rect width="${size}" height="${size}" rx="16" fill="${p.bg}"/>
<circle class="ring" cx="${c}" cy="${c}" r="${r - 60}"/>
<text class="name" x="${c}" y="${c - 4}" text-anchor="middle">${title}</text>
<text class="sub" x="${c}" y="${c + 20}" text-anchor="middle">continuous loop</text>
${arcs.join("\n")}
${nodes.join("\n")}
</svg>
`;
}

// ---------- main ----------

function main() {
  const archifyDir = process.env.ARCHIFY_DIR;
  if (!archifyDir || !fs.existsSync(path.join(archifyDir, "bin", "archify.mjs"))) {
    console.error("Set ARCHIFY_DIR to the archify/ folder of a local Archify clone (see the header of this file).");
    process.exit(1);
  }
  fs.mkdirSync(OUT, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "archify-"));
  const sources = fs.readdirSync(HERE).filter((f) => f.endsWith(".txt")).sort();
  const cycles = [];
  let latinFont = "";

  for (const file of sources) {
    const name = file.replace(/\.txt$/, "");
    const src = parseSource(fs.readFileSync(path.join(HERE, file), "utf8"));
    if (src.type === "cycle") { cycles.push([name, src]); continue; }
    const irPath = path.join(tmp, `${name}.json`);
    fs.writeFileSync(irPath, JSON.stringify(toIR(src, name), null, 2));
    try {
      execFileSync(process.execPath, [path.join(archifyDir, "bin", "archify.mjs"), "export-svg", src.type, irPath, path.join(tmp, name), "--theme", "both"], { stdio: "pipe", encoding: "utf8" });
    } catch (e) {
      throw new Error(`archify export-svg failed for ${file}:\n${e.stdout}${e.stderr}`);
    }
    for (const theme of THEMES) {
      let svg = fs.readFileSync(path.join(tmp, `${name}-${theme}.svg`), "utf8");
      if (!latinFont) latinFont = /@font-face\s*{[^}]*JetBrains Mono[^}]*U\+0000-00FF[^}]*}/.exec(svg)?.[0] ?? "";
      svg = cleanSvg(svg);
      // keep width/height for <img> sizing, but fill the box when embedded with <object>
      svg = svg.replace(/<svg\b/, '<svg style="width:100%;height:100%"');
      if (src.type === "architecture") svg = addLinks(svg, src.items.map((it) => [idOf(it.label), it.href, `Open ${it.label}`]));
      fs.writeFileSync(path.join(OUT, `${name}-${theme}.svg`), svg);
      console.log(`wrote svg/${name}-${theme}.svg (${(svg.length / 1024).toFixed(0)} KB)`);
    }
  }
  for (const [name, src] of cycles) {
    for (const theme of THEMES) {
      fs.writeFileSync(path.join(OUT, `${name}-${theme}.svg`), cycleSvg(src, theme, latinFont));
      console.log(`wrote svg/${name}-${theme}.svg (scripted circle)`);
    }
  }
  for (const f of ["LICENSE", "NOTICE"]) fs.copyFileSync(path.join(archifyDir, f), path.join(OUT, f));
  fs.rmSync(tmp, { recursive: true, force: true });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
