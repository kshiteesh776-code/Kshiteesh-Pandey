"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Pull-cord theme switch with real rope physics (verlet chain).
 * Grab the handle and move it anywhere: the rope bends, stretches a little and swings back.
 * Pull it down past the trigger point and let go, or just click it, to switch light and dark.
 */

const W = 260; // svg box width
const H = 460; // svg box height
const SEGMENTS = 16;
const REST = 150; // rope length at rest (px)
const TUCKED = 14; // rope length once the visitor scrolls past the hero
const TRIGGER = 38; // how far down the handle must be pulled from where it was grabbed
const MAX_STRETCH = 140;

type P = { x: number; y: number; px: number; py: number };
type VT = { finished: Promise<void>; skipTransition: () => void };
type VTDoc = Document & { startViewTransition?: (cb: () => void) => VT };
let activeVT: VT | null = null;

function switchTheme(x: number, y: number) {
  const root = document.documentElement;
  const dark = !root.classList.contains("dark");
  const flip = () => {
    root.classList.toggle("dark", dark);
    try {
      localStorage.setItem("kp-theme", dark ? "dark" : "light");
    } catch {}
  };
  const doc = document as VTDoc;
  if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    flip();
    return dark;
  }
  root.style.setProperty("--vt-x", `${x}px`);
  root.style.setProperty("--vt-y", `${y}px`);
  root.style.setProperty("--vt-r", `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
  try {
    activeVT?.skipTransition();
    const vt = doc.startViewTransition(flip);
    activeVT = vt;
    vt.finished.finally(() => {
      if (activeVT === vt) activeVT = null;
    });
  } catch {
    flip();
  }
  return dark;
}

export function ThemeRope() {
  const boxRef = useRef<HTMLDivElement>(null);
  const baseRef = useRef<SVGPathElement>(null);
  const twistRef = useRef<SVGPathElement>(null);
  const handleRef = useRef<HTMLButtonElement>(null);
  const [dark, setDark] = useState(false);
  const [hint, setHint] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ax = W / 2;
    const ay = 0;
    let len = window.scrollY > window.innerHeight * 0.6 ? TUCKED : REST;
    const pts: P[] = Array.from({ length: SEGMENTS + 1 }, (_, i) => {
      const y = ay + (len / SEGMENTS) * i;
      return { x: ax, y, px: ax, py: y };
    });

    let raf = 0;
    let still = 0;
    let dragging = false;
    let pointerId = -1;
    let grabDX = 0;
    let grabDY = 0;
    let downX = 0;
    let downY = 0;
    let moved = false;
    let maxPull = 0;
    let grabY = 0;
    let lockUntil = 0;
    let target = { x: ax, y: len };

    const box = () => boxRef.current!.getBoundingClientRect();

    const draw = () => {
      let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2;
        const my = (pts[i].y + pts[i + 1].y) / 2;
        d += ` Q${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
      }
      const end = pts[pts.length - 1];
      d += ` L${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
      baseRef.current?.setAttribute("d", d);
      twistRef.current?.setAttribute("d", d);
      const prev = pts[pts.length - 2];
      const angle = (Math.atan2(end.x - prev.x, end.y - prev.y) * -180) / Math.PI;
      if (handleRef.current) {
        handleRef.current.style.transform = `translate(${(end.x - 22).toFixed(1)}px, ${(end.y - 4).toFixed(1)}px) rotate(${angle.toFixed(1)}deg)`;
      }
    };

    const step = () => {
      raf = 0;
      const seg = len / SEGMENTS;
      // integrate
      let energy = 0;
      for (let i = 1; i < pts.length; i++) {
        const p = pts[i];
        const vx = (p.x - p.px) * 0.97;
        const vy = (p.y - p.py) * 0.97;
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + 0.55; // gravity
        energy += Math.abs(vx) + Math.abs(vy);
      }
      const end = pts[pts.length - 1];
      if (dragging) {
        end.x = target.x;
        end.y = target.y;
      }
      // constraints
      for (let k = 0; k < 14; k++) {
        pts[0].x = ax;
        pts[0].y = ay;
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.0001;
          // the rope may stretch a little while it is being pulled
          const restSeg = dragging ? Math.max(seg, Math.min(dist, seg * 1.9)) : seg;
          const diff = (dist - restSeg) / dist;
          const lastFixed = dragging && i + 1 === pts.length - 1;
          if (i === 0) {
            b.x -= dx * diff;
            b.y -= dy * diff;
          } else if (lastFixed) {
            a.x += dx * diff;
            a.y += dy * diff;
          } else {
            a.x += dx * diff * 0.5;
            a.y += dy * diff * 0.5;
            b.x -= dx * diff * 0.5;
            b.y -= dy * diff * 0.5;
          }
        }
        if (dragging) {
          end.x = target.x;
          end.y = target.y;
        }
      }
      draw();
      still = energy < 0.08 && !dragging ? still + 1 : 0;
      if (still < 30) raf = requestAnimationFrame(step);
    };
    const wake = () => {
      still = 0;
      if (!raf) raf = requestAnimationFrame(step);
    };

    const tug = (strength: number) => {
      // give the handle a little kick so the rope bounces after a click or key press
      const end = pts[pts.length - 1];
      end.py = end.y - strength;
      end.px = end.x + (Math.random() - 0.5) * strength * 0.6;
      wake();
    };

    const fire = () => {
      const now = performance.now();
      if (now < lockUntil) return;
      lockUntil = now + 380;
      const r = handleRef.current!.getBoundingClientRect();
      setDark(switchTheme(r.left + r.width / 2, r.top + r.height / 2));
      setHint(false);
      try {
        localStorage.setItem("kp-rope-used", "1");
      } catch {}
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pointerId) return;
      const b = box();
      let x = e.clientX - b.left - grabDX;
      let y = e.clientY - b.top - grabDY;
      // keep the handle within reach of the anchor
      const dx = x - ax;
      const dy = y - ay;
      const dist = Math.hypot(dx, dy);
      const max = len + MAX_STRETCH;
      if (dist > max) {
        x = ax + (dx / dist) * max;
        y = ay + (dy / dist) * max;
      }
      target = { x, y };
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) moved = true;
      maxPull = Math.max(maxPull, y - grabY, y - len);
      wake();
    };
    const end = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pointerId) return;
      dragging = false;
      pointerId = -1;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      handleRef.current?.classList.remove("is-grabbed");
      if (e.type === "pointerup" && (!moved || maxPull > TRIGGER)) {
        fire();
        if (!moved) tug(18);
      }
      wake();
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.preventDefault();
      const b = box();
      const tip = pts[pts.length - 1];
      dragging = true;
      pointerId = e.pointerId;
      moved = false;
      maxPull = 0;
      downX = e.clientX;
      downY = e.clientY;
      grabDX = e.clientX - b.left - tip.x;
      grabDY = e.clientY - b.top - tip.y;
      grabY = tip.y;
      target = { x: tip.x, y: tip.y };
      handleRef.current?.classList.add("is-grabbed");
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerup", end);
      window.addEventListener("pointercancel", end);
      wake();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fire();
        tug(22);
      }
    };

    const handle = handleRef.current!;
    handle.addEventListener("pointerdown", onDown);
    const onRootDown = (e: PointerEvent) => {
      if (!activeVT || dragging) return;
      const r = handle.getBoundingClientRect();
      if (e.clientX >= r.left - 8 && e.clientX <= r.right + 8 && e.clientY >= r.top - 8 && e.clientY <= r.bottom + 8) {
        activeVT.skipTransition();
        onDown(e);
      }
    };
    document.addEventListener("pointerdown", onRootDown, true);
    handle.addEventListener("keydown", onKey);

    // Past the hero the rope pulls up into the header row
    let sraf = 0;
    const onScroll = () => {
      if (sraf) return;
      sraf = requestAnimationFrame(() => {
        sraf = 0;
        const next = window.scrollY > window.innerHeight * 0.6 ? TUCKED : REST;
        if (next !== len) {
          len = next;
          boxRef.current?.classList.toggle("is-tucked", len === TUCKED);
          wake();
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    boxRef.current?.classList.toggle("is-tucked", len === TUCKED);

    // settle into place, with a small swing on first load
    if (!reduced) tug(10);
    else draw();

    let seen = false;
    try {
      seen = !!localStorage.getItem("kp-rope-used");
    } catch {}
    const timers = seen ? [] : [window.setTimeout(() => setHint(true), 4200), window.setTimeout(() => setHint(false), 12000)];

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(sraf);
      timers.forEach(clearTimeout);
      handle.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerdown", onRootDown, true);
      handle.removeEventListener("keydown", onKey);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="rope" ref={boxRef} data-keep style={{ width: W, height: H }}>
      <svg className="rope__svg" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <path ref={baseRef} className="rope__base" d="" />
        <path ref={twistRef} className="rope__twist" d="" />
      </svg>
      <button
        ref={handleRef}
        type="button"
        className="rope__handle"
        aria-label={dark ? "Pull to switch to light theme" : "Pull to switch to dark theme"}
        aria-pressed={dark}
      >
        <span className="rope__cap" />
        <span className="rope__wood" />
        <span className={`rope__hint ${hint ? "is-on" : ""}`} aria-hidden="true">
          Pull me
        </span>
      </button>
    </div>
  );
}
