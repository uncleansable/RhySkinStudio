import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const cursorsDir = path.join(root, "public/assets/library/cursors");
const soundsDir = path.join(root, "public/assets/library/sounds");

fs.mkdirSync(cursorsDir, { recursive: true });
fs.mkdirSync(soundsDir, { recursive: true });

const cursors = [
  { id: "dot-blue", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="14" fill="#0071e3"/></svg>` },
  { id: "dot-red", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="14" fill="#ff3b30"/></svg>` },
  { id: "dot-green", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="14" fill="#34c759"/></svg>` },
  { id: "dot-purple", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="14" fill="#af52de"/></svg>` },
  { id: "dot-orange", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="14" fill="#ff9500"/></svg>` },
  { id: "ring-cyan", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="18" fill="none" stroke="#5ac8fa" stroke-width="4"/><circle cx="32" cy="32" r="4" fill="#5ac8fa"/></svg>` },
  { id: "ring-pink", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="18" fill="none" stroke="#ff2d55" stroke-width="4"/><circle cx="32" cy="32" r="4" fill="#ff2d55"/></svg>` },
  { id: "crosshair-white", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><line x1="32" y1="8" x2="32" y2="56" stroke="#fff" stroke-width="3"/><line x1="8" y1="32" x2="56" y2="32" stroke="#fff" stroke-width="3"/><circle cx="32" cy="32" r="6" fill="none" stroke="#fff" stroke-width="2"/></svg>` },
  { id: "crosshair-lime", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><line x1="32" y1="8" x2="32" y2="56" stroke="#30d158" stroke-width="3"/><line x1="8" y1="32" x2="56" y2="32" stroke="#30d158" stroke-width="3"/><circle cx="32" cy="32" r="6" fill="none" stroke="#30d158" stroke-width="2"/></svg>` },
  { id: "diamond-gold", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><polygon points="32,6 54,32 32,58 10,32" fill="none" stroke="#ffd60a" stroke-width="3"/><circle cx="32" cy="32" r="5" fill="#ffd60a"/></svg>` },
  { id: "diamond-ice", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><polygon points="32,6 54,32 32,58 10,32" fill="none" stroke="#64d2ff" stroke-width="3"/><circle cx="32" cy="32" r="5" fill="#64d2ff"/></svg>` },
  { id: "star-yellow", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><polygon points="32,4 38,24 60,24 42,36 48,58 32,44 16,58 22,36 4,24 26,24" fill="#ffcc00"/></svg>` },
  { id: "star-magenta", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><polygon points="32,4 38,24 60,24 42,36 48,58 32,44 16,58 22,36 4,24 26,24" fill="#ff375f"/></svg>` },
  { id: "triangle-teal", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><polygon points="32,8 54,52 10,52" fill="none" stroke="#40c8e0" stroke-width="3"/><circle cx="32" cy="36" r="4" fill="#40c8e0"/></svg>` },
  { id: "square-violet", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect x="14" y="14" width="36" height="36" rx="4" fill="none" stroke="#bf5af2" stroke-width="3"/><circle cx="32" cy="32" r="5" fill="#bf5af2"/></svg>` },
  { id: "hex-neon", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><polygon points="32,6 52,18 52,46 32,58 12,46 12,18" fill="none" stroke="#39ff14" stroke-width="3"/><circle cx="32" cy="32" r="5" fill="#39ff14"/></svg>` },
  { id: "arrow-red", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><polygon points="32,6 44,28 36,28 36,58 28,58 28,28 20,28" fill="#ff453a"/></svg>` },
  { id: "bolt-white", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><polygon points="36,4 18,34 30,34 26,60 48,26 34,26" fill="#f5f5f7"/></svg>` },
  { id: "heart-pink", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><path d="M32 54 C32 54 8 36 8 22 C8 14 14 8 22 8 C26 8 30 10 32 14 C34 10 38 8 42 8 C50 8 56 14 56 22 C56 36 32 54 32 54Z" fill="#ff6482"/></svg>` },
  { id: "moon-indigo", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><path d="M40 10 A22 22 0 1 0 54 40 A16 16 0 1 1 40 10Z" fill="#5e5ce6"/></svg>` },
  { id: "sun-orange", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="12" fill="#ff9f0a"/><g stroke="#ff9f0a" stroke-width="3" stroke-linecap="round"><line x1="32" y1="6" x2="32" y2="14"/><line x1="32" y1="50" x2="32" y2="58"/><line x1="6" y1="32" x2="14" y2="32"/><line x1="50" y1="32" x2="58" y2="32"/><line x1="13" y1="13" x2="19" y2="19"/><line x1="45" y1="45" x2="51" y2="51"/><line x1="45" y1="19" x2="51" y2="13"/><line x1="13" y1="51" x2="19" y2="45"/></g></svg>` },
  { id: "skull-white", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><ellipse cx="32" cy="28" rx="20" ry="18" fill="#f5f5f7"/><rect x="20" y="42" width="24" height="8" rx="2" fill="#f5f5f7"/><circle cx="24" cy="26" r="5" fill="#000"/><circle cx="40" cy="26" r="5" fill="#000"/></svg>` },
  { id: "flame", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><path d="M32 6 C32 6 44 20 44 34 C44 44 38 52 32 52 C26 52 20 44 20 34 C20 24 32 6 32 6Z" fill="#ff6723"/><ellipse cx="32" cy="38" rx="6" ry="10" fill="#ffd60a"/></svg>` },
  { id: "target", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="none" stroke="#ff3b30" stroke-width="2"/><circle cx="32" cy="32" r="16" fill="none" stroke="#ff3b30" stroke-width="2"/><circle cx="32" cy="32" r="8" fill="none" stroke="#ff3b30" stroke-width="2"/><circle cx="32" cy="32" r="3" fill="#ff3b30"/></svg>` },
];

