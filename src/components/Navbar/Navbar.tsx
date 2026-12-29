"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { PROFILE } from "@/data/portfolio";
import { getStickyProgress, isMobileViewport, smoothScrollTo } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "work", label: "Work", href: "#work" },
  { id: "idea", label: "Process", href: "#idea" },
  { id: "skills", label: "Toolkit", href: "#idea" },
  { id: "people", label: "Studios", href: "#people" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [active, setActive] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const pillRef = useRef<HTMLSpanElement>(null);

  const updatePill = (id: string) => {
    const el = linkRefs.current[id];
    const pill = pillRef.current;
    if (!el || !pill) return;
    pill.style.width = `${el.offsetWidth}px`;
    pill.style.transform = `translateX(${el.offsetLeft}px)`;
  };

  useLayoutEffect(() => {
    updatePill(active);
  }, [active]);

  useEffect(() => {
    const onScroll = () => {
      let current = "home";
      for (const item of NAV_ITEMS) {
        const targetId = item.id === "skills" ? "idea" : item.id;
        const sec = document.getElementById(targetId);
        if (!sec) continue;
        if (sec.getBoundingClientRect().top >= window.innerHeight * 0.45) continue;
        if (item.id === "skills" && getStickyProgress(sec) < 0.545) continue;
        current = item.id;
      }
      setActive((prev) => (prev === current ? prev : current));
    };

    const onResize = () => updatePill(active);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();
    document.fonts?.ready.then(() => updatePill(active));
    requestAnimationFrame(() => updatePill(active));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [active]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    isMobile = false
  ) => {
    if (isMobile) {
      e.preventDefault();
      setMenuOpen(false);
      const map: Record<string, string> = {
        home: "home",
        work: "mwork",
        idea: "mxp",
        skills: "msk",
        people: "mpeople",
        contact: "mct",
      };
      const el = document.getElementById(map[id] || id);
      smoothScrollTo(el);
      return;
    }

    if (id === "skills") {
      e.preventDefault();
      const s = document.getElementById("idea");
      if (s && !isMobileViewport()) {
        smoothScrollTo(s.offsetTop + (s.offsetHeight - window.innerHeight) * 0.72);
      } else {
        smoothScrollTo(document.getElementById("msk"));
      }
    } else if (id === "idea") {
      e.preventDefault();
      const s = document.getElementById("idea");
      if (s && !isMobileViewport()) {
        smoothScrollTo(s.offsetTop + (s.offsetHeight - window.innerHeight) * 0.04);
      }
    }
  };

  return (
    <>
      <header className="hd">
        <a className="brand-pill" href="#home" aria-label={PROFILE.name}>
          <BrandLogo size={30} />
          <span>{PROFILE.name}</span>
        </a>

        <nav className="nav-pill-bar" aria-label="Primary navigation">
          <span ref={pillRef} className="nav-active-pill" aria-hidden="true" />
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              ref={(node) => {
                linkRefs.current[item.id] = node;
              }}
              className={active === item.id ? "on" : undefined}
              onClick={(e) => handleNavClick(e, item.id, false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a className="cta-pill" href="#contact" data-magnetic>
          <i aria-hidden="true" />
          <span>Let&apos;s talk</span>
        </a>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {NAV_ITEMS.map((item, idx) => (
              <motion.a
                key={item.id}
                href={item.href}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * idx, duration: 0.35 }}
                onClick={(e) => handleNavClick(e, item.id, true)}
              >
                {item.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
