import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, resolve } from "node:path";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const templates = join(root, "Templates", "LaTeX");
const catalog = JSON.parse(readFileSync(join(templates, "Catalog.json"), "utf8"));
const ids = Object.keys(catalog);
const list = () => ids.forEach((id) => console.log(id + " — " + catalog[id].label));

function ensureDirectory(path) {
  if (!existsSync(path)) {
    try { mkdirSync(path); } catch (error) { if (error.code !== "EEXIST") throw error; }
  }
  const info = lstatSync(path);
  if (info.isSymbolicLink() || !info.isDirectory()) throw new Error("Not a normal directory: " + path);
}

async function main() {
  const [article, ...args] = process.argv.slice(2);
  if (article === "--list" && args.length === 0) return list();
  if (!/^[A-Z][A-Z0-9]{0,11}-[0-9]{3,8}$/.test(article ?? "")) {
    throw new Error("Usage: node tools/create-article.mjs ARTICLE-ID FORMAT-ID [FORMAT-ID ...] or ARTICLE-ID --choose");
  }

  const sourceRequested = args.includes("--approved-source");
  let chosen = args.filter((arg) => arg !== "--approved-source");
  if (chosen.length === 1 && chosen[0] === "--choose") {
    if (!process.stdin.isTTY) throw new Error("No interactive terminal. Pass the exact format IDs selected by the author.");
    list();
    const prompt = createInterface({ input: process.stdin, output: process.stdout });
    try { chosen = (await prompt.question("Author: which article format(s)? Enter format IDs separated by spaces: ")).trim().split(/\s+/).filter(Boolean); }
    finally { prompt.close(); }
  }
  if (chosen.length === 0 || new Set(chosen).size !== chosen.length || chosen.some((id) => !Object.hasOwn(catalog, id))) {
    throw new Error("Choose valid, distinct format IDs; use --list to see them.");
  }

  const research = join(root, "Research");
  const articleDir = join(research, article);
  const formats = join(articleDir, "Formats");
  for (const dir of [research, articleDir, formats]) ensureDirectory(dir);
  for (const id of chosen) {
    if (existsSync(join(formats, id))) throw new Error("Format already exists; no files overwritten: " + id);
  }

  const staged = new Map();
  let sourceRevision = null;
  if (sourceRequested) {
    const source = join(articleDir, "Source");
    const read = (path) => {
      const location = join(source, path);
      const entry = lstatSync(location);
      if (entry.isSymbolicLink() || !entry.isFile()) throw new Error("Expected a normal source file: " + path);
      return readFileSync(location);
    };
    for (const dir of [source, join(source, "Sections")]) {
      const entry = lstatSync(dir);
      if (entry.isSymbolicLink() || !entry.isDirectory()) throw new Error("Expected a normal source directory: " + dir);
    }
    const sharedSections = readdirSync(join(templates, "Common", "Sections"));
    for (const path of ["Metadata.tex", "References.bib", ...sharedSections.map((name) => "Sections/" + name)]) staged.set(path, read(path));
    const figures = join(source, "Figures");
    if (existsSync(figures)) {
      const entry = lstatSync(figures);
      if (entry.isSymbolicLink() || !entry.isDirectory()) throw new Error("Expected a normal Figures directory.");
      for (const name of readdirSync(figures).sort()) {
        if (name === "README.md") continue;
        if (!/^[A-Za-z0-9][A-Za-z0-9._-]*\.(pdf|png|jpe?g)$/i.test(name)) throw new Error("Unsupported figure filename: " + name);
        staged.set("Figures/" + name, read("Figures/" + name));
      }
    }
    const hash = createHash("sha256");
    for (const [path, bytes] of staged) hash.update(path + "\0" + bytes.length + "\0").update(bytes);
    sourceRevision = hash.digest("hex");
  }
  const prepared = chosen.map((id) => {
    const profile = catalog[id];
    const bundle = profile.kind === "official-journal" ? join(templates, "JournalProfiles", id) : join(templates, "Common");
    if (profile.kind === "official-journal") {
      if (!profile.templateSource?.startsWith("https://") || !profile.license || !profile.version) {
        throw new Error("Official journal profile requires source, version and redistribution terms: " + id);
      }
      const required = ["Article.tex", "Metadata.tex", "References.bib", "Sections", "Figures", ".latexmkrc", ".gitignore", "README.md"];
      for (const entry of required) if (!existsSync(join(bundle, entry))) throw new Error("Incomplete journal profile: " + id + " / " + entry);
      for (const path of staged.keys()) {
        if (!path.startsWith("Figures/") && !existsSync(join(bundle, path))) throw new Error("Profile does not accept source input: " + path);
      }
    }
    return { id, profile, bundle };
  });
  for (const { id, profile, bundle } of prepared) {
    const dest = resolve(formats, id);
    mkdirSync(dest); // exclusive; never modify an existing package
    for (const entry of readdirSync(bundle)) {
      cpSync(join(bundle, entry), join(dest, entry), { recursive: true, force: false, errorOnExist: true });
    }
    for (const [path, bytes] of staged) writeFileSync(join(dest, path), bytes);
    if (profile.kind !== "official-journal") writeFileSync(join(dest, "Layout.tex"), "\\documentclass[" + profile.classOptions + "]{article}\n", { flag: "wx" });
    const record = { articleId: article, formatId: id, templateVersion: profile.version, kind: profile.kind, source: sourceRequested ? "operator-selected-source" : "blank-starter", sourceSha256: sourceRevision, templateSource: profile.templateSource ?? null, license: profile.license ?? null, submission: false };
    writeFileSync(join(dest, "Format.json"), JSON.stringify(record, null, 2) + "\n", { flag: "wx" });
    console.log("Created Research/" + article + "/Formats/" + id);
  }
}

main().catch((error) => { console.error(error.message); process.exitCode = 1; });
