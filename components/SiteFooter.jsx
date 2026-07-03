"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, MessageSquare, Mail, Scale, FileText, X } from "lucide-react";

function LicenseModal({ open, onClose }) {
  const year = new Date().getFullYear();
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="bg-[#1c1c1e] border border-white/10 rounded-2xl w-full max-w-lg max-h-[85vh] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <FileText size={18} className="text-[#0071e3]" />
                <h2 className="text-lg font-semibold text-[#f5f5f7]">MIT License</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-white/10 text-[#86868b] hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="px-6 py-4 overflow-y-auto space-y-3 text-xs leading-relaxed text-[#86868b]">
              <p>
                <strong className="text-[#f5f5f7] font-medium">MIT License</strong>
              </p>

              <p>
                Copyright © {year}{" "}
                <strong className="text-[#f5f5f7] font-medium">Rhythia Skin Studio</strong>
              </p>

              <p>
                Permission is hereby granted, free of charge, to any person obtaining a copy of this software
                and associated documentation files (the &quot;Software&quot;), to deal in the Software without
                restriction, including without limitation the rights to use, copy, modify, merge, publish,
                distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the
                Software is furnished to do so, subject to the following conditions:
              </p>

              <p>
                The above copyright notice and this permission notice shall be included in all copies or
                substantial portions of the Software.
              </p>

              <p className="text-[#f5f5f7] font-medium uppercase tracking-wide">
                THE SOFTWARE IS PROVIDED &quot;AS IS&quot;
              </p>

              <p>
                WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
                OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL
                THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
                IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
                SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
              </p>

              <p className="text-[#6e6e73] pt-1 border-t border-white/5">
                Open-source project · MIT License · Free to use, modify and distribute.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function LegalModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="bg-[#1c1c1e] border border-white/10 rounded-2xl w-full max-w-lg max-h-[85vh] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <Scale size={18} className="text-[#0071e3]" />
                <h2 className="text-lg font-semibold text-[#f5f5f7]">Legal Mentions</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-white/10 text-[#86868b] hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="px-6 py-4 overflow-y-auto space-y-3 text-xs leading-relaxed text-[#86868b]">
              <p>
                <strong className="text-[#f5f5f7] font-medium">Rhythia Skin Studio</strong> is an{" "}
                <strong className="text-[#f5f5f7] font-medium">unofficial</strong> fan-made tool. This website
                is <strong className="text-[#f5f5f7] font-medium">not</strong> the official Rhythia website, and
                its operator is <strong className="text-[#f5f5f7] font-medium">not the creator</strong> of the
                Rhythia game nor affiliated with its developers or publishers.
              </p>

              <p>
                Rhythia and all related names, logos, trademarks, and assets are the property of their
                respective owners. No endorsement, association, or sponsorship by the creators of Rhythia is
                implied or intended.
              </p>

              <p>
                This service is provided &quot;as is&quot; for informational and community purposes only. Skins
                are generated locally in your browser; we do not guarantee compatibility with all game
                versions. Use at your own risk.
              </p>

              <p>
                Imported or downloaded files remain your responsibility. Do not share content you do not have
                the rights to. For official game-related inquiries, please contact the creators of Rhythia.
              </p>

              <p className="text-[#6e6e73] pt-1 border-t border-white/5">
                Fan project · Not affiliated with Rhythia Game · All trademarks belong to their respective
                owners.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function SiteFooter({ onFeedback, onHome, onContact }) {
  const year = new Date().getFullYear();
  const [legalOpen, setLegalOpen] = useState(false);
  const [licenseOpen, setLicenseOpen] = useState(false);

  const linkClass =
    "px-3 py-1.5 rounded-lg text-xs font-medium text-[#a1a1a6] hover:text-white hover:bg-[#2c2c2e] transition-colors";

  return (
    <>
      <footer className="site-bar shrink-0 border-t">
        <div className="px-4 lg:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap text-xs text-[#a1a1a6]">
            <Sparkles size={13} className="text-[#0071e3] shrink-0" />
            <span>© {year} Rhythia Skin Studio</span>
            <span className="text-white/20 hidden sm:inline">·</span>
            <span className="text-[#6e6e73]">Not affiliated with Rhythia Game</span>
          </div>

          <div className="flex items-center gap-1 flex-wrap justify-center shrink-0">
            <button type="button" onClick={onHome} className={linkClass}>
              Studio
            </button>
            <button type="button" onClick={onFeedback} className={`flex items-center gap-1.5 ${linkClass}`}>
              <MessageSquare size={12} />
              Feedback
            </button>
            <Link href="/contact" className={`flex items-center gap-1.5 ${linkClass}`}>
              <Mail size={12} />
              Contact
            </Link>
            <Link href="/privacy" className={`flex items-center gap-1.5 ${linkClass}`}>
              <Scale size={12} />
              Privacy
            </Link>
            <button
              type="button"
              onClick={() => setLegalOpen(true)}
              className={`flex items-center gap-1.5 ${linkClass}`}
            >
              <Scale size={12} />
              Legal Mentions
            </button>
            <button
              type="button"
              onClick={() => setLicenseOpen(true)}
              className={`flex items-center gap-1.5 ${linkClass}`}
            >
              <FileText size={12} />
              MIT License
            </button>
          </div>
        </div>
      </footer>

      <LegalModal open={legalOpen} onClose={() => setLegalOpen(false)} />
      <LicenseModal open={licenseOpen} onClose={() => setLicenseOpen(false)} />
    </>
  );
}
