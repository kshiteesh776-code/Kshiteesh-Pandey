"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const grainRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    const bar = barRef.current;
    const grain = grainRef.current;
    if (!bar) return;

    let mx = -99;
    let my = -99;
    let cx = -99;
    let cy = -99;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      if (reduced || !ring || !dot) return;
      mx = e.clientX;
      my = e.clientY;
      ring.classList.add("on");
      dot.classList.add("on");
      dot.style.transform = `translate(${mx}px, ${my}px)`;
    };

    const onLeave = () => {
      ring?.classList.remove("on");
      dot?.classList.remove("on");
    };

    const onOver = (e: MouseEvent) => {
      if (!ring) return;
      const target = e.target as HTMLElement | null;
      ring.classList.toggle(
        "big",
        Boolean(target?.closest("a, button, .work-pill, .tool-ico, .cav-alt"))
      );
    };

    const tick = () => {
      if (!reduced && ring) {
        cx += (mx - cx) * 0.18;
        cy += (my - cy) * 0.18;
        ring.style.transform = `translate(${cx}px, ${cy}px)`;
      }

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;

      if (grain) {
        const idea = document.getElementById("idea");
        const threshold = idea
          ? idea.offsetTop + idea.offsetHeight - window.innerHeight * 0.5
          : window.innerHeight * 1.1;
        grain.classList.toggle("visible", window.scrollY >= threshold);
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced]);

  return (
    <>
      <div ref={grainRef} className="grain-overlay" aria-hidden="true" />
      <div ref={barRef} className="scroll-progress" aria-hidden="true" />
      {!reduced && (
        <>
          <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
          <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
        </>
      )}
    </>
  );
}
