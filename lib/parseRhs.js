import AdmZip from "adm-zip";

export function parseRhythiaSkin(fileBuffer) {
  try {
    const zip = new AdmZip(fileBuffer);
    const zipEntries = zip.getEntries();

    let configContent = null;
    let hasCursor = false;
    let hasHitSound = false;
    const filesList = [];

    zipEntries.forEach((entry) => {
      filesList.push(entry.entryName);

      if (entry.entryName === "config") {
        configContent = entry.getData().toString("utf8");
      }
      if (entry.entryName.startsWith("cursorSkin/")) {
        hasCursor = true;
      }
      if (entry.entryName.startsWith("hitSound/")) {
        hasHitSound = true;
      }
    });

    let parsedConfig = {};
    if (configContent) {
      try {
        parsedConfig = JSON.parse(configContent);
      } catch (e) {
        configContent.split("\n").forEach((line) => {
          const [key, val] = line.split("=");
          if (key && val) parsedConfig[key.trim()] = val.trim();
        });
      }
    }

    return {
      success: true,
      skinInfo: parsedConfig,
      details: {
        hasCustomCursor: hasCursor,
        hasCustomHitSound: hasHitSound,
        totalFiles: zipEntries.length,
        structure: filesList,
      },
    };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Error" };
  }
}