"use client";

import { useState } from "react";

// "Behind the doors": one door per skill. Hover, focus or tap to open.
const DOORS = [
  {
    id: "research",
    plaque: ["UX", "Research"],
    color: "#22324F",
    groove: "#1A2840",
    room: "#0E1626",
    title: "I start by listening.",
    text: "Interviews, audits and competitor research, sorted until the real problem fits in one sentence.",
    art: "notes",
  },
  {
    id: "ui",
    plaque: ["UI", "Design"],
    color: "#4A3442",
    groove: "#3B2935",
    room: "#1C1219",
    title: "Then I make it clear.",
    text: "Type scales, colour, spacing and components that make every screen feel like the same product.",
    art: "type",
  },
  {
    id: "proto",
    plaque: ["Proto", "typing"],
    color: "#7A8B70",
    groove: "#67775E",
    room: "#151B12",
    title: "Then I make it move.",
    text: "Clickable prototypes and transitions that explain what changed, tested before anything is built.",
    art: "toggle",
  },
  {
    id: "code",
    plaque: ["Front", "end"],
    color: "#B4592E",
    groove: "#9C4A24",
    room: "#22110A",
    title: "And I can build it.",
    text: "React and Next.js, so the design that ships is the design that was approved.",
    art: "code",
  },
] as const;

function Art({ kind }: { kind: (typeof DOORS)[number]["art"] }) {
  const [on, setOn] = useState(true);
  if (kind === "notes")
    return (
      <div className="dr-art dr-notes">
        <i style={{ background: "#FFD45A", ["--r" as string]: "-6deg" }}>Too many fields</i>
        <i style={{ background: "#9FE0B4", ["--r" as string]: "4deg" }}>Where is the price?</i>
        <i style={{ background: "#A898FF", ["--r" as string]: "-2deg" }}>Show work first</i>
      </div>
    );
  if (kind === "type")
    return (
      <div className="dr-art dr-type">
        <span style={{ fontSize: 40 }}>Aa</span>
        <span style={{ fontSize: 26 }}>Aa</span>
        <span style={{ fontSize: 17 }}>Aa</span>
        <div className="dr-sw">
          <i style={{ background: "#2F55FF" }} />
          <i style={{ background: "#F4F2EE" }} />
          <i style={{ background: "#111" }} />
        </div>
      </div>
    );
  if (kind === "toggle")
    return (
      <div className="dr-art dr-toggle">
        <button
          type="button"
          className={on ? "on" : ""}
          onClick={(e) => {
            e.stopPropagation();
            setOn(!on);
          }}
          aria-pressed={on}
          aria-label="Try the switch"
        >
          <span />
        </button>
        <small>{on ? "Notifications on" : "Notifications off"}</small>
      </div>
    );
  return (
    <div className="dr-art dr-code">
      <span><b>&lt;Button</b> variant=&quot;primary&quot;<b>&gt;</b></span>
      <span>&nbsp;&nbsp;Book a call</span>
      <span><b>&lt;/Button&gt;</b></span>
    </div>
  );
}

export function Doors() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section className="doors" id="doors" aria-label="What I do">
      <div className="doors__wall">
        <h2 className="doors__title" data-split>The work happens behind the doors.</h2>
        <p className="doors__sub">Hover or tap a door to see what I do in each part of a project.</p>
        <div className="doors__row">
          {DOORS.map((d) => {
            const isOpen = open === d.id;
            return (
              <div
                key={d.id}
                className={`door ${isOpen ? "is-open" : ""}`}
                style={{ ["--door" as string]: d.color, ["--groove" as string]: d.groove, ["--room" as string]: d.room }}
                onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(d.id)}
                onPointerLeave={(e) => e.pointerType === "mouse" && setOpen((o) => (o === d.id ? null : o))}
              >
                <div className="door__frame" data-tilt="7">
                  <div className="door__room">
                    <Art kind={d.art} />
                    <h3>{d.title}</h3>
                    <p>{d.text}</p>
                  </div>
                  <button
                    type="button"
                    className="door__leaf"
                    aria-expanded={isOpen}
                    aria-label={`${d.plaque.join(" ")}: ${isOpen ? "close" : "open"} door`}
                    onClick={() => setOpen(isOpen ? null : d.id)}
                  >
                    <span className="door__panel" />
                    <span className="door__plaque">
                      {d.plaque[0]}
                      <br />
                      {d.plaque[1]}
                    </span>
                    <span className="door__handle" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <div className="doors__floor" />
      </div>
    </section>
  );
}
