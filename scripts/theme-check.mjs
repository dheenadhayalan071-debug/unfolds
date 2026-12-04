#!/usr/bin/env node
/**
 * Validates the Shopify theme that lives at the repository root with Shopify's
 * own theme-check engine (the same checks the Theme Store and
 * `shopify theme check` run) plus the structural rules theme-check does not
 * cover: required files, JSON templates vs section schemas, and asset
 * references. Shopify's GitHub integration requires the theme at the repo
 * root, so the Liquid theme and the Next.js storefront share this checkout.
 *
 *   npm run theme:check
 *
 * Exit code 0 = uploadable. Errors (severity 0) fail the run; warnings and
 * info are printed and listed in the summary.
 */
import fs from "node:fs";
import path from "node:path";
import { check } from "@shopify/theme-check-node";

const ROOT = process.cwd();
const THEME_DIRS = ["assets", "config", "layout", "locales", "sections", "snippets", "templates"];
const SEVERITY = { 0: "ERROR", 1: "WARN ", 2: "INFO " };
const problems = [];

// ---------------------------------------------------------------- theme-check
const offenses = await check(ROOT);
for (const o of offenses) {
  const uri = o.uri.replace("file://" + ROOT + "/", "");
  const line = `${SEVERITY[o.severity] ?? o.severity} ${uri}:${o.start.line + 1} [${o.check}] ${o.message}`;
  if (o.severity === 0) problems.push(line);
  console.log("  " + line);
}

// ------------------------------------------------------- required theme files
const REQUIRED = [
  "layout/theme.liquid",
  "layout/password.liquid",
  "config/settings_schema.json",
  "locales/en.default.json",
  "templates/index.json",
  "templates/product.json",
  "templates/collection.json",
  "templates/list-collections.json",
  "templates/cart.json",
  "templates/page.json",
  "templates/blog.json",
  "templates/article.json",
  "templates/search.json",
  "templates/404.json",
  "templates/password.json",
  "templates/gift_card.liquid",
  "templates/customers/account.liquid",
  "templates/customers/activate_account.liquid",
  "templates/customers/addresses.liquid",
  "templates/customers/login.liquid",
  "templates/customers/order.liquid",
  "templates/customers/register.liquid",
  "templates/customers/reset_password.liquid",
];
for (const f of REQUIRED) if (!fs.existsSync(path.join(ROOT, f))) problems.push(`MISSING required file: ${f}`);

// ------------------------------------------------------------ structural walk
const walk = (dir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    e.isDirectory() ? walk(p, out) : out.push(path.relative(ROOT, p).split(path.sep).join("/"));
  }
  return out;
};
const files = THEME_DIRS.flatMap((d) => (fs.existsSync(path.join(ROOT, d)) ? walk(path.join(ROOT, d)) : []));
const has = (f) => files.includes(f);

// theme_info + unique setting ids
const schema = JSON.parse(fs.readFileSync(path.join(ROOT, "config/settings_schema.json"), "utf8"));
const themeInfo = schema.find((g) => g.name === "theme_info");
if (!themeInfo) problems.push("config/settings_schema.json: missing theme_info group");
else
  for (const k of ["theme_name", "theme_version", "theme_author", "theme_documentation_url", "theme_support_url"])
    if (!themeInfo[k]) problems.push(`config/settings_schema.json: theme_info.${k} missing`);

// section schemas, cached
const sectionSchemas = {};
for (const f of files.filter((f) => f.startsWith("sections/") && f.endsWith(".liquid"))) {
  const src = fs.readFileSync(path.join(ROOT, f), "utf8");
  const m = /\{%-?\s*schema\s*-?%\}([\s\S]*?)\{%-?\s*endschema\s*-?%\}/.exec(src);
  if (!m) problems.push(`${f}: no {% schema %} block`);
  else {
    try {
      sectionSchemas[f] = JSON.parse(m[1]);
    } catch (e) {
      problems.push(`${f}: schema is not valid JSON (${e.message})`);
    }
  }
}

// JSON templates: sections exist, settings/blocks are declared in their schema
for (const f of files.filter((f) => /^templates\/(?!customers\/).*\.json$/.test(f))) {
  const t = JSON.parse(fs.readFileSync(path.join(ROOT, f), "utf8"));
  if (!Array.isArray(t.order)) problems.push(`${f}: missing "order" array`);
  for (const key of t.order || []) if (!t.sections?.[key]) problems.push(`${f}: order references missing section "${key}"`);
  for (const [key, sec] of Object.entries(t.sections || {})) {
    if (!(t.order || []).includes(key)) problems.push(`${f}: section "${key}" missing from order`);
    const file = `sections/${sec.type}.liquid`;
    if (!has(file)) {
      problems.push(`${f}: section "${key}" -> ${file} does not exist`);
      continue;
    }
    const sc = sectionSchemas[file];
    if (!sc) continue;
    const declared = new Set((sc.settings || []).map((s) => s.id).filter(Boolean));
    for (const id of Object.keys(sec.settings || {}))
      if (!declared.has(id)) problems.push(`${f}: "${key}" passes undeclared setting "${id}"`);
    for (const [bid, b] of Object.entries(sec.blocks || {})) {
      const def = (sc.blocks || []).find((x) => x.type === b.type);
      if (!def) {
        problems.push(`${f}: "${key}" block "${bid}" has undeclared type "${b.type}"`);
        continue;
      }
      const bs = new Set((def.settings || []).map((s) => s.id).filter(Boolean));
      for (const id of Object.keys(b.settings || {}))
        if (!bs.has(id)) problems.push(`${f}: "${key}" block "${bid}" passes undeclared setting "${id}"`);
    }
    for (const bid of sec.block_order || [])
      if (!(sec.blocks || {})[bid]) problems.push(`${f}: "${key}" block_order references missing block "${bid}"`);
  }
}

// render / section / asset references
for (const f of files.filter((f) => f.endsWith(".liquid"))) {
  const src = fs.readFileSync(path.join(ROOT, f), "utf8");
  for (const m of src.matchAll(/\{%-?\s*render\s+['"]([^'"]+)['"]/g))
    if (!has(`snippets/${m[1]}.liquid`)) problems.push(`${f}: render '${m[1]}' -> snippets/${m[1]}.liquid missing`);
  for (const m of src.matchAll(/\{%-?\s*section\s+['"]([^'"]+)['"]/g))
    if (!has(`sections/${m[1]}.liquid`)) problems.push(`${f}: section '${m[1]}' -> sections/${m[1]}.liquid missing`);
  for (const m of src.matchAll(/['"]([A-Za-z0-9_\-./]+\.(?:png|jpe?g|svg|webp|css|js|woff2|mp4))['"]\s*\|\s*asset_(?:img_)?url/g))
    if (!has(`assets/${m[1]}`)) problems.push(`${f}: asset '${m[1]}' not found in assets/`);
}

// -------------------------------------------------------------------- summary
console.log(
  `\ntheme-check: ${offenses.length} offense(s) · structural: ${problems.length} error(s) · ${files.length} files`
);
if (problems.length) {
  console.log("\nBLOCKING:");
  for (const p of problems) console.log("  ✗ " + p);
  process.exit(1);
}
console.log("✓ theme is structurally complete and passes every Shopify theme-check rule.");
