"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Github, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { PROFILE } from "@/data/portfolio";
import { ProjectMockup } from "@/components/Projects/ProjectMockup";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          aria-modal="true"
          role="dialog"
        >
          <motion.div
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-white text-[#0E0E0E] shadow-2xl border border-[#E3E1DB]"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.34, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-white/90 backdrop-blur-md border-b border-[#ECEAE5]">
              <div className="flex items-center gap-3">
                <span className="mono text-[#6B6B6B]">
                  {project.index} · {project.category}
                </span>
                <span className="inline-flex items-center rounded-full bg-[#F4F2EE] px-2.5 py-0.5 text-[11px] font-medium text-[#444]">
                  {project.status}
                </span>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-[#F4F2EE] hover:bg-[#0E0E0E] hover:text-white transition-colors grid place-items-center"
                aria-label="Close case study"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-7">
              <div className="relative h-64 sm:h-72 w-full rounded-[22px] overflow-hidden bg-[#0E0E0E]">
                <ProjectMockup kind={project.mockup} />
                <div className="absolute right-4 top-4 rounded-xl bg-white/95 px-3.5 py-2 text-[#111] shadow-lg">
                  <div className="text-xl font-semibold leading-none tracking-tight">
                    {project.metric}
                  </div>
                  <div className="text-[11px] text-[#6B6B6B] mt-0.5">
                    {project.metricLabel}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B6B6B] mb-2">
                  <span>{project.platform}</span>
                  <span>·</span>
                  <span>{project.year}</span>
                  <span>·</span>
                  <span>{project.role}</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-medium tracking-[-0.045em] leading-tight">
                  {project.title}
                </h3>
                <p className="mt-3 text-[#4A4A4A] text-[15.5px] leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {project.outcomes.length > 0 && (<div className="grid sm:grid-cols-3 gap-3">
                {project.outcomes.map((o) => (
                  <div
                    key={o.label}
                    className="rounded-2xl bg-[#F6F5F1] border border-[#E8E6E0] p-4"
                  >
                    <div className="text-2xl font-medium tracking-[-0.04em] text-[#0E0E0E]">
                      {o.value}
                    </div>
                    <div className="text-xs text-[#6B6B6B] mt-1">{o.label}</div>
                  </div>
                ))}
              </div>)}

              {project.challenge && (<div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="mono text-[#8C8C8C] mb-2">The problem</h4>
                  <p className="text-sm text-[#3A3A3A] leading-relaxed">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="mono text-[#8C8C8C] mb-2">My design approach</h4>
                  <p className="text-sm text-[#3A3A3A] leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>)}

              {project.securityNotes.length > 0 && (<div className="rounded-2xl bg-[#0E0E0E] text-white p-5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#9FE0B4] mb-3">
                  <CheckCircle2 size={15} />
                  <span className="mono">Key design decisions</span>
                </div>
                <ul className="space-y-2">
                  {project.securityNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2.5 text-sm text-white/85">
                      <CheckCircle2 size={15} className="shrink-0 mt-0.5 text-[#3DDC84]" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>)}

              {project.stack.length > 0 && (<div>
                <h4 className="mono text-[#8C8C8C] mb-2.5">Skills used</h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#E3E1DB] bg-[#F6F5F1] px-3 py-1 text-xs font-medium text-[#222]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>)}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#ECEAE5]">
                <div className="flex items-center gap-3">
                  <img
                    src={PROFILE.photo}
                    alt={PROFILE.name}
                    className="w-10 h-10 rounded-full object-cover object-top border border-[#E3E1DB]"
                  />
                  <div>
                    <div className="text-sm font-medium">{PROFILE.name}</div>
                    <div className="text-xs text-[#6B6B6B]">
                      UI/UX design · Front end
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  {project.repoUrl && (<a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-pill outline !py-2.5 !px-4 !text-xs"
                  >
                    <Github size={14} /> Source
                  </a>)}
                  {project.liveUrl ? (<a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-pill dark !py-2.5 !px-4 !text-xs"
                  >
                    Visit site <ArrowUpRight size={14} />
                  </a>) : (<a href="#contact" onClick={onClose} className="btn-pill dark !py-2.5 !px-4 !text-xs">Let&apos;s talk <ArrowUpRight size={14} /></a>)}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
