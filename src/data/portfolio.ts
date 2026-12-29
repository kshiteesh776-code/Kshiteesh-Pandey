export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  platform: string;
  year: string;
  status: string;
  summary: string;
  metric: string;
  metricLabel: string;
  accent: string;
  gradient: [string, string, string];
  stack: string[];
  role: string;
  challenge: string;
  solution: string;
  securityNotes: string[];
  outcomes: { label: string; value: string }[];
  repoUrl: string;
  liveUrl: string;
  mockup: "sentinel" | "cloudpulse" | "vaultauth" | "netscope" | "devforge" | "cipherchat" | "rulers" | "oryzo" | "wip" | "spider" | "flip";
}

export interface ExperienceItem {
  id: string;
  org: string;
  markKey: "C" | "S" | "A" | "F" | "O" | "E";
  color: string;
  accentGradient: string;
  type: string;
  years: string;
  role: string;
  location: string;
  duration: string;
  about: string;
  keyBuildTitle: string;
  keyBuildBody: string;
  metric: string;
  metricLabel: string;
  tags: string[];
}

export interface ToolkitItem {
  id: string;
  name: string;
  category: string;
  description: string;
  experience: string;
}

export interface CollaboratorNote {
  id: string;
  name: string;
  role: string;
  initials: string;
  color: string;
  accentLight: string;
  quote: string;
  city: string;
  /** Position on 1000x480 world map dot grid */
  xy: [number, number];
  /** Pinned card anchor on 1000x480 map */
  pin: [number, number];
  angle: number;
  tag: string;
}

