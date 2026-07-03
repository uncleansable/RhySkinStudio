import { saveAs } from "file-saver";

export async function fetchAssetAsFile(url, filename) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch asset: ${url}`);
  const blob = await res.blob();
  return new File([blob], filename, { type: blob.type });
}

export async function downloadFileAsset(category, asset) {
  const file = await fetchAssetAsFile(`/assets/library/${category}/${asset.file}`, asset.file);
  saveAs(file, asset.file);
}

export function playSoundPreview(url) {
  const audio = new Audio(url);
  audio.volume = 0.6;
  audio.play().catch(() => {});
  return audio;
}

export async function downloadBackgroundAsset(asset) {
  await downloadFileAsset("backgrounds", asset);
}

export function downloadPaletteAsset(asset) {
  const content = JSON.stringify(
    { name: asset.name, skin: asset.skin ?? null, colors: asset.colors },
    null,
    2
  );
  saveAs(new Blob([content], { type: "application/json" }), `${asset.id}.json`);
}

export async function downloadCursorAsset(asset) {
  await downloadFileAsset("cursors", asset);
}

export async function downloadTrailAsset(asset) {
  await downloadFileAsset("trails", asset);
}

export async function downloadBorderAsset(asset) {
  await downloadFileAsset("borders", asset);
}

export async function downloadSoundAsset(asset) {
  await downloadFileAsset("sounds", asset);
}
