"use client";

import { useEffect, useRef } from "react";
import { COLLABORATOR_NOTES } from "@/data/portfolio";
import { WORLD_MAP_DOTS } from "@/data/worldMap";
import { easeInOutCubic, getStickyProgress, lerp, seg } from "@/lib/utils";

export function People() {
  const secRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const lineRefs = useRef<Array<SVGLineElement | null>>([]);
  const cityRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const sec = secRef.current;
      const st = stageRef.current;
      const map = mapRef.current;
      if (sec && st && map) {
        const r0 = sec.getBoundingClientRect();
        if (r0.bottom >= 0 && r0.top <= window.innerHeight) {
          const p = getStickyProgress(sec);
          const W = st.clientWidth;
          const H = st.clientHeight;
          const mr = map.getBoundingClientRect();
          const sr = st.getBoundingClientRect();

          const n = COLLABORATOR_NOTES.length;
          const L = 0.9 / n;
          const smallScale = 0.48;

          COLLABORATOR_NOTES.forEach((note, i) => {
            const card = cardRefs.current[i];
            if (!card) return;
            const start = 0.03 + i * L;
            const up = easeInOutCubic(seg(p, start, start + L * 0.4));
            const fly = easeInOutCubic(seg(p, start + L * 0.62, start + L * 1.05));
            const cw = card.offsetWidth || 248;
            const ch = card.offsetHeight || 260;

            const cx = W / 2;
            const cy = H * 0.56;
            const px = mr.left - sr.left + (note.pin[0] / 1000) * mr.width;
            const py = mr.top - sr.top + (note.pin[1] / 480) * mr.height;

            const x = lerp(cx, px, fly);
            const y = lerp(cy + (1 - up) * H, py, fly);
            const sc = lerp(1, smallScale, fly);
            const rot = lerp(note.angle + (1 - up) * 16, note.angle, fly);

            card.style.transform = `translate(${x - cw / 2}px, ${
              y - ch / 2
            }px) rotate(${rot}deg) scale(${sc})`;
            card.style.opacity = up > 0 ? "1" : "0";
            card.style.zIndex = String(fly >= 1 ? 4 : 20 + i);

            const line = lineRefs.current[i];
            if (line) {
              line.setAttribute("opacity", fly > 0.92 ? "0.9" : "0");
            }
            const city = cityRefs.current[i];
            if (city) {
              city.style.background = fly > 0.92 ? note.color : "#0E0E0E";
              city.style.transform = `scale(${up > 0 && fly < 1 ? 1.45 : 1})`;
            }
          });
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <>
      <section id="people" ref={secRef} aria-label="Studios that shaped my design">
        <div className="stk" ref={stageRef}>
          <div className="pmh">
            <h2>
              Studios that shaped
              <br />
              <span>how I design.</span>
            </h2>
            <p className="pmsub">
              What I took from each studio, pinned where they work.
            </p>
          </div>

          <div className="pmap" ref={mapRef}>
            <svg viewBox="0 0 1000 480" aria-hidden="true">
              {WORLD_MAP_DOTS.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="2.5" fill="#D5D1C8" />
              ))}
              {COLLABORATOR_NOTES.map((note, i) => (
                <line
                  key={note.id}
                  ref={(el) => {
                    lineRefs.current[i] = el;
                  }}
                  x1={note.xy[0]}
                  y1={note.xy[1]}
                  x2={note.pin[0]}
                  y2={note.pin[1]}
                  stroke={note.color}
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                  opacity="0"
                />
              ))}
            </svg>

            {COLLABORATOR_NOTES.map((note, i) => (
              <div
                key={`city-${note.id}`}
                ref={(el) => {
                  cityRefs.current[i] = el;
                }}
                className="pcity"
                style={{
                  left: `${note.xy[0] / 10}%`,
                  top: `${note.xy[1] / 4.8}%`,
                }}
              >
                <span>{note.city}</span>
              </div>
            ))}
          </div>

          <div>
            {COLLABORATOR_NOTES.map((note, i) => (
              <div
                key={note.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="ppc"
                style={{ ["--pc" as string]: note.color }}
              >
                <div
                  className="ppc-art"
                  style={{
                    background: `linear-gradient(140deg, ${note.accentLight}, ${note.color})`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="mono text-[9.5px] bg-white/25 backdrop-blur-sm rounded-full px-2 py-0.5">
                      {note.city}
                    </span>
                    <span className="mono text-[9.5px] opacity-85">{note.tag}</span>
                  </div>
                  <div className="text-4xl font-semibold tracking-[-0.06em] opacity-90">
                    {note.initials}
                  </div>
                </div>
                <q>“{note.quote}”</q>
                <div className="pw2">
                  <div className="init-av" style={{ background: note.color }}>
                    {note.initials}
                  </div>
                  <div>
                    <b>{note.name}</b>
                    <small>{note.role}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Collaborators Section */}
      <div className="mob-only px-4 py-14 border-t border-[#ECEAE5]" id="mpeople">
        <div className="mb-5">
          <small className="mono text-[#8C8C8C] block mb-2">
            Influences · 6 studios
          </small>
          <h2 className="text-[30px] font-medium tracking-[-0.05em] leading-[1.03]">
            Studios that shaped
            <br />
            <span className="text-[#A8A8A8]">how I design.</span>
          </h2>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory">
          {COLLABORATOR_NOTES.map((note) => (
            <article
              key={note.id}
              className="snap-center shrink-0 w-[250px] rounded-xl bg-[#FBFAF7] border border-[#E6E4DE] p-2.5 shadow-sm"
            >
              <div
                className="rounded-lg p-3 h-28 flex flex-col justify-between text-white mb-3"
                style={{
                  background: `linear-gradient(140deg, ${note.accentLight}, ${note.color})`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="mono text-[9px] bg-white/25 rounded-full px-2 py-0.5">
                    {note.city}
                  </span>
                  <span className="mono text-[9px] opacity-85">{note.tag}</span>
                </div>
                <div className="text-3xl font-semibold tracking-tight">
                  {note.initials}
                </div>
              </div>
              <p className="text-[13px] leading-snug text-[#111] px-1 mb-3">
                “{note.quote}”
              </p>
              <div className="flex items-center gap-2 px-1 pb-1">
                <div
                  className="w-7 h-7 rounded-full grid place-items-center text-[10px] font-semibold text-white shrink-0"
                  style={{ background: note.color }}
                >
                  {note.initials}
                </div>
                <div>
                  <b className="block text-xs">{note.name}</b>
                  <small className="block text-[10.5px] text-[#6B6B6B]">
                    {note.role}
                  </small>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
