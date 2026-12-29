"use client";

import { useEffect, useRef, useState } from "react";
import type { LayersScene } from "./layersScene";
import { getStickyProgress, seg } from "@/lib/utils";

const STEPS = [
  { n: "01", name: "Wireframe", text: "Structure and hierarchy. Where things go, before what they look like." },
  { n: "02", name: "Layout & type", text: "Real words, a type scale and a grid. The page starts to read." },
  { n: "03", name: "Visual", text: "Colour, imagery and states. Every choice traces back to a decision below it." },
];

// Oryzo-style scroll scene: one 3D screen splits into its three design layers and comes back together.
export function Layers() {
  const secRef = useRef<HTMLElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<LayersScene | null>(null);
  const [step, setStep] = useState(-1);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const sec = secRef.current;
    const host = hostRef.current;
    if (!sec || !host) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;
    let raf = 0;

    const update = () => {
      raf = 0;
      const p = reduced ? 0.5 : getStickyProgress(sec);
      sceneRef.current?.setProgress(p);
      const s = p < 0.12 ? -1 : p < 0.24 ? 0 : p < 0.36 ? 1 : p < 0.7 ? 2 : 2;
      setStep(s);
      setDone(seg(p, 0.86, 0.95) > 0.5);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // Load three.js only when the section gets close.
    const loadIo = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting || sceneRef.current) return;
        loadIo.disconnect();
        const [{ createLayersScene }] = await Promise.all([import("./layersScene"), document.fonts?.ready]);
        if (cancelled) return;
        const font = getComputedStyle(document.body).fontFamily;
        sceneRef.current = createLayersScene(host, font);
        update();
      },
      { rootMargin: "120% 0px" }
    );
    loadIo.observe(sec);

    // Render loop runs only while the section is on screen.
    const activeIo = new IntersectionObserver(([e]) => sceneRef.current?.setActive(e.isIntersecting && !reduced));
    activeIo.observe(host);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      sceneRef.current?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    const onResize = () => sceneRef.current?.resize();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    update();

    return () => {
      cancelled = true;
      loadIo.disconnect();
      activeIo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  return (
    <section className="layers" ref={secRef} aria-label="How a screen is designed">
      <div className="layers__stk">
        <div className="layers__copy">
          <p className="layers__kicker">Inside one screen</p>
          <h2 className="layers__title" data-split>
            Every screen is three layers of decisions.
          </h2>
          <ol className="layers__steps">
            {STEPS.map((s, i) => (
              <li key={s.n} className={i <= step ? (i === step ? "is-on" : "is-past") : undefined}>
                <span className="layers__n">{s.n}</span>
                <div>
                  <b>{s.name}</b>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className={`layers__done ${done ? "is-on" : ""}`}>One screen. Three layers. Nothing decorative.</p>
        </div>
        <div className="layers__canvas" ref={hostRef} aria-hidden="true" />
      </div>
    </section>
  );
}
