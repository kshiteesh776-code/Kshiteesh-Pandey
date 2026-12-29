"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import { EXPERIENCES, PROFILE, TOOLKIT } from "@/data/portfolio";
import { ExperienceMark, ToolIcon } from "@/components/ui/TechIcons";
import {
  clamp,
  easeInOutCubic,
  easeOutCubic,
  getStickyProgress,
  isMobileViewport,
  seg,
} from "@/lib/utils";

const SR: ReadonlyArray<readonly [number, number, number]> = [
  [0.18, -0.86, 58],
  [0.7, -0.64, 72],
  [0.3, -0.34, 62],
  [0.82, -0.08, 54],
  [0.16, 0.14, 56],
  [0.64, 0.36, 70],
  [0.28, 0.64, 62],
  [0.84, 0.84, 56],
];

const SL: ReadonlyArray<readonly [number, number, number]> = [
  [0.76, -0.84, 62],
  [0.22, -0.6, 56],
  [0.6, -0.3, 72],
  [0.2, -0.02, 60],
  [0.8, 0.22, 56],
  [0.32, 0.48, 68],
  [0.74, 0.72, 60],
  [0.2, 0.9, 54],
];

const roundCoord = (n: number) => (Math.abs(n) < 0.0005 ? "0" : n.toFixed(3));

const DIAL_TICKS = Array.from({ length: 96 }, (_, i) => {
  const a = (i / 96) * Math.PI * 2;
  const sinA = Math.sin(a);
  const cosA = Math.cos(a);
  return {
    key: `t-${i}`,
    x1: roundCoord(sinA * 78),
    y1: roundCoord(-cosA * 78),
    x2: roundCoord(sinA * 80.6),
    y2: roundCoord(-cosA * 80.6),
  };
});

const DIAL_DOTS = Array.from({ length: 16 }, (_, i) => {
  const a = ((i + 0.5) / 16) * Math.PI * 2;
  return {
    key: `sd-${i}`,
    cx: roundCoord(Math.sin(a) * 99),
    cy: roundCoord(-Math.cos(a) * 99),
  };
});

const BUBBLE_LABELS = [
  "Stage",
  "Methods",
  "When",
  "What happens",
  "In practice",
] as const;

