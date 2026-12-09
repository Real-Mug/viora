/**
 * Postbuild: removes the photos of hidden properties from out/.
 *
 * A property with `status: "draft"` (or "archived") in src/content/properties.ts gets no
 * page, but its photos in public/ would still be copied into the export and served at
 * their old URLs - on every host, including ones that ignore vercel.json redirects.
 * This deletes out/images/properties/<slug>/ for each hidden record, so the photos only
 * come back when the record is set to "active" again.
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const source = fs.readFileSync(path.join(root, "src/content/properties.ts"), "utf8");
const outDir = path.join(root, "out/images/properties");

// Each record is the text from one `slug:` to the next; its status sits inside it.
const records = source.split(/\n\s+slug: "/).slice(1);
const hidden = records
  .map((chunk) => ({ slug: chunk.slice(0, chunk.indexOf('"')), status: /\n\s+status: "([a-z]+)"/.exec(chunk)?.[1] }))
  .filter((r) => /^[a-z0-9-]+$/.test(r.slug) && (r.status === "draft" || r.status === "archived"));

for (const { slug } of hidden) {
  const dir = path.join(outDir, slug);
  if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true });
}
console.log(`Hidden properties: ${hidden.map((r) => r.slug).join(", ") || "none"} (photos removed from out/)`);
