import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";
import AdmZip from "adm-zip";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const skinsDir = path.join(root, "LIBRARY OPEN");
const outDir = path.join(root, "public/assets/library");
const catalogPath = path.join(root, "lib/assetLibrary.js");

const CATEGORIES = [
  { id: "backgrounds", label: "Backgrounds", icon: "image", zipPrefix: "backgrounds/" },
  { id: "cursors", label: "Cursors", icon: "crosshair", zipPrefix: "cursorSkin/" },
  { id: "trails", label: "Trails", icon: "sparkles", zipPrefix: "cursorTrailSkin/" },
  { id: "sounds", label: "Sounds", icon: "volume", zipPrefix: "hitSound/" },
  { id: "borders", label: "Borders", icon: "square", zipPrefix: "borderSkin/" },
];

function slugify(str) {
  return str
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .toLowerCase()
    .slice(0, 60) || "asset";
}

function rgbToHex(r, g, b) {
  const clamp = (n) => Math.max(0, Math.min(255, Math.round(Number(n) || 0)));
  return `#${[clamp(r), clamp(g), clamp(b)].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function getConfigValue(config, key) {
  const entry = config[key];
  if (entry && typeof entry === "object" && "Value" in entry) return entry.Value;
  return entry;
}

function cleanDisplayName(filename) {
  return path
    .basename(filename, path.extname(filename))
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
}

function skinDisplayName(rhsFile) {
  return path.basename(rhsFile, ".rhs").trim();
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function clearDir(dir) {
  if (fs.existsSync(dir)) {
    for (const entry of fs.readdirSync(dir)) {
      const full = path.join(dir, entry);
      if (fs.statSync(full).isDirectory()) clearDir(full);
      else fs.unlinkSync(full);
    }
  } else {
    ensureDir(dir);
  }
}

function hashBuffer(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex").slice(0, 12);
}

function uniqueId(base, used) {
  let id = base;
  let i = 2;
  while (used.has(id)) {
    id = `${base}-${i++}`;
  }
  used.add(id);
  return id;
}

function writeCatalog(library) {
  const lines = [];
  lines.push(`export const ASSET_CATEGORIES = ${JSON.stringify(
    [
      { id: "backgrounds", label: "Backgrounds", icon: "image" },
      { id: "palettes", label: "Palettes", icon: "palette" },
      { id: "cursors", label: "Cursors", icon: "crosshair" },
      { id: "trails", label: "Trails", icon: "sparkles" },
      { id: "sounds", label: "Sounds", icon: "volume" },
      { id: "borders", label: "Borders", icon: "square" },
    ],
    null,
    2
  )};`);
  lines.push("");
  lines.push("export const ASSET_LIBRARY = " + JSON.stringify(library, null, 2) + ";");
  lines.push("");
  lines.push(`export function getAssetCounts() {
  return Object.fromEntries(
    ASSET_CATEGORIES.map((cat) => [cat.id, ASSET_LIBRARY[cat.id].length])
  );
}`);
  lines.push("");
  lines.push(`export function getTotalAssetCount() {
  return Object.values(ASSET_LIBRARY).reduce((sum, items) => sum + items.length, 0);
}`);
  lines.push("");
  fs.writeFileSync(catalogPath, lines.join("\n"));
}

function main() {
  if (!fs.existsSync(skinsDir)) {
    console.error("LIBRARY OPEN folder not found:", skinsDir);
    process.exit(1);
  }

  const rhsFiles = fs.readdirSync(skinsDir).filter((f) => f.toLowerCase().endsWith(".rhs"));
  console.log(`Importing ${rhsFiles.length} skins...`);

  for (const cat of CATEGORIES) {
    clearDir(path.join(outDir, cat.id));
  }

  const fileBuckets = Object.fromEntries(CATEGORIES.map((c) => [c.id, new Map()]));
  const palettes = [];
  const usedIds = new Set();

  for (const rhsFile of rhsFiles.sort()) {
    const skinName = skinDisplayName(rhsFile);
    const skinTag = slugify(skinName);
    const zipPath = path.join(skinsDir, rhsFile);
    const zip = new AdmZip(zipPath);

    let config = {};
    const configEntry = zip.getEntry("config");
    if (configEntry) {
      try {
        config = JSON.parse(configEntry.getData().toString("utf8"));
      } catch {
        /* ignore malformed config */
      }

      const paletteId = uniqueId(`pal-${skinTag}`, usedIds);
      palettes.push({
        id: paletteId,
        name: skinName,
        tags: [skinTag, "skin"],
        skin: skinName,
        colors: {
          primaryColor: rgbToHex(
            getConfigValue(config, "CursorColorRed"),
            getConfigValue(config, "CursorColorGreen"),
            getConfigValue(config, "CursorColorBlue")
          ),
          secondaryColor: rgbToHex(
            getConfigValue(config, "CursorTrailColorRed"),
            getConfigValue(config, "CursorTrailColorGreen"),
            getConfigValue(config, "CursorTrailColorBlue")
          ),
          backgroundColor: rgbToHex(
            getConfigValue(config, "BackgroundRed"),
            getConfigValue(config, "BackgroundGreen"),
            getConfigValue(config, "BackgroundBlue")
          ),
          healthBarColor: rgbToHex(
            getConfigValue(config, "HealthBarColorRed"),
            getConfigValue(config, "HealthBarColorGreen"),
            getConfigValue(config, "HealthBarColorBlue")
          ),
          progressBarColor: rgbToHex(
            getConfigValue(config, "SongProgressBarColorRed"),
            getConfigValue(config, "SongProgressBarColorGreen"),
            getConfigValue(config, "SongProgressBarColorBlue")
          ),
        },
      });
    }

    for (const entry of zip.getEntries()) {
      if (entry.isDirectory) continue;

      const cat = CATEGORIES.find((c) => entry.entryName.startsWith(c.zipPrefix));
      if (!cat) continue;

      const data = entry.getData();
      const hash = hashBuffer(data);
      const bucket = fileBuckets[cat.id];

      if (bucket.has(hash)) {
        const existing = bucket.get(hash);
        if (!existing.tags.includes(skinTag)) existing.tags.push(skinTag);
        continue;
      }

      const originalName = path.basename(entry.entryName);
      const ext = path.extname(originalName) || "";
      const baseName = slugify(cleanDisplayName(originalName));
      const file = `${baseName}-${hash}${ext.toLowerCase()}`;
      const outPath = path.join(outDir, cat.id, file);
      ensureDir(path.dirname(outPath));
      fs.writeFileSync(outPath, data);

      const id = uniqueId(`${cat.id.slice(0, 3)}-${baseName}-${hash}`, usedIds);
      bucket.set(hash, {
        id,
        name: cleanDisplayName(originalName),
        file,
        tags: [skinTag, cat.id.slice(0, -1)],
        skin: skinName,
      });
    }
  }

  const library = {
    backgrounds: [...fileBuckets.backgrounds.values()].sort((a, b) => a.name.localeCompare(b.name)),
    palettes: palettes.sort((a, b) => a.name.localeCompare(b.name)),
    cursors: [...fileBuckets.cursors.values()].sort((a, b) => a.name.localeCompare(b.name)),
    trails: [...fileBuckets.trails.values()].sort((a, b) => a.name.localeCompare(b.name)),
    sounds: [...fileBuckets.sounds.values()].sort((a, b) => a.name.localeCompare(b.name)),
    borders: [...fileBuckets.borders.values()].sort((a, b) => a.name.localeCompare(b.name)),
  };

  writeCatalog(library);

  console.log("Import complete:");
  for (const [key, items] of Object.entries(library)) {
    console.log(`  ${key}: ${items.length}`);
  }
  console.log(`  total: ${Object.values(library).reduce((s, a) => s + a.length, 0)}`);
}

main();