export function ExperienceSkills() {
  const secRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const expStageRef = useRef<HTMLDivElement>(null);
  const expHeadRef = useRef<HTMLHeadingElement>(null);
  const expBarRef = useRef<HTMLElement>(null);
  const expNodeRef = useRef<HTMLDivElement>(null);
  const expCurvesRef = useRef<SVGSVGElement>(null);
  const expTileWrapRef = useRef<HTMLDivElement>(null);
  const expNextRef = useRef<HTMLButtonElement>(null);
  const expCounterRef = useRef<HTMLDivElement>(null);
  const bubbleRefs = useRef<Array<HTMLDivElement | null>>([]);
  const dialRef = useRef<HTMLDivElement>(null);
  const dialRingRef = useRef<SVGGElement>(null);
  const dialCenterRef = useRef<HTMLDivElement>(null);
  const toolkitHeadRef = useRef<HTMLDivElement>(null);
  const icosWrapRef = useRef<HTMLDivElement>(null);
  const toolRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [expIdx, setExpIdx] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const [hoveredTool, setHoveredTool] = useState<number>(-1);
  const [mobileExp, setMobileExp] = useState(0);
  const [mobileTool, setMobileTool] = useState(0);

  const manualLockRef = useRef(0);
  const activeExpRef = useRef(0);
  const phaseRef = useRef(0);
  const lastCurveRef = useRef("");

  const slots = useMemo(() => {
    const map: Record<number, [number, readonly [number, number, number]]> = {};
    for (let k = 0; k < 8; k++) {
      map[k] = [1, SR[k]];
      map[15 - k] = [-1, SL[k]];
    }
    return map;
  }, []);

  const selectExperience = (idx: number, lock = false) => {
    if (idx === activeExpRef.current) return;
    if (lock) manualLockRef.current = Date.now();
    activeExpRef.current = idx;
    setSwapping(true);
    window.setTimeout(() => {
      setExpIdx(idx);
      setSwapping(false);
    }, 150);
    const node = expNodeRef.current;
    if (node) {
      node.classList.remove("pulse");
      void node.offsetWidth;
      node.classList.add("pulse");
    }
  };

  useEffect(() => {
    let rafId = 0;

    const drawExperienceLayoutAndCurves = () => {
      const st = stageRef.current;
      const svg = expCurvesRef.current;
      const node = expNodeRef.current;
      const tileWrap = expTileWrapRef.current;
      const nextBtn = expNextRef.current;
      const cnt = expCounterRef.current;
      if (!st || !svg || !node || !tileWrap || !nextBtn || !cnt) return;

      const W = st.clientWidth;
      const H = st.clientHeight;
      const nx = W * 0.5;
      const ny = H * 0.59;
      node.style.left = `${nx}px`;
      node.style.top = `${ny}px`;

      const cwW = Math.min(250, W * 0.18);
      tileWrap.style.width = `${cwW}px`;
      tileWrap.style.height = `${cwW}px`;
      const cx = W * 0.67;
      const cy = ny - cwW / 2;
      tileWrap.style.left = `${cx}px`;
      tileWrap.style.top = `${cy}px`;

      nextBtn.style.left = `${W * 0.5 - 23}px`;
      nextBtn.style.top = `${H * 0.89 - 23}px`;
      cnt.style.left = `${cx}px`;
      cnt.style.top = `${cy - 30}px`;

      const bEls = bubbleRefs.current.filter(Boolean) as HTMLDivElement[];
      if (bEls.length === 5) {
        const mw = Math.max(...bEls.map((b) => b.offsetWidth || 260));
        const hs = bEls.map((b) => b.offsetHeight || 56);
        const gap = 14;
        const tot = hs.reduce((a, b) => a + b, 0) + gap * (hs.length - 1);
        let y = ny - tot / 2;
        bEls.forEach((b, i) => {
          const x = W * 0.34 - mw;
          b.style.left = `${Math.max(24, x)}px`;
          b.style.top = `${y + hs[i] / 2}px`;
          y += hs[i] + gap;
        });
      }

      // Draw SVG Bezier curves connecting each bubble to the central node and out to the emblem tile
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const sr = st.getBoundingClientRect();
      const nr = 77;
      let d = "";
      bEls.forEach((b) => {
        const r = b.getBoundingClientRect();
        if (!r.width) return;
        const x = r.right - sr.left;
        const y = r.top - sr.top + r.height / 2;
        const ex = nx - nr;
        const x1 = x + 22;
        const m = (x1 + ex) / 2;
        d += `<path d="M${x} ${y} H ${x1} C ${m} ${y}, ${m} ${ny}, ${ex} ${ny}"/><circle cx="${x}" cy="${y}" r="2.5"/>`;
      });
      d += `<path d="M${nx + nr} ${ny} C ${nx + 130} ${ny}, ${cx - 80} ${cy + cwW / 2}, ${cx} ${cy + cwW / 2}"/><circle cx="${cx}" cy="${cy + cwW / 2}" r="3"/>`;
      if (d !== lastCurveRef.current) {
        lastCurveRef.current = d;
        svg.innerHTML = d;
      }
    };

    const tick = () => {
      const sec = secRef.current;
      const st = stageRef.current;
      if (sec && st && !isMobileViewport()) {
        const rect = sec.getBoundingClientRect();
        if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
          const r = getStickyProgress(sec);
          const p =
            r < 0.55
              ? 0.4 + (r / 0.55) * (0.995 - 0.4)
              : 0.07 + ((r - 0.55) / 0.45) * 0.22;
          phaseRef.current = p;

          const W = st.clientWidth;
          const H = st.clientHeight;
          const fo = r < 0.55 ? 1 - easeInOutCubic(seg(r, 0.49, 0.55)) : 0;
          const fi = r >= 0.55 ? easeInOutCubic(seg(r, 0.55, 0.6)) : 0;

          // Experience phase
          if (expStageRef.current && expHeadRef.current) {
            expStageRef.current.style.opacity = String(fo);
            expStageRef.current.style.pointerEvents = fo > 0.4 ? "auto" : "none";
            expStageRef.current.style.transform = `translateY(${-(1 - fo) * 52}px)`;
            expHeadRef.current.style.opacity = String(fo);
            expHeadRef.current.style.transform = `translateX(-50%) translateY(${-(1 - fo) * 32}px)`;
          }

          if (r < 0.55) {
            drawExperienceLayoutAndCurves();
            const targetIdx = Math.min(
              EXPERIENCES.length - 1,
              Math.floor(seg(p, 0.44, 0.97) * EXPERIENCES.length)
            );
            if (Date.now() - manualLockRef.current > 2400) {
              selectExperience(targetIdx, false);
            }
            if (expBarRef.current) {
              expBarRef.current.style.width = `${seg(p, 0.44, 0.98) * 100}%`;
            }
          }

          // Toolkit Dial phase
          if (toolkitHeadRef.current) {
            toolkitHeadRef.current.style.opacity = String(fi);
          }
          if (dialRef.current && dialRingRef.current && dialCenterRef.current) {
            const dw = dialRef.current.clientWidth || 500;
            const ppu = dw / 220;
            const rot = seg(r, 0.55, 1) * 34;
            dialRingRef.current.setAttribute("transform", `rotate(${rot})`);
            dialRef.current.style.opacity = String(fi);
            dialRef.current.style.transform = `translate(-50%, -50%) scale(${0.86 + 0.14 * fi})`;
            dialRef.current.style.filter = fi < 0.98 ? `blur(${(1 - fi) * 8}px)` : "none";
            dialCenterRef.current.style.opacity = String(fi);

            const cy0 = H * 0.52;
            const R0 = 106 * ppu + 26;
            const AW = Math.max(70, W / 2 - R0 - 64);

            if (icosWrapRef.current) {
              icosWrapRef.current.style.opacity = String(fi);
              icosWrapRef.current.style.pointerEvents = fi > 0.5 ? "auto" : "none";
            }

            toolRefs.current.forEach((btn, i) => {
              if (!btn) return;
              const [sg, sl] = slots[i];
              const x = W / 2 + sg * (R0 + sl[0] * AW);
              const y = cy0 + sl[1] * Math.min(H * 0.36, dw * 0.48);
              const k = clamp(fi * 1.4 - i * 0.03);
              btn.style.transform = `translate(-50%, -50%) translate(${x}px, ${
                y + (1 - easeOutCubic(k)) * 18
              }px)`;
              btn.style.opacity = String(k);
              const box = btn.firstElementChild as HTMLElement | null;
              if (box) {
                box.style.width = `${sl[2]}px`;
                box.style.height = `${sl[2]}px`;
              }
            });
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [slots]);

  const currentExp = EXPERIENCES[expIdx];
  const bubbleValues = [
    currentExp.role,
    `${currentExp.org} · ${currentExp.location}`,
    `${currentExp.years} · ${currentExp.duration}`,
    currentExp.about,
    `<b>${currentExp.keyBuildTitle}</b> ${currentExp.keyBuildBody}`,
  ];

  const activeToolObj = hoveredTool >= 0 ? TOOLKIT[hoveredTool] : null;
  const mobileExpObj = EXPERIENCES[mobileExp];
  const mobileToolObj = TOOLKIT[mobileTool];

  return (
    <>
      {/* Desktop Sticky Morphing Experience -> Toolkit Stage */}
      <section
        id="idea"
        ref={secRef}
        className={hoveredTool >= 0 ? "hv" : undefined}
        aria-label="Design process and toolkit"
      >
        <div className="stk" ref={stageRef}>
          {/* Phase 1: Experience Node Graph */}
          <h2 ref={expHeadRef} className="exp-heading">
            <span>My process</span>
            How an idea becomes an interface.
          </h2>

          <div ref={expStageRef} className="exp-stage">
            <svg ref={expCurvesRef} className="exp-curves" aria-hidden="true" />

            <div>
              {BUBBLE_LABELS.map((label, k) => (
                <div
                  key={label}
                  ref={(el) => {
                    bubbleRefs.current[k] = el;
                  }}
                  className={`exp-bubble ${swapping ? "swapping" : ""}`}
                >
                  <span className="tx">
                    <small>{label}</small>
                    {k === 4 ? (
                      <span>
                        <b>{currentExp.keyBuildTitle}</b> {currentExp.keyBuildBody}
                      </span>
                    ) : (
                      <span>{bubbleValues[k]}</span>
                    )}
                  </span>
                </div>
              ))}
            </div>

            <div ref={expNodeRef} className="exp-node">
              <span className="dr" aria-hidden="true" />
              <span className="gd" aria-hidden="true" />
              <span className="lg">
                <img src={PROFILE.photo} alt={PROFILE.name} />
              </span>
            </div>

            <div ref={expTileWrapRef} className="exp-tile-wrap">
              {EXPERIENCES.map((item, k) => {
                const d = k - expIdx;
                return (
                  <div
                    key={item.id}
                    className="exp-tile"
                    style={{
                      opacity: d === 0 ? 1 : 0,
                      transform: `translateY(${d * 38}px) scale(${d === 0 ? 1 : 0.9})`,
                      zIndex: 10 - Math.abs(d),
                    }}
                  >
                    <div className="lgm">
                      <ExperienceMark markKey={item.markKey} />
                    </div>
                    <span className="nm">{item.org}</span>
                    <span className="ty">{item.type}</span>
                  </div>
                );
              })}
            </div>

            <button
              ref={expNextRef}
              className="exp-next"
              onClick={() => selectExperience((expIdx + 1) % EXPERIENCES.length, true)}
              aria-label="Next process stage"
            >
              <ChevronRight size={20} />
            </button>

            <div ref={expCounterRef} className="exp-counter mono">
              {String(expIdx + 1).padStart(2, "0")} /{" "}
              {String(EXPERIENCES.length).padStart(2, "0")} · {currentExp.org}
            </div>

            <div className="exp-progress-track">
              <i ref={expBarRef} />
            </div>
          </div>

          {/* Phase 2: Toolkit Circular Dial */}
          <div ref={toolkitHeadRef} className="toolkit-head" style={{ opacity: 0 }}>
            <span>My toolkit</span>the tools I design and build with.
          </div>

          <div ref={dialRef} className="dial" style={{ opacity: 0 }}>
            <svg viewBox="-110 -110 220 220" aria-hidden="true">
              <defs>
                <linearGradient
                  id="dial-fade"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="-40"
                  x2="0"
                  y2="-82"
                >
                  <stop offset="0" stopColor="#F6F5F1" stopOpacity="0" />
                  <stop offset="1" stopColor="#555555" />
                </linearGradient>
              </defs>
              <g ref={dialRingRef}>
                {DIAL_TICKS.map((tick) => (
                  <line
                    key={tick.key}
                    x1={tick.x1}
                    y1={tick.y1}
                    x2={tick.x2}
                    y2={tick.y2}
                    stroke="#C9C9C9"
                    strokeWidth="0.35"
                  />
                ))}
                {Array.from({ length: 16 }).map((_, i) => (
                  <g key={`n-${i}`} transform={`rotate(${(i / 16) * 360})`}>
                    <line
                      x1="0"
                      y1="-38"
                      x2="0"
                      y2="-74"
                      stroke="url(#dial-fade)"
                      strokeWidth="0.45"
                    />
                    <line
                      x1="0"
                      y1="-85"
                      x2="0"
                      y2={i % 2 ? "-95" : "-91"}
                      stroke="#111111"
                      strokeWidth="0.85"
                    />
                    <circle
                      cx="0"
                      cy={i % 2 ? "-97" : "-93"}
                      r="3"
                      fill="#111111"
                    />
                  </g>
                ))}
                {DIAL_DOTS.map((dot) => (
                  <circle
                    key={dot.key}
                    cx={dot.cx}
                    cy={dot.cy}
                    r="1.1"
                    fill="#C4C4C4"
                  />
                ))}
              </g>
            </svg>
          </div>

          <div ref={dialCenterRef} className="dial-center" style={{ opacity: 0 }}>
            <h2>
              16 tools.
              <br />
              Idea to interface.
            </h2>
            <div className="dial-info">
              {activeToolObj && (
                <>
                  <div className="w-14 h-14 rounded-2xl bg-[#F6F5F1] border border-[#E6E4DE] grid place-items-center mb-2">
                    <ToolIcon id={activeToolObj.id} size={28} />
                  </div>
                  <small className="mono text-[#6B6B6B]">
                    {activeToolObj.category}
                  </small>
                  <h3>{activeToolObj.name}</h3>
                  <p>{activeToolObj.description}</p>
                  <em>{activeToolObj.experience}</em>
                </>
              )}
            </div>
          </div>

          <div ref={icosWrapRef} className="absolute inset-0 z-[8] pointer-events-none" style={{ opacity: 0 }}>
            {TOOLKIT.map((tool, i) => (
              <button
                key={tool.id}
                ref={(el) => {
                  toolRefs.current[i] = el;
                }}
                className={`tool-ico ${hoveredTool === i ? "on" : ""}`}
                onMouseEnter={() => setHoveredTool(i)}
                onMouseLeave={() => setHoveredTool(-1)}
                onFocus={() => setHoveredTool(i)}
                onBlur={() => setHoveredTool(-1)}
                onClick={() => setHoveredTool((prev) => (prev === i ? -1 : i))}
                aria-label={`${tool.name} — ${tool.category}`}
              >
                <div className="tool-ico-badge">
                  <ToolIcon id={tool.id} size={26} />
                </div>
                <span>{tool.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Experience Section */}
      <div className="mob-only px-4 py-14 border-t border-[#ECEAE5]" id="mxp">
        <div className="mb-5">
          <small className="mono text-[#8C8C8C] block mb-2">
            Process · Six stages
          </small>
          <h2 className="text-[30px] font-medium tracking-[-0.05em] leading-[1.03]">
            How an idea
            <br />
            <span className="text-[#A8A8A8]">becomes an interface.</span>
          </h2>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {EXPERIENCES.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setMobileExp(i)}
              className={`shrink-0 w-14 h-14 rounded-2xl p-2.5 bg-white border transition-all ${
                mobileExp === i
                  ? "border-[#0E0E0E] ring-2 ring-[#0E0E0E]/15 opacity-100"
                  : "border-[#E3E1DB] opacity-55"
              }`}
              aria-label={item.org}
            >
              <ExperienceMark markKey={item.markKey} />
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-[#F6F5F1] border border-[#E6E4DE] p-4 space-y-3">
          <div className="flex items-center gap-3">
            <img
              src={PROFILE.photo}
              alt={PROFILE.name}
              className="w-12 h-12 rounded-full object-cover object-top border border-white shadow-sm"
            />
            <div className="flex-1 h-px bg-[#D5D3CC]" />
            <div className="w-10 h-10">
              <ExperienceMark markKey={mobileExpObj.markKey} />
            </div>
          </div>

          <div className="space-y-2 text-[13px]">
            <div className="rounded-xl bg-white p-3 border border-[#EAE8E2]">
              <span className="mono text-[9.5px] text-[#9A9A9A] block">Stage</span>
              <b>{mobileExpObj.role}</b>
            </div>
            <div className="rounded-xl bg-white p-3 border border-[#EAE8E2]">
              <span className="mono text-[9.5px] text-[#9A9A9A] block">
                {mobileExpObj.org} · {mobileExpObj.years}
              </span>
              <p className="text-[#444] mt-0.5 leading-snug">{mobileExpObj.about}</p>
            </div>
            <div className="rounded-xl bg-white p-3 border border-[#EAE8E2]">
              <span className="mono text-[9.5px] text-[#9A9A9A] block">In practice</span>
              <p className="text-[#333] mt-0.5 leading-snug">
                <b>{mobileExpObj.keyBuildTitle}</b> {mobileExpObj.keyBuildBody}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Toolkit Section */}
      <div className="mob-only px-4 py-14 border-t border-[#ECEAE5]" id="msk">
        <div className="mb-5">
          <small className="mono text-[#8C8C8C] block mb-2">
            Skills · {TOOLKIT.length} tools
          </small>
          <h2 className="text-[30px] font-medium tracking-[-0.05em] leading-[1.03]">
            My toolkit,
            <br />
            <span className="text-[#A8A8A8]">idea to interface.</span>
          </h2>
        </div>

        <div className="grid grid-cols-4 gap-2.5">
          {TOOLKIT.map((tool, i) => (
            <button
              key={tool.id}
              onClick={() => setMobileTool(i)}
              className={`aspect-square rounded-2xl flex flex-col items-center justify-center gap-1.5 text-[10px] transition-all ${
                mobileTool === i
                  ? "bg-[#0E0E0E] text-white scale-[1.03] shadow-lg"
                  : "bg-[#F6F5F1] text-[#555]"
              }`}
            >
              <ToolIcon id={tool.id} size={22} />
              <span className="max-w-[92%] text-center leading-[1.15]">{tool.name}</span>
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-[#0E0E0E] text-white p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-white grid place-items-center shrink-0">
            <ToolIcon id={mobileToolObj.id} size={22} />
          </div>
          <div>
            <small className="mono text-[9.5px] text-white/55 block">
              {mobileToolObj.category} · {mobileToolObj.experience}
            </small>
            <b className="text-base font-medium block">{mobileToolObj.name}</b>
            <p className="text-xs text-white/75 leading-snug mt-0.5">
              {mobileToolObj.description}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