// CONFIRM: lines marked CONFIRM are drafts. Check them before you share the portfolio link.
export const PROFILE = {
  name: "Kshiteesh Pandey",
  firstName: "Kshiteesh",
  wordmark: "KSHITEESH",
  tagline: "UI/UX Designer who also writes the front end",
  heroHeadlineTop: "I design the interface.",
  heroHeadlineBottom: "I ship the experience.",
  availability: "Kshiteesh Pandey · open to UI/UX roles",
  // Add your email address here to show the email buttons. Left empty, the site links to LinkedIn instead.
  email: "kshiteesh776@gmail.com",
  linkedin: "https://www.linkedin.com/in/kshiteesh-pandey/",
  location: "India",
  timezone: "Asia/Kolkata",
  photo: "/images/photo-1.webp",
  avatar: "/images/avatar.webp",
  heroWords: ["DESIGNER", "PORTFOLIO"] as const,
  stats: [
    { value: "UI/UX", label: "design focus" },
    { value: "Figma", label: "to front end" },
    { value: "Secure", label: "by design" },
  ],
  chips: [
    { icon: "✦", label: "Research → Interface" },
    { icon: "dot", label: "Designing now" },
    { icon: "★", label: "Design + code" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/kshiteesh-pandey/" },
    { label: "GitHub", href: "https://github.com/kshiteesh776-code" },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "oryzo-study",
    index: "01",
    title: "Oryzo design study",
    category: "Design study",
    platform: "HTML · CSS · JS",
    // CONFIRM: year.
    year: "2026",
    status: "Study",
    summary:
      "An award-winning product site taken apart and rebuilt in code, to learn how its type, grid, spacing and motion work together.",
    metric: "1",
    metricLabel: "3D object, whole story",
    accent: "#FF5A1F",
    gradient: ["#FF9A5C", "#1D4D3A", "#123628"],
    stack: ["Design systems", "Typography", "Grid", "Motion", "Three.js"],
    role: "Design analysis and build",
    challenge:
      "Sites like oryzo.ai feel effortless, but the craft sits in decisions you cannot see: the type scale, the grid, the spacing rhythm and how each section is paced.",
    solution:
      "I documented the colour palette, type scale, grid and buttons, mapped the rhythm of every section, then rebuilt the system with one 3D object that moves through the story as you scroll. Original site by Lusion for Oryzo AI; this is a learning study, not client work.",
    securityNotes: [
      "Colour, type scale and grid documented before building",
      "Section rhythm mapped: what enters, when, and how much space it gets",
      "One hero object reused across the whole scroll story",
    ],
    outcomes: [],
    repoUrl: "",
    liveUrl: "https://oryzo.ai",
    mockup: "oryzo",
  },
  {
    id: "spider-clock",
    index: "02",
    title: "Spider Clock",
    category: "Motion design",
    platform: "SVG · GSAP",
    year: "2026",
    status: "Live",
    summary:
      "A working clock drawn as a spider on its thread. The hands sweep around the spider while web-shaped gears turn slowly behind it.",
    metric: "Live",
    metricLabel: "real-time clock",
    accent: "#E8E8E8",
    gradient: ["#6B6B6B", "#1C1C1C", "#2E2E2E"],
    stack: ["SVG", "GSAP", "MorphSVG", "HTML", "CSS", "JavaScript", "Vercel"],
    role: "Design and front end",
    challenge:
      "A clock is something everyone already knows how to read. The challenge was to give it a playful, Halloween character without making the time any harder to read.",
    solution:
      "The numerals stay large and evenly spaced, and the hands are the brightest thing on screen. The personality lives in a separate layer: a spider hanging on its thread and web gears that rotate in the background. Everything is SVG, animated with GSAP and MorphSVG, and deployed on Vercel.",
    securityNotes: [
      "Readability first: the hands are the only bright lines on screen",
      "Decorative motion kept in a background layer, behind the numerals",
      "One colour on dark grey, so the theme never fights the time",
    ],
    outcomes: [],
    repoUrl: "https://github.com/kshiteesh776-code/Spider-cock",
    liveUrl: "https://spider-cock.vercel.app/",
    mockup: "spider",
  },
  {
    id: "mix-or-match",
    index: "03",
    title: "Mix-Or-Match",
    category: "Game UI",
    platform: "HTML · CSS · JS",
    year: "2026",
    status: "Live",
    summary:
      "A Halloween card-matching game: flip sixteen cards, find the pairs and beat the 100-second timer.",
    metric: "100s",
    metricLabel: "timer to beat",
    accent: "#FF6D00",
    gradient: ["#FF9A3C", "#2A1400", "#5A2A00"],
    stack: ["HTML", "CSS", "JavaScript", "CSS 3D flips", "Vercel"],
    role: "Build and interaction",
    challenge:
      "A game needs to tell players at every moment what is happening: when to start, how much time is left, how many moves they have made, and whether they won or lost.",
    solution:
      "Clear full-screen states for start, game over and victory, with the timer and flip counter always visible above the board. Cards turn with a 3D flip so every move gets immediate feedback. Built with HTML, CSS and JavaScript from Web Dev Simplified's Mix-Or-Match tutorial, then deployed on Vercel.",
    securityNotes: [
      "Three explicit game states: Click to Start, Game Over, Victory",
      "Timer and flip count always on screen, never hidden in a menu",
      "Instant feedback on every card with a 3D flip animation",
    ],
    outcomes: [],
    repoUrl: "https://github.com/kshiteesh776-code/Flip-Game",
    liveUrl: "https://flip-game-seven.vercel.app/",
    mockup: "flip",
  },
  {
    id: "rulers-studio",
    index: "04",
    title: "Rulers Studio",
    category: "Website",
    platform: "Live site",
    // CONFIRM: year.
    year: "2026",
    status: "Live",
    summary:
      "Website for an AI video production studio, designed so a brand can see the films and book a call in under a minute.",
    metric: "5",
    metricLabel: "fields to enquire",
    accent: "#C8F560",
    gradient: ["#D9FF7A", "#1A1F0C", "#2E3A10"],
    stack: ["Information architecture", "Lead capture UX", "Responsive design", "Next.js", "React"],
    // CONFIRM: your role.
    role: "UI/UX design and front end",
    challenge:
      "Brands land on the site from an ad or a referral. They decide in seconds whether the studio is good enough, and a long enquiry form loses them.",
    solution:
      "The films come first, every section ends in one clear action, and the enquiry form asks only what the studio needs to reply: name, phone, email, service and budget. Visitors who prefer to talk get a book-a-call flow.",
    securityNotes: [
      "One primary action per section: Start a project",
      "Five-field lead form instead of a long brief",
      "Book-a-call flow for visitors who would rather talk",
      "Responsive layouts and SEO metadata for every page",
    ],
    outcomes: [],
    repoUrl: "",
    liveUrl: "https://rulersstudio.com",
    mockup: "rulers",
  },
];

// The six stages of the design process, shown in the "My process" section.
export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "understand",
    org: "Understand",
    markKey: "A",
    color: "#5B3DF5",
    accentGradient: "linear-gradient(150deg,#5B3DF5,#2A16A8)",
    type: "Research",
    years: "Day 1",
    role: "Understand the problem",
    location: "Interviews · Audits · Competitors",
    duration: "First few days",
    about:
      "Talk to users and the business, audit what exists, and study competitors. The problem gets written down in one sentence before anything is drawn.",
    keyBuildTitle: "On Rulers Studio.",
    keyBuildBody:
      "The real problem was not the visuals: brands left before they ever reached the enquiry form.",
    metric: "1",
    metricLabel: "sentence problem",
    tags: ["Interviews", "Audit", "Competitors"],
  },
  {
    id: "map",
    org: "Map",
    markKey: "S",
    color: "#C93712",
    accentGradient: "linear-gradient(150deg,#E2552A,#8A2406)",
    type: "Flows",
    years: "Week 1",
    role: "Map every path",
    location: "User flows · Information architecture",
    duration: "Before wireframes",
    about:
      "Every route a person can take through the product, and every place they could get stuck or give up.",
    keyBuildTitle: "Shortest path wins.",
    keyBuildBody:
      "Each flow is cut until a first-time visitor reaches their goal with the fewest decisions.",
    metric: "IA",
    metricLabel: "before pixels",
    tags: ["User flows", "Sitemaps", "Journeys"],
  },
  {
    id: "wireframe",
    org: "Wireframe",
    markKey: "C",
    color: "#0B7D56",
    accentGradient: "linear-gradient(150deg,#16A06F,#06492F)",
    type: "Structure",
    years: "Week 1 to 2",
    role: "Wireframe the structure",
    location: "Low fidelity · Layout · Hierarchy",
    duration: "Fast iterations",
    about:
      "Grey boxes and real words. Testing structure and hierarchy while changes still cost minutes, not days.",
    keyBuildTitle: "Words before colour.",
    keyBuildBody:
      "Real copy goes into wireframes early, because layout problems are usually content problems.",
    metric: "Lo-fi",
    metricLabel: "cheap to change",
    tags: ["Wireframes", "Hierarchy", "Content"],
  },
  {
    id: "system",
    org: "Design system",
    markKey: "F",
    color: "#2F55FF",
    accentGradient: "linear-gradient(150deg,#3754FA,#14248F)",
    type: "Visual",
    years: "Week 2 to 3",
    role: "Build the design system",
    location: "Type · Colour · Spacing · Components",
    duration: "Reusable foundations",
    about:
      "A type scale, colour tokens, an 8pt spacing grid and components, so every screen speaks the same language.",
    keyBuildTitle: "Learned from the best.",
    keyBuildBody:
      "The Oryzo study taught me how much of a premium feel comes from a strict type scale and spacing rhythm.",
    metric: "8pt",
    metricLabel: "spacing grid",
    tags: ["Tokens", "Components", "Figma"],
  },
  {
    id: "prototype",
    org: "Prototype",
    markKey: "O",
    color: "#C98A00",
    accentGradient: "linear-gradient(150deg,#F2B705,#9E6C00)",
    type: "Testing",
    years: "Week 3",
    role: "Prototype and test",
    location: "Clickable flows · Motion · Feedback",
    duration: "Test with real people",
    about:
      "Clickable prototypes with the key interactions and transitions, put in front of real people before a line of production code.",
    keyBuildTitle: "Motion with a job.",
    keyBuildBody:
      "Every transition must explain what changed. If it only decorates, it gets cut.",
    metric: "Test",
    metricLabel: "before build",
    tags: ["Prototyping", "Usability", "Motion"],
  },
  {
    id: "build",
    org: "Build & hand-off",
    markKey: "E",
    color: "#141414",
    accentGradient: "linear-gradient(150deg,#2C2C2C,#0A0A0A)",
    type: "Delivery",
    years: "Week 4",
    role: "Build and hand off",
    location: "React · Next.js · Specs",
    duration: "Design that ships",
    about:
      "I write front-end code, so specs are realistic and hand-off is clean. Often I build the interface myself.",
    keyBuildTitle: "Security-minded.",
    keyBuildBody:
      "My cybersecurity background means permissions, errors and privacy settings are designed so the safe action is the easy one.",
    metric: "1:1",
    metricLabel: "design to code",
    tags: ["React", "Next.js", "Hand-off"],
  },
];

