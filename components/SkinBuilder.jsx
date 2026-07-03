"use client";
import { useState } from "react";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { motion } from "framer-motion";
import {
  Upload,
  Download,
  Sliders,
  Palette,
  Volume2,
  FileArchive,
  CheckCircle2,
  Crosshair,
  Sparkles,
} from "lucide-react";

function SectionHeader({ icon: Icon, children }) {
  return (
    <h3 className="flex items-center gap-2 text-[#86868b] font-semibold text-[11px] uppercase tracking-wider mb-3">
      <Icon size={13} />
      {children}
    </h3>
  );
}

function SliderControl({ label, value, display, min, max, step, onChange }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center gap-2">
        <span className="text-[#f5f5f7] text-xs">{label}</span>
        <span className="text-[#0071e3] font-mono text-[10px] tabular-nums shrink-0">
          {display}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={onChange}
        className="w-full block"
      />
    </div>
  );
}

function ToggleControl({ label, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1">
      <span className="text-[#f5f5f7] text-xs">{label}</span>
      <label className="relative inline-flex items-center cursor-pointer shrink-0">
        <input
          type="checkbox"
          className="sr-only peer"
          checked={checked}
          onChange={onChange}
        />
        <div className="w-9 h-5 bg-[#333336] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#34c759]" />
      </label>
    </div>
  );
}

function ColorControl({ label, value, onChange }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1">
      <span className="text-[#f5f5f7] text-xs">{label}</span>
      <label
        className="w-7 h-7 rounded-lg border-2 border-white/15 cursor-pointer overflow-hidden shrink-0 hover:border-white/30 transition-colors"
        style={{ background: value }}
      >
        <input
          type="color"
          value={value}
          onChange={onChange}
          className="opacity-0 w-full h-full cursor-pointer"
        />
      </label>
    </div>
  );
}

