"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Bookmark, Check } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { clamp, getStickyProgress, isMobileViewport, seg, smoothScrollTo } from "@/lib/utils";
import { ProjectMockup } from "@/components/Projects/ProjectMockup";

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

const A0 = 0.08;
const A1 = 0.92;

export function Projects({ onSelectProject }: ProjectsProps) {
  const secRef = useRef<HTMLElement>(null);
  const pillRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const sec = secRef.current;
      if (sec) {
        const r0 = sec.getBoundingClientRect();
        if (r0.bottom >= 0 && r0.top <= window.innerHeight) {
          const p = getStickyProgress(sec);
          const mob = isMobileViewport();
          const W = window.innerWidth;
          const act = seg(p, A0, A1) * (PROJECTS.length - 1);
          const ai = Math.round(act);

          if (counterRef.current) {
            counterRef.current.textContent = `${String(ai + 1).padStart(2, "0")} / ${String(
              PROJECTS.length
            ).padStart(2, "0")}`;
          }

          const isc = Math.min(1, W / 1400);
          pillRefs.current.forEach((el, i) => {
            if (!el) return;
            const d = i - act;
            const ad = Math.abs(d);
            el.style.transform = `translate(${-(ad * ad * 7 * isc + ad * 26 * isc)}px, ${
              d * 62 * isc - 24
            }px) scale(${isc * (1 - ad * 0.03)})`;
            el.style.opacity = String(clamp(1 - ad * 0.22));
            el.style.filter = ad > 1.6 ? `blur(${(ad - 1.6) * 2.2}px)` : "none";
            el.classList.toggle("act", i === ai);

            const badge = el.querySelector(".read-badge") as HTMLElement | null;
            if (badge) badge.style.display = i === ai ? "inline-block" : "none";

            const icons = el.querySelectorAll(".pi-icon");
            icons.forEach((ic) => {
              const kind = (ic as HTMLElement).dataset.kind;
              (ic as HTMLElement).style.display =
                (i === ai && kind === "active") ||
                (i < ai && kind === "done") ||
                (i > ai && kind === "next")
                  ? "grid"
                  : "none";
            });
          });

          // Reference card stack variant 4 (smooth rotate + depth scale + fade)
          cardRefs.current.forEach((el, i) => {
            if (!el) return;
            const d = i - act;
            const ad = Math.abs(d);
            const scale = 1 - Math.min(ad, 1.5) * 0.22;
            const opacity = clamp(1 - ad * (mob ? 1.2 : 0.72));
            el.style.transform = `translateY(${d * 100}%) rotate(${d * 2}deg) scale(${scale})`;
            el.style.opacity = String(opacity);
            el.style.zIndex = String(
              d < 0 ? 20 - Math.round(ad * 4) : 30 - Math.round(d * 4)
            );
            el.style.pointerEvents = ad < 0.5 ? "auto" : "none";
          });
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const jumpToProject = (index: number) => {
    const sec = secRef.current;
    if (!sec) return;
    const ratio = A0 + (index / (PROJECTS.length - 1)) * (A1 - A0);
    const targetTop =
      sec.offsetTop + (sec.offsetHeight - window.innerHeight) * ratio;
    smoothScrollTo(targetTop);
  };

  return (
    <>
      {/* Desktop Sticky Work Showcase */}
      <section id="work" ref={secRef} aria-label="Selected work">
        <div className="stk">
          <h2 className="work-heading">Selected work</h2>
          <p className="work-sub">
            Real problems, the design thinking behind them, and what changed.
            <span>Scroll · or tap a project</span>
          </p>

          <div className="work-picker" aria-label="Project selector">
            {PROJECTS.map((project, i) => (
              <button
                key={project.id}
                ref={(el) => {
                  pillRefs.current[i] = el;
                }}
                className="work-pill"
                onClick={() => jumpToProject(i)}
              >
                <span className="pi-icon w-5 h-5 place-items-center" data-kind="active">
                  <ArrowRight size={17} />
                </span>
                <span
                  className="pi-icon w-5 h-5 place-items-center"
                  data-kind="done"
                  style={{ display: "none" }}
                >
                  <Check size={17} />
                </span>
                <span
                  className="pi-icon w-5 h-5 place-items-center"
                  data-kind="next"
                  style={{ display: "none" }}
                >
                  <Bookmark size={16} />
                </span>
                <span>{project.title}</span>
                <em className="read-badge" style={{ display: "none" }}>
                  Read case
                </em>
              </button>
            ))}
          </div>

          <div className="work-cards">
            {PROJECTS.map((project, i) => (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="work-card"
              >
                <span className="tab">
                  <em>{project.index}</em>
                  {project.category} · {project.platform}
                </span>

                <div className="cv" data-tilt="6">
                  <div className="res">
                    <b>{project.metric}</b>
                    <small>{project.metricLabel}</small>
                  </div>
                  <ProjectMockup kind={project.mockup} />
                </div>

                <div className="bd">
                  <div>
                    <div className="mt">
                      <span>{project.category}</span>
                      <span>{project.platform}</span>
                      <span>{project.year}</span>
                      <span>{project.status}</span>
                    </div>
                    <h4>{project.title}</h4>
                    <p>{project.summary}</p>
                  </div>
                  <button
                    className="go-btn"
                    onClick={() => onSelectProject(project)}
                  >
                    Case study <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div ref={counterRef} className="work-counter">
            01 / 04
          </div>
        </div>
      </section>

      {/* Mobile Stacked Work Showcase */}
      <div className="mob-only px-4 py-14" id="mwork">
        <div className="mb-6">
          <small className="mono text-[#8C8C8C] block mb-2">
            Work · {PROJECTS.length} projects
          </small>
          <h2 className="text-[32px] font-medium tracking-[-0.05em] leading-[1.02]">
            Selected work,
            <br />
            <span className="text-[#A8A8A8]">problem to pixel.</span>
          </h2>
        </div>

        <div className="space-y-4">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="rounded-[26px] bg-[#0E0E0E] text-white p-2.5 shadow-xl"
            >
              <div className="relative h-56 rounded-[18px] overflow-hidden">
                <ProjectMockup kind={project.mockup} />
                <div className="absolute right-3 top-3 rounded-xl bg-white/95 text-[#111] px-3 py-1.5">
                  <b className="block text-base leading-none tracking-tight">
                    {project.metric}
                  </b>
                  <small className="text-[10px] text-[#666]">
                    {project.metricLabel}
                  </small>
                </div>
              </div>
              <div className="px-2.5 pt-3.5 pb-2 flex items-end justify-between gap-3">
                <div>
                  <div className="text-[11px] text-white/60">
                    {project.index} · {project.category} · {project.year}
                  </div>
                  <h3 className="text-xl font-medium tracking-[-0.035em] mt-0.5">
                    {project.title}
                  </h3>
                  <p className="text-xs text-white/75 mt-1 leading-relaxed">
                    {project.summary}
                  </p>
                </div>
                <button
                  onClick={() => onSelectProject(project)}
                  className="shrink-0 w-10 h-10 rounded-full bg-white text-[#111] grid place-items-center"
                  aria-label={`Open ${project.title} case study`}
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
