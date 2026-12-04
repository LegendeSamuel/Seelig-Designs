import { readdir, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("public/img/gallery");

const categories = [
  { dir: "Portraits", name: "Portraits", slug: "portraits" },
  { dir: "Hochzeit", name: "Hochzeit", slug: "hochzeit" },
  { dir: "Events", name: "Events", slug: "events" },
  { dir: "Street", name: "Street", slug: "street" },
  { dir: "Landschaft-Natur", name: "Landschaft & Natur", slug: "landschaft-natur" },
  { dir: "Architektur", name: "Architektur", slug: "architektur" },
  { dir: "Stylized", name: "Stylized", slug: "stylized" },
  { dir: "Technik", name: "Technik", slug: "technik" },
];

const extensions = {
  ".avif": 4,
  ".webp": 3,
  ".png": 2,
  ".jpg": 1,
  ".jpeg": 1,
};

const natural = new Intl.Collator("de", { numeric: true });

const result = [];

for (const category of categories) {
  const directory = path.join(root, category.dir);

  let files = [];
  try {
    files = await readdir(directory);
  } catch {
    console.warn(`Kategorie fehlt: ${category.dir}`);
    continue;
  }

  const byBase = new Map();

  for (const file of files) {
    const extension = path.extname(file).toLowerCase();
    const priority = extensions[extension];
    if (!priority) continue;

    const base = path.basename(file, path.extname(file));
    const current = byBase.get(base);

    if (!current || priority > current.priority) {
      byBase.set(base, { file, priority });
    }
  }

  const selected = [...byBase.values()]
    .map((entry) => entry.file)
    .sort(natural.compare);

  const images = [];

  for (const [index, file] of selected.entries()) {
    const absolute = path.join(directory, file);
    const metadata = await sharp(absolute).metadata();

    if (!metadata.width || !metadata.height) continue;

    images.push({
      src: `/img/gallery/${encodeURIComponent(category.dir)}/${encodeURIComponent(file)}`,
      width: metadata.width,
      height: metadata.height,
      alt: `${category.name}: Fotografie von Samuel Seelig, Aufnahme ${index + 1}`,
    });
  }

  result.push({
    slug: category.slug,
    name: category.name,
    count: images.length,
    images,
  });
}

await mkdir(path.resolve("src/data"), { recursive: true });
await writeFile(
  path.resolve("src/data/gallery.json"),
  `${JSON.stringify(result, null, 2)}\n`,
  "utf8",
);

const total = result.reduce((sum, category) => sum + category.count, 0);
console.log(`Galerie geschrieben: ${result.length} Kategorien, ${total} Bilder.`);
