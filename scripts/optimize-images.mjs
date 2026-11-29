// Turns the raw project photos into small, fast WebP files for the website.
//
//   Source:  ../Photos_by_Project/{Ongoing,Completed}/<folder>/*.jpg|jpeg|png|webp
//            (optional sub-folders inside a project become labelled groups, e.g. before/ after/)
//   Output:  public/images/projects/<folder-slug>/<name>-thumb.webp  (720 px wide)
//            public/images/projects/<folder-slug>/<name>-full.webp   (1800 px wide)
//            src/data/images.json  (the list the site reads; do not edit by hand)
//
// Run with:  npm run images
// - main.* in each folder becomes the cover image, is listed first, and also gets a 2200 px -hero.webp.
// - All metadata (including phone GPS location) is stripped.
// - Files that are already up to date are skipped, so re-runs are quick.

import { readdir, stat, mkdir, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SOURCE = path.resolve(ROOT, "..", "Photos_by_Project");
const OUT_DIR = path.join(ROOT, "public", "images", "projects");
const MANIFEST = path.join(ROOT, "src", "data", "images.json");
const STATUSES = ["Ongoing", "Completed"];
const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const SIZES = { thumb: { width: 720, quality: 70 }, full: { width: 1800, quality: 74 } };
// The main photo also gets a large version for full-screen slideshows and banners.
const HERO = { width: 2200, quality: 66 };

const kebab = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

// "main" first, then natural number order (1, 2, 10), then alphabetical.
function sortPhotos(a, b) {
  const an = path.parse(a).name.toLowerCase();
  const bn = path.parse(b).name.toLowerCase();
  if (an === "main") return -1;
  if (bn === "main") return 1;
  return an.localeCompare(bn, undefined, { numeric: true });
}

async function isFresh(src, dest) {
  try {
    const [s, d] = await Promise.all([stat(src), stat(dest)]);
    return d.mtimeMs >= s.mtimeMs;
  } catch {
    return false;
  }
}

async function processPhoto(srcFile, destDir, baseName, stats) {
  const result = {};
  const sizes = baseName === "main" ? { ...SIZES, hero: HERO } : SIZES;
  for (const [variant, { width, quality }] of Object.entries(sizes)) {
    const dest = path.join(destDir, `${baseName}-${variant}.webp`);
    if (await isFresh(srcFile, dest)) {
      stats.skipped++;
    } else {
      await sharp(srcFile)
        .rotate() // apply the phone's orientation flag, then drop it
        .resize({ width, withoutEnlargement: true })
        .webp({ quality })
        .toFile(dest); // sharp writes no metadata unless asked, so GPS/EXIF is removed
      stats.written++;
    }
    const meta = await sharp(dest).metadata();
    result[variant] = {
      src: "/" + path.relative(path.join(ROOT, "public"), dest).split(path.sep).join("/"),
      width: meta.width,
      height: meta.height,
    };
  }
  return result;
}

async function listPhotos(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = entries
    .filter((e) => e.isFile() && IMAGE_EXT.has(path.extname(e.name).toLowerCase()))
    .map((e) => e.name)
    .sort(sortPhotos);
  const subdirs = entries.filter((e) => e.isDirectory()).map((e) => e.name).sort();
  return { files, subdirs };
}

async function main() {
  const manifest = {};
  const stats = { written: 0, skipped: 0, photos: 0 };

  for (const status of STATUSES) {
    const statusDir = path.join(SOURCE, status);
    const folders = (await readdir(statusDir, { withFileTypes: true }))
      .filter((e) => e.isDirectory())
      .map((e) => e.name);

    for (const folder of folders) {
      const key = `${status}/${folder}`;
      const srcDir = path.join(statusDir, folder);
      const destDir = path.join(OUT_DIR, kebab(folder));
      await mkdir(destDir, { recursive: true });

      const { files, subdirs } = await listPhotos(srcDir);
      const groups = [];

      const top = [];
      for (const file of files) {
        top.push(await processPhoto(path.join(srcDir, file), destDir, kebab(path.parse(file).name), stats));
        stats.photos++;
      }
      if (top.length) groups.push({ label: null, images: top });

      for (const sub of subdirs) {
        const { files: subFiles } = await listPhotos(path.join(srcDir, sub));
        const images = [];
        for (const file of subFiles) {
          const name = `${kebab(sub)}-${kebab(path.parse(file).name)}`;
          images.push(await processPhoto(path.join(srcDir, sub, file), destDir, name, stats));
          stats.photos++;
        }
        if (images.length) groups.push({ label: sub.charAt(0).toUpperCase() + sub.slice(1), images });
      }

      manifest[key] = { cover: groups[0]?.images[0] ?? null, groups };
    }
  }

  // Delete output folders whose source folder was renamed or removed.
  const wanted = new Set(Object.keys(manifest).map((k) => kebab(k.split("/")[1])));
  for (const e of await readdir(OUT_DIR, { withFileTypes: true })) {
    if (e.isDirectory() && !wanted.has(e.name)) {
      await rm(path.join(OUT_DIR, e.name), { recursive: true });
      console.log(`Removed old folder: ${e.name}`);
    }
  }

  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  console.log(
    `Done: ${stats.photos} photos in ${Object.keys(manifest).length} folders ` +
      `(${stats.written} files written, ${stats.skipped} already up to date).`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
