"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SkinBuilder from "@/components/SkinBuilder";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { CheckCircle2, Star, RotateCcw } from "lucide-react";

export default function Home() {
  const [settings, setSettings] = useState({
    primaryColor: "#0071e3",
    secondaryColor: "#bf4800",
    backgroundColor: "#000000",
    cursorSize: 15,
    approachCircleSize: 1.2,
    hitVolume: 50,
    musicVolume: 100,
    masterVolume: 100,
    healthBarColor: "#34c759",
    progressBarColor: "#0071e3",
    cursorTrail: true,
    approachRate: 30,
    spawnDistance: 18,
    cameraFov: 70,
    spinCamera: false,
    playfieldGrid: false,
  });

  const [cursorFile, setCursorFile] = useState(null);
  const [hitSoundFile, setHitSoundFile] = useState(null);
  const [isSuccessPage, setIsSuccessPage] = useState(false);
  const [skinsCreated, setSkinsCreated] = useState(null);
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);

  useEffect(() => {
    fetch("/api/stats")
      .then((res) => res.json())
      .then((data) => setSkinsCreated(data.skinsCreated ?? 0))
      .catch(() => setSkinsCreated(0));
  }, []);

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSkinCreated = (newCount) => {
    if (typeof newCount === "number") setSkinsCreated(newCount);
    setIsSuccessPage(true);
  };

  const goHome = () => setIsSuccessPage(false);

  return (
    <div className="h-screen flex flex-col bg-black text-[#f5f5f7] lg:overflow-hidden overflow-y-auto">
      <SiteHeader
        skinsCreated={skinsCreated}
        onHome={goHome}
        feedbackModalOpen={feedbackModalOpen}
        onFeedbackModalChange={setFeedbackModalOpen}
      />

      <main className="flex-1 min-h-0 flex flex-col">
        <AnimatePresence mode="wait" initial={false}>
          {!isSuccessPage ? (
            <motion.div
              key="builder"
              initial={false}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex-1 min-h-0 lg:overflow-hidden"
            >
              <div className="h-full min-h-0 p-3 lg:p-4 overflow-hidden max-w-3xl mx-auto w-full">
                <SkinBuilder
                  settings={settings}
                  updateSetting={updateSetting}
                  cursorFile={cursorFile}
                  setCursorFile={setCursorFile}
                  hitSoundFile={hitSoundFile}
                  setHitSoundFile={setHitSoundFile}
                  onSuccess={handleSkinCreated}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="flex-1 overflow-y-auto flex flex-col items-center justify-center gap-8 p-6 w-full max-w-2xl mx-auto"
            >
              <div className="glass-panel p-10 rounded-3xl w-full flex flex-col items-center gap-6 text-center border-[#34c759]/20">
                <div className="w-20 h-20 bg-[#34c759]/10 rounded-full flex items-center justify-center text-[#34c759] mb-2">
                  <CheckCircle2 size={40} />
                </div>
                <h2 className="text-3xl font-semibold tracking-tight">Download Started</h2>
                <p className="text-[#86868b] text-lg">
                  Your .rhs file has been generated and downloaded to your device. Drag and drop it into Rhythia to start playing!
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                <button
                  onClick={() => setFeedbackModalOpen(true)}
                  className="glass-panel p-6 rounded-3xl flex flex-col items-center justify-center gap-3 hover:bg-white/5 transition-all group md:col-span-2"
                >
                  <span className="font-medium text-[#f5f5f7]">Share your feedback about the studio</span>
                  <span className="text-sm text-[#86868b]">Help us improve Rhythia Skin Studio</span>
                </button>

                <button
                  onClick={() => alert("This option is currently under construction, sorry!")}
                  className="glass-panel p-6 rounded-3xl flex flex-col items-center justify-center gap-3 hover:bg-white/5 transition-all group"
                >
                  <div className="w-12 h-12 bg-[#ff9f0a]/10 rounded-full flex items-center justify-center text-[#ff9f0a] group-hover:scale-110 transition-transform">
                    <Star size={24} />
                  </div>
                  <span className="font-medium text-[#f5f5f7]">Rate this site</span>
                </button>

                <button
                  onClick={goHome}
                  className="glass-panel p-6 rounded-3xl flex flex-col items-center justify-center gap-3 hover:bg-white/5 transition-all group border border-white/5"
                >
                  <div className="w-12 h-12 bg-[#f5f5f7]/10 rounded-full flex items-center justify-center text-[#f5f5f7] group-hover:-rotate-90 transition-transform">
                    <RotateCcw size={24} />
                  </div>
                  <span className="font-medium text-[#f5f5f7]">Create another skin</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <SiteFooter onHome={goHome} onFeedback={() => setFeedbackModalOpen(true)} />
    </div>
  );
}
