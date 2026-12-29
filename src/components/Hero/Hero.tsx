"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { PenTool, FolderKanban } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getStickyProgress, isMobileViewport, seg } from "@/lib/utils";
import { MOTION_EASE } from "@/animations/motion";

const HERO_WORDS = PROFILE.heroWords;

export function Hero() {
  const secRef = useRef<HTMLElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const knobRef = useRef<HTMLSpanElement>(null);
  const [mode, setMode] = useState<0 | 1>(0);
  const [autoSwitch, setAutoSwitch] = useState(true);
  const reduced = useReducedMotion();

  // Compute exact full-bleed font size so ENGINEER / PORTFOLIO spans 96% viewport width
  useLayoutEffect(() => {
    const bw = wordRef.current;
    if (!bw) return;

    const fit = () => {
      const parent = bw.parentElement;
      if (!parent) return;
      bw.style.fontSize = "100px";
      let maxW = 0;
      for (const word of HERO_WORDS) {
        const probe = document.createElement("span");
        probe.style.cssText =
          "position:absolute;visibility:hidden;white-space:nowrap;font-family:inherit;font-weight:800;letter-spacing:-0.035em;text-transform:uppercase";
        probe.textContent = word;
        bw.appendChild(probe);
        maxW = Math.max(maxW, probe.getBoundingClientRect().width);
        probe.remove();
      }
      const fs = (100 * window.innerWidth * 0.96) / Math.max(1, maxW);
      bw.style.fontSize = `${fs}px`;
      const H = parent.clientHeight;
      const mob = isMobileViewport();
      // Position the bold rolling wordmark cleanly above the portrait frame
      // so every letter reads clearly while the portrait overlaps its baseline.
      bw.style.top = `${H * (mob ? 0.46 : 0.37) - fs * 0.92}px`;
    };

    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  // Rolling wordmark letter transitions
  useEffect(() => {
    const bw = wordRef.current;
    if (!bw) return;

    const old = bw.querySelector(".ln:not(.gone)");
    const ln = document.createElement("div");
    ln.className = "ln wait";
    const word = HERO_WORDS[mode];
    const isFirst = !old;
    ln.innerHTML = [...word]
      .map(
        (ch, i) =>
          `<span><i style="--d:${(isFirst ? 0.06 : 0.16) + i * 0.038}s">${ch}</i></span>`
      )
      .join("");
    bw.appendChild(ln);

    if (old) {
      old.querySelectorAll("i").forEach((el, i) => {
        (el as HTMLElement).style.setProperty("--d", `${i * 0.032}s`);
      });
      old.classList.add("gone");
      window.setTimeout(() => old.remove(), 1200);
    }

    const r1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => ln.classList.remove("wait"));
    });

    return () => cancelAnimationFrame(r1);
  }, [mode]);

  // Sliding toggle knob positioning
  useLayoutEffect(() => {
    const updateKnob = () => {
      const btn = btnRefs.current[mode];
      const knob = knobRef.current;
      if (!btn || !knob) return;
      knob.style.width = `${btn.offsetWidth}px`;
      knob.style.transform = `translateX(${btn.offsetLeft - 5}px)`;
    };
    updateKnob();
    document.fonts?.ready.then(updateKnob);
    window.addEventListener("resize", updateKnob);
    return () => window.removeEventListener("resize", updateKnob);
  }, [mode]);

  // Subtle auto-switch until user interacts
  useEffect(() => {
    if (!autoSwitch || reduced) return;
    const t1 = window.setTimeout(() => {
      if (getStickyProgress(secRef.current) < 0.6) setMode(1);
    }, 1800);
    const interval = window.setInterval(() => {
      if (getStickyProgress(secRef.current) < 0.6) {
        setMode((prev) => (prev === 0 ? 1 : 0));
      }
    }, 3200);
    return () => {
      window.clearTimeout(t1);
      window.clearInterval(interval);
    };
  }, [autoSwitch, reduced]);

  // Scroll parallax for wordmark and overlay elements
  useEffect(() => {
    let rafId = 0;
    const onFrame = () => {
      const p = getStickyProgress(secRef.current);
      const bw = wordRef.current;
      if (bw) {
        bw.style.transform = reduced
          ? "none"
          : `translateY(${p * -18}vh) scale(${1 - p * 0.08})`;
        bw.style.opacity = String(Math.max(0, 1 - p * 1.2));
      }
      const lay = overlayRef.current;
      if (lay) {
        const f = 1 - seg(p, 0.14, 0.56);
        lay.style.opacity = String(f);
        lay.style.transform = reduced ? "none" : `translateY(${-p * 110}px)`;
      }
      rafId = requestAnimationFrame(onFrame);
    };
    rafId = requestAnimationFrame(onFrame);
    return () => cancelAnimationFrame(rafId);
  }, [reduced]);

  const selectMode = (next: 0 | 1) => {
    setAutoSwitch(false);
    setMode(next);
  };

  return (
    <section id="home" ref={secRef} aria-label="Introduction">
      <div className="stk">
        {/* Giant rolling Bricolage wordmark behind portrait */}
        <div className="hero-wordmark" ref={wordRef} aria-hidden="true" />

        {/* Portrait cut-out */}
        <motion.div
          className="hero-portrait-wrap"
          initial={reduced ? false : { opacity: 0, y: 24, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, ease: MOTION_EASE }}
        >
          <div className="hero-portrait-frame">
            {/* Shifting colour glow behind the cut-out */}
            <span className="hero-aura" aria-hidden="true" data-keep />
            {/* Colour cut-out, with a black-and-white copy that fades in and out over it */}
            <img
              className="hero-cut"
              src="/images/portrait-cut.webp"
              alt={`${PROFILE.name} — portrait`}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              draggable={false}
            />
            <img
              className="hero-cut hero-cut--mono"
              src="/images/portrait-cut.webp"
              alt=""
              aria-hidden="true"
              decoding="async"
              draggable={false}
            />
          </div>
        </motion.div>

        {/* Bottom-left toggle pill */}
        <div className="hero-toggle" role="tablist" aria-label="Hero wordmark mode">
          <span className="knob" ref={knobRef} aria-hidden="true" />
          <button
            ref={(el) => {
              btnRefs.current[0] = el;
            }}
            className={mode === 0 ? "on" : undefined}
            onClick={() => selectMode(0)}
            role="tab"
            aria-selected={mode === 0}
          >
            <PenTool size={15} />
            Designer
          </button>
          <button
            ref={(el) => {
              btnRefs.current[1] = el;
            }}
            className={mode === 1 ? "on" : undefined}
            onClick={() => selectMode(1)}
            role="tab"
            aria-selected={mode === 1}
          >
            <FolderKanban size={15} />
            Portfolio
          </button>
        </div>
        <div
          className="hero-toggle-hint"
          style={{ opacity: autoSwitch ? 1 : 0 }}
        >
          tap to switch
        </div>

        {/* Scroll line indicator */}
        <div className="hero-scroll mono" aria-hidden="true">
          <span />
          Scroll
        </div>

        {/* Headline, stats, and floating chips */}
        <div
          ref={overlayRef}
          className="absolute inset-0 z-[800] pointer-events-none [&>*]:pointer-events-auto"
        >
          <motion.div
            className="hero-copy-left"
            initial={reduced ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.78, delay: 0.22, ease: MOTION_EASE }}
          >
            <h1>
              {PROFILE.heroHeadlineTop}
              <br />
              <span>{PROFILE.heroHeadlineBottom}</span>
            </h1>
            <div className="hero-availability">
              <i aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>
          </motion.div>

          <motion.div
            className="hero-stats"
            initial={reduced ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.78, delay: 0.38, ease: MOTION_EASE }}
          >
            {PROFILE.stats.map((stat) => (
              <div key={stat.label}>
                <b>{stat.value}</b>
                <small>{stat.label}</small>
              </div>
            ))}
          </motion.div>

          <motion.div
            className="hero-chip c1"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.52, ease: MOTION_EASE }}
          >
            <i>✦</i>
            <span>Research → Interface</span>
          </motion.div>

          <motion.div
            className="hero-chip c2"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.65, ease: MOTION_EASE }}
          >
            <i className="green" />
            <span>Designing now</span>
          </motion.div>

          <motion.div
            className="hero-chip c3"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.78, ease: MOTION_EASE }}
          >
            <i>★</i>
            <span>Design + code</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