for (const cursor of cursors) {
  fs.writeFileSync(path.join(cursorsDir, `${cursor.id}.svg`), cursor.svg);
}

function createWav(frequency, durationSec, type = "sine", volume = 0.45) {
  const sampleRate = 44100;
  const numSamples = Math.floor(sampleRate * durationSec);
  const dataSize = numSamples * 2;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const envelope = Math.exp(-t * (type === "click" ? 20 : 10));
    let sample = 0;
    if (type === "sine") sample = Math.sin(2 * Math.PI * frequency * t);
    else if (type === "square") sample = Math.sin(2 * Math.PI * frequency * t) > 0 ? 1 : -1;
    else if (type === "click") sample = (Math.random() * 2 - 1) * Math.exp(-t * 40);
    else if (type === "chirp") sample = Math.sin(2 * Math.PI * (frequency + t * 800) * t);
    else if (type === "dual") sample = Math.sin(2 * Math.PI * frequency * t) * 0.6 + Math.sin(2 * Math.PI * frequency * 1.5 * t) * 0.4;

    const val = Math.max(-1, Math.min(1, sample * envelope * volume));
    buffer.writeInt16LE(Math.floor(val * 32767), 44 + i * 2);
  }

  return buffer;
}

const sounds = [
  { id: "tick-soft", freq: 880, dur: 0.08, type: "sine" },
  { id: "tick-sharp", freq: 1200, dur: 0.05, type: "square" },
  { id: "pop-bright", freq: 660, dur: 0.1, type: "sine" },
  { id: "pop-deep", freq: 220, dur: 0.12, type: "sine" },
  { id: "click-digital", freq: 0, dur: 0.04, type: "click" },
  { id: "chirp-up", freq: 400, dur: 0.1, type: "chirp" },
  { id: "bell-high", freq: 1046, dur: 0.25, type: "sine" },
  { id: "bell-mid", freq: 784, dur: 0.25, type: "sine" },
  { id: "bell-low", freq: 523, dur: 0.3, type: "sine" },
  { id: "laser", freq: 900, dur: 0.08, type: "chirp" },
  { id: "coin", freq: 988, dur: 0.15, type: "dual" },
  { id: "thud", freq: 150, dur: 0.15, type: "square" },
  { id: "snap", freq: 0, dur: 0.03, type: "click" },
  { id: "ping", freq: 1400, dur: 0.12, type: "sine" },
  { id: "boop", freq: 440, dur: 0.09, type: "sine" },
  { id: "zap", freq: 750, dur: 0.06, type: "square" },
  { id: "bubble", freq: 550, dur: 0.14, type: "dual" },
  { id: "wood", freq: 320, dur: 0.1, type: "square" },
  { id: "glass", freq: 1760, dur: 0.2, type: "sine" },
  { id: "retro", freq: 600, dur: 0.07, type: "square" },
];

for (const sound of sounds) {
  const wav = createWav(sound.freq, sound.dur, sound.type);
  fs.writeFileSync(path.join(soundsDir, `${sound.id}.wav`), wav);
}

console.log(`Generated ${cursors.length} cursors and ${sounds.length} sounds.`);