// CONFIRM: keep only the tools and skills you actually use.
export const TOOLKIT: ToolkitItem[] = [
  { id: "figma", name: "Figma", category: "Design", description: "Wireframes, high-fidelity screens, components and prototypes.", experience: "Core · Daily" },
  { id: "research", name: "Research", category: "UX", description: "User interviews, audits and competitor analysis before any pixel.", experience: "Every project" },
  { id: "flows", name: "User flows", category: "UX", description: "Mapping every path through a product and where people get stuck.", experience: "Every project" },
  { id: "wireframes", name: "Wireframes", category: "Structure", description: "Fast low-fidelity layouts to test hierarchy and content.", experience: "Core" },
  { id: "system", name: "Design systems", category: "Visual", description: "Type scales, colour tokens, spacing grids and components.", experience: "Core" },
  { id: "typography", name: "Typography", category: "Visual", description: "Type scales and rhythm that make a layout feel calm.", experience: "Core" },
  { id: "prototype", name: "Prototyping", category: "Interaction", description: "Clickable flows and transitions to test before building.", experience: "Core" },
  { id: "a11y", name: "Accessibility", category: "Quality", description: "Contrast, focus states, keyboard paths and reduced motion.", experience: "Every screen" },
  { id: "react", name: "React", category: "Front end", description: "Turning designs into real, interactive components.", experience: "Daily" },
  { id: "nextjs", name: "Next.js", category: "Front end", description: "Fast production sites like the one you are reading.", experience: "Daily" },
  { id: "typescript", name: "TypeScript", category: "Front end", description: "Typed components that match the design system.", experience: "Daily" },
  { id: "tailwind", name: "Tailwind CSS", category: "Styling", description: "Design tokens mapped straight into code.", experience: "Daily" },
  { id: "motion", name: "Framer Motion", category: "Motion", description: "Interface transitions that explain what changed.", experience: "Production" },
  { id: "gsap", name: "GSAP", category: "Motion", description: "Scroll-driven stories, like the sections on this page.", experience: "Production" },
  { id: "git", name: "Git", category: "Hand-off", description: "Clean collaboration with developers through pull requests.", experience: "Daily" },
  { id: "security", name: "Security", category: "Background", description: "Designing permissions, errors and privacy the safe way.", experience: "Background" },
];

