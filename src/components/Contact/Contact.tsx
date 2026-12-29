"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Copy, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { clamp, getStickyProgress, seg } from "@/lib/utils";

interface ContactProps {
  onOpenIdentity: () => void;
  onCopyEmail: () => void;
}

export function Contact({ onOpenIdentity, onCopyEmail }: ContactProps) {
  const secRef = useRef<HTMLElement>(null);
  const avatarRowRef = useRef<HTMLDivElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const sec = secRef.current;
      if (sec) {
        const r = sec.getBoundingClientRect();
        if (r.bottom >= 0 && r.top <= window.innerHeight) {
          const p = getStickyProgress(sec);

          const q = seg(p, 0, 0.25);
          if (avatarRowRef.current) {
            avatarRowRef.current.style.opacity = String(q);
            avatarRowRef.current.style.transform = `translateX(-50%) scale(${0.75 + 0.25 * q})`;
          }

          const headP = seg(p, 0, 0.36);
          const ws = wordRefs.current.filter(Boolean) as HTMLSpanElement[];
          const n = ws.length;
          ws.forEach((w, i) => {
            const k = clamp(headP * (n + 3) - i, 0, 1);
            w.style.opacity = String(k);
            w.style.filter = k < 1 ? `blur(${(1 - k) * 8}px)` : "none";
            w.style.transform = `translateY(${(1 - k) * 12}px)`;
          });

          if (btnsRef.current) {
            btnsRef.current.style.opacity = String(seg(p, 0.28, 0.48));
          }
          if (copyRef.current) {
            copyRef.current.style.opacity = String(seg(p, 0.38, 0.56));
          }
          if (socialsRef.current) {
            socialsRef.current.style.opacity = String(seg(p, 0.48, 0.68));
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const line1 = ["Have", "something", "to", "design?"];
  const line2 = ["Let’s", "make", "it", "obvious."];

  return (
    <>
      {/* Desktop Sticky Contact Stage */}
      <section id="contact" ref={secRef} aria-label="Contact">
        <div className="stk">
          {/* Primary real portrait + interactive Cybersecurity/AWS avatar badge */}
          <div ref={avatarRowRef} className="contact-avatars" style={{ opacity: 0 }}>
            <div className="cav">
              <img src={PROFILE.photo} alt={PROFILE.name} />
              <i aria-hidden="true" />
            </div>
            <button
              onClick={onOpenIdentity}
              className="cav-alt"
              title="View my developer avatar"
              aria-label="Open my developer avatar"
            >
              <img
                src={PROFILE.avatar}
                alt="Kshiteesh Pandey illustrated developer avatar"
              />
            </button>
          </div>

          <h2 className="contact-heading">
            {line1.map((word, i) => (
              <span
                key={`l1-${i}`}
                ref={(el) => {
                  wordRefs.current[i] = el;
                }}
                className="word-reveal mr-[0.22em]"
              >
                {word}
              </span>
            ))}
            <span className="g2">
              {line2.map((word, i) => (
                <span
                  key={`l2-${i}`}
                  ref={(el) => {
                    wordRefs.current[line1.length + i] = el;
                  }}
                  className="word-reveal mr-[0.22em]"
                >
                  {word}
                </span>
              ))}
            </span>
          </h2>

          <div ref={btnsRef} className="contact-btns" style={{ opacity: 0 }}>
            {PROFILE.email ? (
              <>
                <a className="btn-pill dark" href={`mailto:${PROFILE.email}`} data-magnetic>
                  Email {PROFILE.firstName} <ArrowRight size={15} />
                </a>
                <button className="btn-pill outline" onClick={onCopyEmail} data-magnetic>
                  <Copy size={14} /> Copy email
                </button>
              </>
            ) : (
              <a className="btn-pill dark" href={PROFILE.linkedin} target="_blank" rel="noreferrer" data-magnetic>
                Message me on LinkedIn <ArrowRight size={15} />
              </a>
            )}
            <button className="btn-pill outline" onClick={onOpenIdentity} data-magnetic>
              <Sparkles size={14} className="text-[#2F55FF]" /> My avatar
            </button>
          </div>

          <p ref={copyRef} className="contact-copy" style={{ opacity: 0 }}>
            {PROFILE.tagline}. Open to UI/UX design roles and projects. I reply within a day.
          </p>

          <div ref={socialsRef} className="contact-socials" style={{ opacity: 0 }}>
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
        </div>
      </section>

      {/* Mobile Dark Contact Card */}
      <div className="mob-only px-3 pt-4 pb-8" id="mct">
        <div className="rounded-[30px] bg-[#0E0E0E] text-white px-5 py-12 text-center">
          <div className="flex items-center justify-center mb-5">
            <div className="relative w-16 h-16 rounded-full border border-white/20 overflow-hidden bg-white">
              <img
                src={PROFILE.photo}
                alt={PROFILE.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <button
              onClick={onOpenIdentity}
              className="w-12 h-12 -ml-3 rounded-full overflow-hidden border-2 border-[#0E0E0E] ring-2 ring-[#2F55FF]/70"
              aria-label="Open my developer avatar"
            >
              <img
                src={PROFILE.avatar}
                alt="Developer avatar"
                className="w-full h-full object-cover"
              />
            </button>
          </div>

          <h2 className="text-[34px] font-medium tracking-[-0.055em] leading-[1.02]">
            Have something to design?
            <span className="block text-[#7A7A7A]">Let&apos;s make it obvious.</span>
          </h2>
          <p className="text-[13px] text-white/65 mt-3 max-w-[290px] mx-auto leading-relaxed">
            {PROFILE.tagline}
          </p>

          <div className="flex flex-wrap justify-center gap-2.5 mt-6">
            <a
              href={PROFILE.email ? `mailto:${PROFILE.email}` : PROFILE.linkedin}
              target={PROFILE.email ? undefined : "_blank"}
              rel="noreferrer"
              className="btn-pill !bg-white !text-[#0E0E0E] !py-3 !px-5 !text-xs"
            >
              {PROFILE.email ? `Email ${PROFILE.firstName}` : "Message me on LinkedIn"} <ArrowRight size={14} />
            </a>
            {PROFILE.email && (
              <button
                onClick={onCopyEmail}
                className="btn-pill !bg-transparent !text-white !shadow-[inset_0_0_0_1px_#444] !py-3 !px-4 !text-xs"
              >
                <Copy size={13} /> Copy email
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
