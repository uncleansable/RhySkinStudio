import { promises as fs } from "fs";
import path from "path";

const stats_file = process.env.STATS_FILE_PATH
  ? path.resolve(process.env.STATS_FILE_PATH)
  : path.join(process.cwd(), "data", "stats.json");

async function readStats() {
  try {
    const raw = await fs.readFile(stats_file, "utf-8");
    return JSON.parse(raw);
  } catch {
    return { skinsCreated: 0 };
  }
}

async function writeStats(stats) {
  await fs.mkdir(path.dirname(stats_file), { recursive: true });
  await fs.writeFile(stats_file, JSON.stringify(stats, null, 2));
}

export async function getSkinsCreated() {
  const stats = await readStats();
  return stats.skinsCreated ?? 0;
}

export async function incrementSkinsCreated() {
  const stats = await readStats();
  stats.skinsCreated = (stats.skinsCreated ?? 0) + 1;
  await writeStats(stats);
  return stats.skinsCreated;
}
