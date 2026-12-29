"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { clamp, easeOutCubic, lerp } from "@/lib/utils";
import { BrandLogo } from "@/components/ui/BrandLogo";

interface FooterProps {
  onOpenIdentity: () => void;
}

const AMP = [1.5, 0.55, 1.9, 0.85, 1.35, 1.75, 0.65, 1.25, 1.45];

export function Footer({ onOpenIdentity }: FooterProps) {
  const bigRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [time, setTime] = useState("—");

  useEffect(() => {
    const updateClock = () => {
      try {
        setTime(
          new Date().toLocaleTimeString("en-IN", {
            timeZone: PROFILE.timezone,
            hour: "2-digit",
            minute: "2-digit",
          })
        );
      } catch {
        setTime("");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      const f = bigRef.current;
      if (f) {
        const r = f.getBoundingClientRect();
        const q = clamp(
          1 - (r.bottom - window.innerHeight + 40) / (window.innerHeight * 0.78)
        );
        letterRefs.current.forEach((span, i) => {
          if (!span) return;
          const k = lerp(0.2, 1, easeOutCubic(q)) + AMP[i % AMP.length] * Math.sin(q * Math.PI) * 0.45;
          span.style.transform = `scaleY(${k.toFixed(3)})`;
        });
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <BrandLogo size={34} />
            <span className="text-sm font-medium text-white/80">
              {PROFILE.name}
            </span>
          </div>
          <div className="footer-mail">
            {PROFILE.email ? (
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            ) : (
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                Say hi on LinkedIn
              </a>
            )}
            <small>
              {PROFILE.location} · {time} IST
            </small>
          </div>
        </div>

        <div>
          <h6>Work</h6>
          {PROJECTS.filter((p) => p.mockup !== "wip").map((p) => (
            <a key={p.id} href="#work">
              {p.title}
            </a>
          ))}
        </div>

        <div>
          <h6>Elsewhere</h6>
          {PROFILE.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noreferrer" : undefined}
            >
              {s.label}
            </a>
          ))}
        </div>

        <div>
          <h6>Identity</h6>
          <button className="ft-link" onClick={onOpenIdentity}>
            Developer avatar
          </button>
          {PROFILE.email ? <a href={`mailto:${PROFILE.email}`}>Email</a> : <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          <a href="#work">Selected Work</a>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>

      <div ref={bigRef} className="footer-big" aria-hidden="true">
        {PROFILE.wordmark.split("").map((char, i) => (
          <span
            key={i}
            ref={(el) => {
              letterRefs.current[i] = el;
            }}
          >
            {char}
          </span>
        ))}
      </div>

      <div className="footer-bottom">
        <span>UI/UX Designer · Front end · Security-minded</span>
        <span>© 2026 {PROFILE.name}</span>
      </div>
    </footer>
  );
}
