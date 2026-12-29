"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/*
 * Site-wide motion, taken from the reference sites:
 * - Lenis smooth scrolling (rulersstudio.com), driven by the GSAP ticker so there is one animation loop
 * - 3D hover tilt on [data-tilt] elements (rotateX / rotateY, like the Rulers 3D objects)
 * - Magnetic pull on [data-magnetic] buttons
 * - Split-word 3D reveal on [data-split] headings
 * Everything is skipped for reduced-motion users; tilt and magnet only run with a mouse.
 */
export function MotionLayer() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: Array<() => void> = [];

    // Split headings into words for the 3D rise
    const splitEls = Array.from(document.querySelectorAll<HTMLElement>("[data-split]"));
    splitEls.forEach((el) => {
      if (el.dataset.splitDone) return;
      const words = (el.textContent || "").trim().split(/\s+/);
      el.setAttribute("aria-label", words.join(" "));
      el.innerHTML = words
        .map((w, i) => `<span class="sw" aria-hidden="true"><span style="--d:${i * 55}ms">${w}</span></span>`)
        .join(" ");
      el.dataset.splitDone = "1";
    });
    if (reduced) {
      splitEls.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -15% 0px" }
    );
    splitEls.forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    // Smooth scroll
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, anchors: { offset: 0 } });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    // Hold scrolling while the opening loader is on screen.
    if (document.documentElement.style.overflow === "hidden") {
      lenis.stop();
      const go = () => lenis.start();
      window.addEventListener("kp-loader-done", go, { once: true });
      cleanups.push(() => window.removeEventListener("kp-loader-done", go));
    }
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    cleanups.push(() => {
      gsap.ticker.remove(tick);
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      lenis.destroy();
    });

    if (finePointer) {
      // 3D tilt
      let tiltEl: HTMLElement | null = null;
      let raf = 0;
      let mx = 0;
      let my = 0;
      const apply = () => {
        raf = 0;
        if (!tiltEl) return;
        const r = tiltEl.getBoundingClientRect();
        const x = (mx - r.left) / r.width - 0.5;
        const y = (my - r.top) / r.height - 0.5;
        const max = Number(tiltEl.dataset.tilt) || 8;
        tiltEl.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;
        tiltEl.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
        tiltEl.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
      };
      const onMove = (e: PointerEvent) => {
        mx = e.clientX;
        my = e.clientY;
        const t = (e.target as HTMLElement).closest<HTMLElement>("[data-tilt]");
        if (t !== tiltEl) {
          if (tiltEl) {
            tiltEl.style.transform = "";
            tiltEl.classList.remove("is-tilting");
          }
          tiltEl = t;
          tiltEl?.classList.add("is-tilting");
        }
        if (tiltEl && !raf) raf = requestAnimationFrame(apply);
      };
      document.addEventListener("pointermove", onMove, { passive: true });
      cleanups.push(() => document.removeEventListener("pointermove", onMove));

      // Magnetic buttons
      const mags = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
      mags.forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = e.clientX - (r.left + r.width / 2);
          const y = e.clientY - (r.top + r.height / 2);
          el.style.transform = `translate(${x * 0.22}px, ${y * 0.3}px)`;
        };
        const leave = () => (el.style.transform = "");
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
    }

    return () => cleanups.forEach((f) => f());
  }, []);

  return null;
}