export default function SkinBuilder({
  settings,
  updateSetting,
  cursorFile,
  setCursorFile,
  hitSoundFile,
  setHitSoundFile,
  onSuccess,
}) {
  const [skinName, setSkinName] = useState(
    "RhySkinStudio_" + Math.floor(Math.random() * 1000),
  );
  const [uploadedRhs, setUploadedRhs] = useState(null);
  const [status, setStatus] = useState("idle");

  const hexToRgb = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16) || 0;
    const g = parseInt(hex.slice(3, 5), 16) || 0;
    const b = parseInt(hex.slice(5, 7), 16) || 0;
    return { r, g, b };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const zip = new JSZip();
      const primaryRgb = hexToRgb(settings.primaryColor);
      const secondaryRgb = hexToRgb(settings.secondaryColor);
      const bgRgb = hexToRgb(settings.backgroundColor);
      const healthRgb = hexToRgb(settings.healthBarColor);
      const progressRgb = hexToRgb(settings.progressBarColor);

      const configData = {
        NoteScale: { Value: settings.approachCircleSize },
        ApproachRate: { Value: settings.approachRate },
        SpawnDistance: { Value: settings.spawnDistance },
        CameraFov: { Value: settings.cameraFov },
        SpinCamera: { Value: settings.spinCamera },
        CursorScale: { Value: settings.cursorSize / 15 },
        CursorColorRed: { Value: primaryRgb.r },
        CursorColorGreen: { Value: primaryRgb.g },
        CursorColorBlue: { Value: primaryRgb.b },
        CursorTrailColorRed: { Value: secondaryRgb.r },
        CursorTrailColorGreen: { Value: secondaryRgb.g },
        CursorTrailColorBlue: { Value: secondaryRgb.b },
        CursorTrailEnabled: { Value: settings.cursorTrail },
        BackgroundRed: { Value: bgRgb.r },
        BackgroundGreen: { Value: bgRgb.g },
        BackgroundBlue: { Value: bgRgb.b },
        HitSoundVolume: { Value: settings.hitVolume },
        MusicVolume: { Value: settings.musicVolume },
        MasterVolume: { Value: settings.masterVolume },
        PlayfieldGridEnabled: { Value: settings.playfieldGrid },
        HealthBarEnabled: { Value: true },
        HealthBarColorRed: { Value: healthRgb.r },
        HealthBarColorGreen: { Value: healthRgb.g },
        HealthBarColorBlue: { Value: healthRgb.b },
        HealthBarAlpha: { Value: 1.0 },
        SongProgressBarEnabled: { Value: true },
        SongProgressBarColorRed: { Value: progressRgb.r },
        SongProgressBarColorGreen: { Value: progressRgb.g },
        SongProgressBarColorBlue: { Value: progressRgb.b },
        SongProgressBarAlpha: { Value: 1.0 },
      };

      zip.file("config", JSON.stringify(configData, null, 2));
      if (cursorFile)
        zip.folder("cursorSkin").file(cursorFile.name, cursorFile);
      if (hitSoundFile)
        zip.folder("hitSound").file(hitSoundFile.name, hitSoundFile);

      const blob = await zip.generateAsync({ type: "blob" });
      saveAs(blob, `${skinName.trim().replace(/\s+/g, "_")}.rhs`);

      let newCount;
      try {
        const res = await fetch("/api/stats", { method: "POST" });
        const data = await res.json();
        newCount = data.skinsCreated;
      } catch {
        /* non-critical */
      }

      setStatus("success");
      setTimeout(() => {
        setStatus("idle");
        if (onSuccess) onSuccess(newCount);
      }, 1500);
    } catch (error) {
      console.error(error);
      setStatus("idle");
    }
  };

  const handleImportRhs = async (e) => {
    e.preventDefault();
    if (!uploadedRhs) return;
    const formData = new FormData();
    formData.append("rhsFile", uploadedRhs);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      alert(`Skin imported! Found ${data.details.totalFiles} files.`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="h-full flex flex-col glass-panel rounded-2xl overflow-hidden">
      <form onSubmit={handleSubmit} className="h-full flex flex-col min-h-0">
        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-4 space-y-4">
          {/* Skin Identity */}
          <section className="settings-section">
            <SectionHeader icon={FileArchive}>Skin Identity</SectionHeader>
            <input
              type="text"
              value={skinName}
              onChange={(e) => setSkinName(e.target.value)}
              placeholder="Name your masterpiece..."
              className="w-full p-2.5 rounded-xl glass-input text-sm font-medium"
              required
            />
          </section>

          {/* Colors + Gameplay side by side */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <section className="settings-section">
              <SectionHeader icon={Palette}>Colors</SectionHeader>
              <div className="space-y-0.5">
                <ColorControl
                  label="Primary"
                  value={settings.primaryColor}
                  onChange={(e) =>
                    updateSetting("primaryColor", e.target.value)
                  }
                />
                <ColorControl
                  label="Secondary"
                  value={settings.secondaryColor}
                  onChange={(e) =>
                    updateSetting("secondaryColor", e.target.value)
                  }
                />
                <ColorControl
                  label="Background"
                  value={settings.backgroundColor}
                  onChange={(e) =>
                    updateSetting("backgroundColor", e.target.value)
                  }
                />
                <ColorControl
                  label="Health Bar"
                  value={settings.healthBarColor}
                  onChange={(e) =>
                    updateSetting("healthBarColor", e.target.value)
                  }
                />
                <ColorControl
                  label="Progress Bar"
                  value={settings.progressBarColor}
                  onChange={(e) =>
                    updateSetting("progressBarColor", e.target.value)
                  }
                />
              </div>
            </section>

            <section className="settings-section">
              <SectionHeader icon={Sliders}>Gameplay</SectionHeader>
              <div className="space-y-3">
                <SliderControl
                  label="Cursor Size"
                  value={settings.cursorSize}
                  display={settings.cursorSize}
                  min={5}
                  max={30}
                  step={1}
                  onChange={(e) =>
                    updateSetting("cursorSize", Number(e.target.value))
                  }
                />
                <SliderControl
                  label="Note Scale"
                  value={settings.approachCircleSize}
                  display={`${settings.approachCircleSize}x`}
                  min={0.5}
                  max={2.5}
                  step={0.1}
                  onChange={(e) =>
                    updateSetting("approachCircleSize", Number(e.target.value))
                  }
                />
                <SliderControl
                  label="Camera FOV"
                  value={settings.cameraFov}
                  display={`${settings.cameraFov}°`}
                  min={50}
                  max={120}
                  step={1}
                  onChange={(e) =>
                    updateSetting("cameraFov", Number(e.target.value))
                  }
                />
                <SliderControl
                  label="Spawn Distance"
                  value={settings.spawnDistance}
                  display={settings.spawnDistance}
                  min={5}
                  max={40}
                  step={1}
                  onChange={(e) =>
                    updateSetting("spawnDistance", Number(e.target.value))
                  }
                />
                <div className="pt-1 border-t border-white/5 space-y-0.5">
                  <ToggleControl
                    label="Spin Camera"
                    checked={settings.spinCamera}
                    onChange={(e) =>
                      updateSetting("spinCamera", e.target.checked)
                    }
                  />
                  <ToggleControl
                    label="Cursor Trail"
                    checked={settings.cursorTrail}
                    onChange={(e) =>
                      updateSetting("cursorTrail", e.target.checked)
                    }
                  />
                  <ToggleControl
                    label="Playfield Grid"
                    checked={settings.playfieldGrid}
                    onChange={(e) =>
                      updateSetting("playfieldGrid", e.target.checked)
                    }
                  />
                </div>
              </div>
            </section>
          </div>

          {/* Audio + Assets side by side */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <section className="settings-section">
              <SectionHeader icon={Volume2}>Game Settings</SectionHeader>
              <div className="space-y-3">
                <SliderControl
                  label="Hit Volume"
                  value={settings.hitVolume}
                  display={`${settings.hitVolume}%`}
                  min={0}
                  max={100}
                  step={1}
                  onChange={(e) =>
                    updateSetting("hitVolume", Number(e.target.value))
                  }
                />
                <SliderControl
                  label="Music Volume"
                  value={settings.musicVolume}
                  display={`${settings.musicVolume}%`}
                  min={0}
                  max={100}
                  step={1}
                  onChange={(e) =>
                    updateSetting("musicVolume", Number(e.target.value))
                  }
                />
                <SliderControl
                  label="Master Volume"
                  value={settings.masterVolume}
                  display={`${settings.masterVolume}%`}
                  min={0}
                  max={100}
                  step={1}
                  onChange={(e) =>
                    updateSetting("masterVolume", Number(e.target.value))
                  }
                />
              </div>
            </section>

            <section className="settings-section">
              <SectionHeader icon={Sparkles}>Assets</SectionHeader>
              <p className="text-[10px] text-[#86868b] mb-3">
                Download assets from the library, then upload them here.
              </p>
              <div className="space-y-3">
                <div className="glass-input p-3 rounded-xl">
                  <div className="flex items-center gap-2 text-[#f5f5f7] text-xs font-medium mb-2">
                    <Crosshair size={13} className="text-[#0071e3]" />
                    Cursor Image
                  </div>
                  {cursorFile && (
                    <p className="text-[10px] text-[#86868b] mb-2 truncate">
                      {cursorFile.name}
                    </p>
                  )}
                  <input
                    type="file"
                    accept="image/png"
                    onChange={(e) => setCursorFile(e.target.files[0])}
                    className="w-full text-[11px] text-[#86868b] file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-[11px] file:bg-white/10 file:text-[#f5f5f7] cursor-pointer"
                  />
                </div>
                <div className="glass-input p-3 rounded-xl">
                  <div className="flex items-center gap-2 text-[#f5f5f7] text-xs font-medium mb-2">
                    <Volume2 size={13} className="text-[#0071e3]" />
                    Hit Sound
                  </div>
                  {hitSoundFile && (
                    <p className="text-[10px] text-[#86868b] mb-2 truncate">
                      {hitSoundFile.name}
                    </p>
                  )}
                  <input
                    type="file"
                    accept="audio/*"
                    onChange={(e) => setHitSoundFile(e.target.files[0])}
                    className="w-full text-[11px] text-[#86868b] file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-[11px] file:bg-white/10 file:text-[#f5f5f7] cursor-pointer"
                  />
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Sticky download */}
        <div className="shrink-0 p-4 border-t border-white/5 bg-[#1c1c1e]/60 backdrop-blur-sm">
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            disabled={status === "loading"}
            className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
              status === "success"
                ? "bg-[#34c759] text-white"
                : "bg-[#0071e3] hover:bg-[#0077ed] text-white"
            }`}
          >
            {status === "loading" ? (
              <span className="flex items-center gap-2">
                <Upload size={16} className="animate-bounce" /> Compiling...
              </span>
            ) : status === "success" ? (
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} /> Skin Generated
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Download size={16} /> Download .rhs
              </span>
            )}
          </motion.button>
        </div>
      </form>
    </div>
  );
}
