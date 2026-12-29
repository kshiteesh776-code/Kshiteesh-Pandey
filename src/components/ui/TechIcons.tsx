import {
  Accessibility,
  Code2,
  Component,
  Figma,
  FileCode2,
  GitBranch,
  Layers,
  LayoutTemplate,
  MousePointerClick,
  Move,
  Gauge,
  ScanSearch,
  ShieldCheck,
  Type,
  Workflow,
  Zap,
} from "lucide-react";

export function ToolIcon({ id, size = 28 }: { id: string; size?: number }) {
  const props = { size, strokeWidth: 1.75 };
  switch (id) {
    case "figma":
      return <Figma {...props} color="#F24E1E" />;
    case "research":
      return <ScanSearch {...props} color="#5B3DF5" />;
    case "flows":
      return <Workflow {...props} color="#C93712" />;
    case "wireframes":
      return <LayoutTemplate {...props} color="#0B7D56" />;
    case "system":
      return <Component {...props} color="#2F55FF" />;
    case "typography":
      return <Type {...props} color="#111111" />;
    case "prototype":
      return <MousePointerClick {...props} color="#C98A00" />;
    case "a11y":
      return <Accessibility {...props} color="#0B7D56" />;
    case "react":
      return <Code2 {...props} color="#087EA4" />;
    case "nextjs":
      return <Layers {...props} color="#0E0E0E" />;
    case "typescript":
      return <FileCode2 {...props} color="#3178C6" />;
    case "tailwind":
      return <Zap {...props} color="#06B6D4" />;
    case "motion":
      return <Move {...props} color="#C9406C" />;
    case "gsap":
      return <Gauge {...props} color="#0AE448" />;
    case "git":
      return <GitBranch {...props} color="#F05032" />;
    case "security":
      return <ShieldCheck {...props} color="#2F55FF" />;
    default:
      return <Code2 {...props} color="#0E0E0E" />;
  }
}

export function ExperienceMark({ markKey }: { markKey: "C" | "S" | "A" | "F" | "O" | "E" }) {
  switch (markKey) {
    // Understand: magnifier
    case "A":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          <rect x="6" y="6" width="52" height="52" rx="16" fill="#5B3DF5" />
          <circle cx="29" cy="29" r="10" stroke="#fff" strokeWidth="4.5" />
          <path d="M36.5 36.5L46 46" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    // Map: user flow nodes
    case "S":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          <rect x="6" y="6" width="52" height="52" rx="16" fill="#FF500B" />
          <rect x="16" y="17" width="12" height="9" rx="3" fill="#fff" />
          <rect x="36" y="27.5" width="12" height="9" rx="3" fill="#fff" />
          <rect x="16" y="38" width="12" height="9" rx="3" fill="#fff" />
          <path d="M28 21.5h4a4 4 0 014 4V27M28 42.5h4a4 4 0 004-4V37" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    // Wireframe: layout boxes
    case "C":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          <rect x="6" y="6" width="52" height="52" rx="16" fill="#0B7D56" />
          <rect x="16" y="16" width="32" height="9" rx="2.5" stroke="#fff" strokeWidth="3" strokeDasharray="4 3" />
          <rect x="16" y="30" width="14" height="18" rx="2.5" fill="#fff" />
          <path d="M35 32h13M35 39h13M35 46h8" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    // Design system: components
    case "F":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          <rect x="6" y="6" width="52" height="52" rx="16" fill="#2F55FF" />
          <circle cx="23" cy="23" r="6.5" fill="#fff" />
          <rect x="35" y="16.5" width="13" height="13" rx="3.5" fill="#fff" />
          <path d="M23 35l7 12H16l7-12z" fill="#fff" />
          <rect x="35" y="35" width="13" height="13" rx="6.5" stroke="#fff" strokeWidth="3" />
        </svg>
      );
    // Prototype: cursor click
    case "O":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          <rect x="6" y="6" width="52" height="52" rx="16" fill="#F2B705" />
          <path d="M24 20l20 9-8.5 3L32 41l-8-21z" fill="#111" />
          <path d="M18 17l-3-3M24 13v-3M14 23h-3" stroke="#111" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    // Build and hand-off: code
    case "E":
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          <rect x="6" y="6" width="52" height="52" rx="16" fill="#111111" />
          <path d="M24 23l-9 9 9 9M40 23l9 9-9 9M35 19l-6 26" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
