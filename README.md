# Kshiteesh Pandey | UI/UX Designer portfolio

Next.js (App Router), React, TypeScript, Tailwind CSS, GSAP, Framer Motion, Lenis and three.js.
Same design and animations as the original portfolio, with the content rewritten for UI/UX roles.

## Run locally
```bash
cd ~/Desktop/"Personal Portfolio"/personal-portfolio-uiux
npm install
npm run dev
```
Open http://localhost:3000

## Sections
1. Loader: stacked skill pills and a counter to 100 (once per browser session)
2. Hero: rolling DESIGNER / PORTFOLIO wordmark and portrait
3. Doors: one door per skill; hover or tap to open
4. Selected work: sticky folder stack with case study drawers; covers tilt in 3D under the cursor
5. Inside one screen: a three.js screen that splits into wireframe, layout and visual layers as you scroll (three.js loads only when this section is near)
6. My process: six stages, morphing into the 16-tool dial
7. Studios that shaped how I design: notes pinned on a dotted world map
8. Contact and footer

## Edit the content
All text is in `src/data/portfolio.ts`. Lines marked CONFIRM are drafts: check them before sharing the link.
To add a real case study, replace one of the two placeholder projects (mockup "wip").

## Motion
Lenis smooth scrolling, split-word 3D heading reveals, 3D hover tilt and magnetic buttons live in `src/components/ui/MotionLayer.tsx`. All motion is turned off for visitors who ask their system for reduced motion.
