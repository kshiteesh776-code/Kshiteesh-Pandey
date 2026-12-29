"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, PenTool, Code2, Shield, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface IdentityModalProps {
  open: boolean;
  onClose: () => void;
}

export function IdentityModal({ open, onClose }: IdentityModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[210] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            className="relative z-10 w-full max-w-lg rounded-[28px] bg-[#0E0E0E] text-white p-6 sm:p-8 shadow-2xl border border-white/10"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <button
              onClick={onClose}
              className="absolute right-5 top-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-[#0E0E0E] transition-colors grid place-items-center"
              aria-label="Close digital identity card"
            >
              <X size={16} />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="w-40 h-40 rounded-full overflow-hidden ring-2 ring-[#2F55FF]/60 shadow-[0_0_50px_-10px_rgba(47,85,255,0.6)]">
                <img
                  src={PROFILE.avatar}
                  alt="Kshiteesh Pandey developer avatar"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="mono text-[#8CA2FF] mt-5">
                Digital alter ego · Design & code
              </span>
              <h3 className="text-2xl font-medium tracking-[-0.04em] mt-1.5">
                {PROFILE.name}
              </h3>
              <p className="text-sm text-white/70 mt-2 max-w-sm leading-relaxed">
                My illustrated alter ego, from my developer and cybersecurity days. Today it stands for the three things behind every interface I design: user experience, front-end code and security.
              </p>

              <div className="grid grid-cols-3 gap-2.5 w-full mt-6">
                <div className="rounded-2xl bg-white/5 border border-white/10 p-3 flex flex-col items-center gap-1.5">
                  <Code2 size={18} className="text-[#8CA2FF]" />
                  <span className="text-xs font-medium">UI/UX</span>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-3 flex flex-col items-center gap-1.5">
                  <PenTool size={18} className="text-[#FF9900]" />
                  <span className="text-xs font-medium">Front end</span>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-3 flex flex-col items-center gap-1.5">
                  <Shield size={18} className="text-[#3DDC84]" />
                  <span className="text-xs font-medium">Security</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface CopyToastProps {
  visible: boolean;
  label: string;
}

export function CopyToast({ visible, label }: CopyToastProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[250] flex items-center gap-2 rounded-full bg-[#0E0E0E] text-white px-4 py-2.5 text-xs font-medium shadow-xl"
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.96 }}
        >
          <Check size={14} className="text-[#3DDC84]" />
          {label}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
