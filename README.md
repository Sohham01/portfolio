# Sohham Choudhary — Personal Portfolio

Personal engineering portfolio for **Sohham Choudhary** (`sohhamchoudhary.dev`), Data Science & AI undergraduate at IIM Sambalpur. Built with **Next.js 15 App Router**, **TypeScript**, a custom **Dusk Liquid Glass** design system, and an integrated web animation stack powered by **Lenis**, **GSAP ScrollTrigger**, **Vanta.js**, and **React Bits**.

## Animation & UI Architecture

- **Lenis + GSAP ScrollTrigger:** Single-frame ticker synchronization (`autoRaf: false`, driven by `gsap.ticker` with `lagSmoothing(0)` and `useLenis(ScrollTrigger.update)`) for silky wheel scroll, smooth anchor routing, choreographed entrances, and ScrollTrigger media reveals.
- **Vanta.js WebGL Dusk Fog:** Interactive Three.js WebGL fog atmosphere behind the hero that shifts its dusk palette live when switching practice lenses (`Data`, `AI / ML`, `Software`, `Product`), with automatic `prefers-reduced-motion` fallback.
- **React Bits Components:** Live-fetched `GlassSurface` (refractive Apple-style liquid-glass navigation bar), `BlurText` (word-by-word blur reveals), `SpotlightCard` (cursor-tracked glass edge illumination), `GlareHover` (specular sheen across product captures), `Magnet` (subtle magnetic CTA pull), and `CountUp` (animated verified metrics).
- **Dedicated Flagships & Case Studies:** Side-by-side interactive showcase for **Reddit Community Intelligence (RCI)** and **SalesMindAI** with full case studies (`/projects/rci`, `/projects/salesmindai`, `/projects/salesmindai/demo`).
- **Optimized Resume Transition:** `1.06 MB` fast-start `1280×720` H.264 transition video (`18×` smaller than original) synced with `lenis.stop()` / `lenis.start()`, instant poster frame, hover prefetch, white-flash dissolve into `/resume.pdf`, skip/dismiss controls, and `prefers-reduced-motion` bypass.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.