// Studios whose work shaped how I design, pinned where they are based.
// CONFIRM: these are your takeaways. Rewrite them in your own words.
export const COLLABORATOR_NOTES: CollaboratorNote[] = [
  {
    id: "note-1",
    name: "Rulers Studio",
    role: "AI video studio · I designed their site",
    initials: "RS",
    color: "#3B4A12",
    accentLight: "#C8F560",
    quote: "Designing for people who arrive from an ad taught me to show the work first and ask for very little.",
    city: "India",
    xy: [707, 227],
    pin: [718, 396],
    angle: -5,
    tag: "Lead UX",
  },
  {
    id: "note-2",
    name: "Lusion",
    role: "3D web studio · Oryzo AI",
    initials: "LU",
    color: "#C93712",
    accentLight: "#FF8A5C",
    quote: "One object can carry a whole page if every section gives it a new reason to move.",
    city: "Bristol",
    xy: [478, 86],
    pin: [565, 315],
    angle: 5,
    tag: "WebGL",
  },
  {
    id: "note-3",
    name: "Basement Studio",
    role: "Digital studio",
    initials: "BS",
    color: "#141414",
    accentLight: "#6B6B6B",
    quote: "A studio site can be loud and still be easy to use, as long as the navigation stays boring.",
    city: "Buenos Aires",
    xy: [321, 413],
    pin: [418, 290],
    angle: -4,
    tag: "Personality",
  },
  {
    id: "note-4",
    name: "Locomotive",
    role: "Digital agency",
    initials: "LO",
    color: "#2F55FF",
    accentLight: "#8CA2FF",
    quote: "Smooth scrolling only works when the content underneath is already clear.",
    city: "Montreal",
    xy: [279, 109],
    pin: [276, 338],
    angle: 6,
    tag: "Scroll",
  },
  {
    id: "note-5",
    name: "Resn",
    role: "Interactive studio",
    initials: "RE",
    color: "#C98A00",
    accentLight: "#FFD45A",
    quote: "Play is a feature. A small interaction people want to repeat makes a brand memorable.",
    city: "Wellington",
    xy: [974, 438],
    pin: [876, 326],
    angle: -4,
    tag: "Play",
  },
  {
    id: "note-6",
    name: "Active Theory",
    role: "Interactive studio",
    initials: "AT",
    color: "#5B3DF5",
    accentLight: "#A898FF",
    quote: "Interaction should feel physical: things have weight, momentum and a reason to respond.",
    city: "Los Angeles",
    xy: [154, 152],
    pin: [126, 330],
    angle: -6,
    tag: "Interaction",
  },
];
