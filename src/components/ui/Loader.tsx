"use client";

import { useEffect, useState } from "react";

// Opening loader: stacked pills (one per skill) and a counter to 100.
// Shown once per browser session.
const PILLS = [
  { label: "Kshiteesh Pandey", bg: "#1A1A1A", fg: "#CFCFCF" },
  { label: "Research", bg: "#22324F", fg: "#C5D2EA" },
  { label: "Wireframes", bg: "#4A3442", fg: "#E4CFDC" },
  { label: "Visual design", bg: "#7A8B70", fg: "#F1F4EC" },
  { label: "Prototyping", bg: "#B4592E", fg: "#FBE6D9" },
  { label: "Front end", bg: "#C9B5B3", fg: "#3A2A29" },
];

export function Loader() {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"in" | "out" | "gone">("in");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (sessionStorage.getItem("kp-loader") || reduced) {
      setPhase("gone");
      return;
    }
    sessionStorage.setItem("kp-loader", "1");
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    const dur = 1700;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        window.setTimeout(() => setPhase("out"), 250);
        window.setTimeout(() => {
          setPhase("gone");
          document.documentElement.style.overflow = "";
          window.dispatchEvent(new Event("kp-loader-done"));
        }, 1250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (phase === "gone") return null;
  return (
    <div className={`kp-loader ${phase === "out" ? "is-out" : ""}`} aria-hidden="true">
      <div className="kp-loader__glow" />
      <div className="kp-loader__stack">
        {PILLS.map((p, i) => (
          <div
            key={p.label}
            className="kp-loader__pill"
            style={{ background: p.bg, color: p.fg, ["--i" as string]: i, zIndex: i }}
          >
            {p.label}
          </div>
        ))}
      </div>
      <div className="kp-loader__count">
        <small>Opening up the work</small>
        <b>{count}</b>
      </div>
      <div className="kp-loader__bar">
        <i style={{ transform: `scaleX(${count / 100})` }} />
      </div>
    </div>
  );
}
