"use client";
import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Image,
  Palette,
  Crosshair,
  Volume2,
  Play,
  Library,
  X,
  Download,
  Sparkles,
  Square,
} from "lucide-react";
import { ASSET_CATEGORIES, ASSET_LIBRARY, getTotalAssetCount } from "@/lib/assetLibrary";
import {
  playSoundPreview,
  downloadBackgroundAsset,
  downloadPaletteAsset,
  downloadCursorAsset,
  downloadTrailAsset,
  downloadBorderAsset,
  downloadSoundAsset,
} from "@/lib/assetUtils";

const CATEGORY_ICONS = {
  image: Image,
  palette: Palette,
  crosshair: Crosshair,
  volume: Volume2,
  sparkles: Sparkles,
  square: Square,
};

const IMAGE_CATEGORIES = new Set(["backgrounds", "cursors", "trails", "borders"]);
const VIDEO_EXTENSIONS = new Set(["mp4", "webm", "ogg", "mov"]);

function isVideoAsset(asset) {
  const extension = asset.file.split(".").pop()?.toLowerCase();
  return VIDEO_EXTENSIONS.has(extension);
}

export default function AssetLibrary() {
  const [category, setCategory] = useState("backgrounds");
  const [search, setSearch] = useState("");
  const [loadingId, setLoadingId] = useState(null);
  const [playingId, setPlayingId] = useState(null);
  const [preview, setPreview] = useState(null);
  const audioRef = useRef(null);

  const assets = ASSET_LIBRARY[category] ?? [];
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return assets;
    return assets.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.skin?.toLowerCase().includes(q) ||
        a.tags?.some((t) => t.toLowerCase().includes(q))
    );
  }, [assets, search]);

  const handlePlaySound = (asset, e) => {
    e.stopPropagation();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    const url = `/assets/library/sounds/${asset.file}`;
    audioRef.current = playSoundPreview(url);
    setPlayingId(asset.id);
    audioRef.current.onended = () => setPlayingId(null);
  };

  const downloadAsset = async (asset) => {
    setLoadingId(asset.id);
    try {
      if (category === "backgrounds") await downloadBackgroundAsset(asset);
      else if (category === "palettes") downloadPaletteAsset(asset);
      else if (category === "cursors") await downloadCursorAsset(asset);
      else if (category === "trails") await downloadTrailAsset(asset);
      else if (category === "borders") await downloadBorderAsset(asset);
      else if (category === "sounds") await downloadSoundAsset(asset);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="h-full flex flex-col glass-panel rounded-2xl overflow-hidden">
      <div className="shrink-0 px-4 py-3 border-b border-white/5">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-xs font-medium text-[#f5f5f7] flex items-center gap-1.5">
            <Library size={14} className="text-[#86868b]" />
            Asset Library
          </span>
          <span className="text-[10px] bg-[#1c1c1e] px-2 py-1 rounded-full text-[#0071e3] font-medium border border-white/5">
            {getTotalAssetCount()} assets
          </span>
        </div>
        <p className="text-[10px] text-[#86868b] mb-3">
          Assets extracted from 63 community skins. Download to use in the studio.
        </p>

        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#86868b]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assets..."
            className="w-full pl-9 pr-8 py-2 rounded-xl glass-input text-xs"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#86868b] hover:text-white"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="shrink-0 flex gap-1 px-3 py-2 border-b border-white/5 overflow-x-auto">
        {ASSET_CATEGORIES.map((cat) => {
          const Icon = CATEGORY_ICONS[cat.icon];
          const count = ASSET_LIBRARY[cat.id].length;
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium whitespace-nowrap transition-all shrink-0 ${
                active
                  ? "bg-[#0071e3] text-white"
                  : "text-[#86868b] hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon size={12} />
              {cat.label}
              <span className={`text-[9px] ${active ? "text-white/70" : "text-[#48484a]"}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto p-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${category}-${search}`}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2"
          >
            {filtered.length === 0 ? (
              <p className="col-span-full text-center text-[#86868b] text-xs py-8">
                No assets match your search.
              </p>
            ) : (
              filtered.map((asset) => (
                <AssetCard
                  key={asset.id}
                  asset={asset}
                  category={category}
                  loading={loadingId === asset.id}
                  playing={playingId === asset.id}
                  onDownload={() => downloadAsset(asset)}
                  onPlaySound={(e) => handlePlaySound(asset, e)}
                  onPreview={
                    IMAGE_CATEGORIES.has(category)
                      ? () => setPreview({ asset, category })
                      : undefined
                  }
                />
              ))
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <ImagePreviewModal preview={preview} onClose={() => setPreview(null)} />
    </div>
  );
}

function ImagePreviewModal({ preview, onClose }) {
  useEffect(() => {
    if (!preview) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview, onClose]);

  return (
    <AnimatePresence>
      {preview && (
        <motion.div
          key="preview-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.2 }}
            className="glass-panel rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#f5f5f7] truncate">{preview.asset.name}</p>
                {preview.asset.skin && (
                  <p className="text-[11px] text-[#86868b] truncate">{preview.asset.skin}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-white/10 text-[#86868b] hover:text-white transition-colors shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            <div
              className={`relative bg-[#0a0a0a] flex items-center justify-center ${
                preview.category === "backgrounds"
                  ? "min-h-[280px] max-h-[60vh]"
                  : "min-h-[220px] max-h-[50vh] p-8"
              }`}
            >
              {isVideoAsset(preview.asset) ? (
                <video
                  src={`/assets/library/${preview.category}/${preview.asset.file}`}
                  className="w-full h-full max-h-[60vh] object-contain"
                  controls
                  muted
                  playsInline
                  preload="metadata"
                />
              ) : (
                <img
                  src={`/assets/library/${preview.category}/${preview.asset.file}`}
                  alt={preview.asset.name}
                  className={
                    preview.category === "backgrounds"
                      ? "w-full h-full max-h-[60vh] object-contain"
                      : "max-w-full max-h-[45vh] object-contain"
                  }
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function AssetCard({ asset, category, loading, playing, onDownload, onPlaySound, onPreview }) {
  const mediaSrc = IMAGE_CATEGORIES.has(category)
    ? `/assets/library/${category}/${asset.file}`
    : null;
  const isVideo = mediaSrc && isVideoAsset(asset);

  return (
    <div className="group relative flex flex-col rounded-xl border border-white/8 hover:border-white/15 bg-white/[0.02] overflow-hidden transition-all">
      <div
        className={`aspect-square w-full relative overflow-hidden bg-[#1c1c1e] ${
          mediaSrc ? "cursor-zoom-in" : ""
        }`}
        onClick={mediaSrc ? onPreview : undefined}
        onKeyDown={
          mediaSrc
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onPreview?.();
                }
              }
            : undefined
        }
        role={mediaSrc ? "button" : undefined}
        tabIndex={mediaSrc ? 0 : undefined}
      >
        {mediaSrc && category === "backgrounds" && isVideo && (
          <video
            src={mediaSrc}
            className="absolute inset-0 w-full h-full object-cover"
            muted
            playsInline
            preload="metadata"
          />
        )}

        {mediaSrc && category === "backgrounds" && !isVideo && (
          <img
            src={mediaSrc}
            alt={asset.name}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        )}

        {mediaSrc && category !== "backgrounds" && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#0a0a0a] p-2">
            <img
              src={mediaSrc}
              alt={asset.name}
              className="max-w-full max-h-full object-contain"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </div>
        )}

        {category === "palettes" && (
          <div className="absolute inset-0 flex">
            {Object.values(asset.colors).slice(0, 5).map((color, i) => (
              <div key={i} className="flex-1" style={{ background: color }} />
            ))}
          </div>
        )}

        {category === "sounds" && (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#1c1c1e] to-[#0a0a0a]">
            <button
              type="button"
              onClick={onPlaySound}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                playing
                  ? "bg-[#0071e3] text-white"
                  : "bg-white/10 text-[#f5f5f7] group-hover:bg-white/20"
              }`}
            >
              <Play size={16} className={playing ? "" : "ml-0.5"} />
            </button>
          </div>
        )}

        {loading && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          </div>
        )}
      </div>

      <div className="px-2 py-2 border-t border-white/5 flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-medium text-[#f5f5f7] truncate">{asset.name}</p>
          <p className="text-[9px] text-[#86868b] truncate">
            {asset.skin || asset.tags?.[0] || ""}
          </p>
        </div>
        <button
          type="button"
          onClick={onDownload}
          disabled={loading}
          title="Download"
          className="shrink-0 w-7 h-7 rounded-lg bg-[#0071e3]/15 hover:bg-[#0071e3] text-[#0071e3] hover:text-white flex items-center justify-center transition-all disabled:opacity-50"
        >
          <Download size={13} />
        </button>
      </div>
    </div>
  );
}
