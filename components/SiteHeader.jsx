"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  MessageSquare,
  Mail,
  ChevronDown,
  Send,
  CheckCircle2,
  Users,
  X,
  ExternalLink,
  Library,
  Wand2,
} from "lucide-react";

function DiscordIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

function NavDropdown({ label, icon: Icon, isOpen, onToggle, children }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onToggle(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen, onToggle]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => onToggle(!isOpen)}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
          isOpen ? "bg-[#2c2c2e] text-white" : "text-[#a1a1a6] hover:text-white hover:bg-[#2c2c2e]"
        }`}
      >
        <Icon size={15} />
        {label}
        <ChevronDown size={14} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-2 z-50 min-w-[280px] site-dropdown rounded-xl overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function SiteHeader({ skinsCreated, onHome, feedbackModalOpen, onFeedbackModalChange }) {
  const pathname = usePathname();
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [internalModal, setInternalModal] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [sending, setSending] = useState(false);

  const feedbackModal = feedbackModalOpen !== undefined ? feedbackModalOpen : internalModal;
  const setFeedbackModal = onFeedbackModalChange || setInternalModal;

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    setSending(true);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feedback }),
      });
      if (!res.ok) {
        const data = await res.json();
        alert(data.error || "Failed to send feedback.");
        return;
      }
      setFeedbackSent(true);
      setFeedback("");
      setTimeout(() => {
        setFeedbackSent(false);
        setFeedbackModal(false);
        setFeedbackOpen(false);
      }, 2000);
    } catch {
      alert("Failed to send feedback. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const contactLinks = [
    {
      label: "Uncleansable Community Discord",
      desc: "Join the discord for updates notifications",
      href: "https://discord.gg/zGeuaNThZZ",
      icon: DiscordIcon,
      external: true,
    },
    {
      label: "Discord Community",
      desc: "Join the Rhythia community",
      href: "https://discord.com/invite/rhythiagame",
      icon: DiscordIcon,
      external: true,
    },
    {
      label: "Rhythia on Steam",
      desc: "Get the game",
      href: "https://store.steampowered.com/app/2073250/Rhythia/",
      icon: ExternalLink,
      external: true,
    },
        {
      label: "Rhythia Website",
      desc: "The official Rhythia Website",
      href: "https://www.rhythia.com/",
      icon: ExternalLink,
      external: true,
    },
  ];

  return (
    <>
      <header className="site-bar shrink-0 z-40 border-b">
        <div className="flex items-center justify-between gap-4 px-4 lg:px-6 h-14">
          {/* Logo */}
          <Link
            href="/"
            onClick={onHome}
            className="flex items-center gap-2.5 min-w-0 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0071e3] to-[#005bb5] flex items-center justify-center shrink-0 shadow-lg shadow-[#0071e3]/20">
              <Sparkles size={15} className="text-white" />
            </div>
            <div className="min-w-0 text-left hidden sm:block">
              <p className="text-sm font-semibold text-[#f5f5f7] tracking-tight leading-tight truncate">Rhythia Skin Studio</p>
              <p className="text-[10px] text-[#a1a1a6] leading-tight">Everyone should be able to do whatever they want.</p>
            </div>
          </Link>

          {/* Nav */}
          <nav className="flex items-center gap-1">
            <Link
              href="/"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                pathname === "/"
                  ? "bg-[#2c2c2e] text-white"
                  : "text-[#a1a1a6] hover:text-white hover:bg-[#2c2c2e]"
              }`}
            >
              <Wand2 size={15} />
              <span className="hidden sm:inline">Studio</span>
            </Link>

            <Link
              href="/library"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                pathname === "/library"
                  ? "bg-[#2c2c2e] text-white"
                  : "text-[#a1a1a6] hover:text-white hover:bg-[#2c2c2e]"
              }`}
            >
              <Library size={15} />
              <span className="hidden sm:inline">Library</span>
            </Link>
            <NavDropdown
              label="Feedback"
              icon={MessageSquare}
              isOpen={feedbackOpen}
              onToggle={(v) => {
                setFeedbackOpen(v);
                if (v) setContactOpen(false);
              }}
            >
              <div className="p-4">
                <p className="text-sm font-medium text-[#f5f5f7] mb-1">Send Feedback</p>
                <p className="text-xs text-[#86868b] mb-3">Report bugs or share ideas to improve the studio.</p>
                <button
                  type="button"
                  onClick={() => {
                    setFeedbackModal(true);
                    setFeedbackOpen(false);
                  }}
                  className="w-full py-2 px-3 bg-[#0071e3] hover:bg-[#0077ed] text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <Send size={14} />
                  Open feedback form
                </button>
              </div>
            </NavDropdown>

            <NavDropdown
              label="Contact"
              icon={Mail}
              isOpen={contactOpen}
              onToggle={(v) => {
                setContactOpen(v);
                if (v) setFeedbackOpen(false);
              }}
            >
              <div className="p-2">
                {contactLinks.map(({ label, desc, href, icon: LinkIcon, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    onClick={() => setContactOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#0071e3] group-hover:bg-[#0071e3]/10 transition-colors shrink-0">
                      <LinkIcon size={15} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#f5f5f7]">{label}</p>
                      <p className="text-[11px] text-[#86868b] truncate">{desc}</p>
                    </div>
                    {external && <ExternalLink size={12} className="text-[#86868b] shrink-0 ml-auto" />}
                  </a>
                ))}
              </div>
            </NavDropdown>
          </nav>

          {/* Stats */}
          {skinsCreated !== null && (
            <div className="hidden md:flex items-center gap-2 text-xs text-[#a1a1a6] bg-[#1c1c1e] px-3 py-1.5 rounded-lg border border-white/10 shrink-0">
              <Users size={13} className="text-[#0071e3]" />
              <span>
                <span className="text-[#f5f5f7] font-semibold tabular-nums">{skinsCreated.toLocaleString()}</span>
                {" "}skins
              </span>
            </div>
          )}
        </div>
      </header>

      {/* Feedback modal */}
      <AnimatePresence>
        {feedbackModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setFeedbackModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="glass-panel rounded-2xl w-full max-w-md p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <MessageSquare size={18} className="text-[#0071e3]" />
                  <h2 className="text-lg font-semibold">Send Feedback</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setFeedbackModal(false)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-[#86868b] hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleFeedbackSubmit} className="flex flex-col gap-4">
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Found a bug? Have an idea? Let us know..."
                  className="w-full p-3 rounded-xl glass-input text-sm min-h-[120px] resize-none"
                  required
                  autoFocus
                />
                <button
                  type="submit"
                  disabled={sending || feedbackSent}
                  className="self-end px-5 py-2.5 bg-[#0071e3] hover:bg-[#0077ed] disabled:opacity-60 text-white rounded-xl text-sm font-medium transition-all flex items-center gap-2"
                >
                  {feedbackSent ? (
                    <>
                      <CheckCircle2 size={16} /> Sent!
                    </>
                  ) : sending ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send size={16} /> Submit
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
