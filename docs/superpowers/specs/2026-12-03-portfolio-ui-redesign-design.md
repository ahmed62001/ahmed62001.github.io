# Portfolio UI Redesign & Opening Intro — Design Spec

**Date:** 2026-12-03
**Workspace:** `/home/kali/Desktop/Portfolio`
**Selected Approach:** Option 1 — Precision Studio + Kinetic Curtain Intro

## Intent & Goals
- Elevate the visual identity of Ahmed Mohamed's portfolio from a standard dark-slate template to a custom-crafted **Precision Studio / Swiss-Industrial Editorial** aesthetic.
- Add a memorable, fast, accessible **Opening Intro** sequence on initial page load that reinforces Ahmed's engineering + operations + software identity and hands off smoothly into the Hero.
- Comply strictly with Vercel Web Interface Guidelines (WCAG 2.2 AA contrast, `prefers-reduced-motion`, compositor-only animations, `tabular-nums`, `overscroll-behavior: contain` on modal, `scroll-margin-top`, `color-scheme`, accessible labels/focus rings).
- Preserve 100% of verified CV and GitHub data, all 8 live demo links, Case Study modal, CV download/view, LinkedIn CTA, Copy Email with `"Copied!"` feedback, and Dark/Light theme toggle.

## Non-Goals & Constraints
- Do not deploy/publish the portfolio online yet.
- Do not fabricate projects, metrics, or placeholder copy.
- Do not add heavy 3D/WebGL dependencies that slow first paint.

## Approaches Considered
1. **Precision Studio + Kinetic Curtain Intro (Picked):** Deep obsidian dark mode (`#080A0D`) + warm ivory light mode (`#F8F7F4`), Signal Emerald (`#10B981`) + Warm Amber (`#F59E0B`), floating pill navbar, ambient hero spotlight, flagship project showcase, and a ~1.9s skippable curtain-wipe intro. Best fit for both technical and business/operations recruiters.
2. **Terminal-Native + CLI Boot Intro:** Monospace CLI boot aesthetic. Dropped because it narrows appeal for non-engineering roles (Customer Service, Data Entry, Operations).

## Key Design Decisions
- **Opening Intro (`src/components/OpeningIntro.jsx`):** Full-screen obsidian stage with corner registration marks, `CAIRO, EG · 30.0444° N`, animated `AM` monogram + `AHMED MOHAMED` wordmark, `SOFTWARE · DATA · OPERATIONS` discipline strip, `tabular-nums` progress counter + `scaleX` bar, interruptible via Skip button or `Escape`, bypassed automatically on `prefers-reduced-motion`, played once per session (`sessionStorage`) with a **Replay Intro** button in the Footer.
- **Navigation (`src/components/Navbar.jsx`):** Floating glass pill header on desktop with scroll-aware active section pill, theme toggle, social links, and high-contrast Download CV CTA.
- **Hero (`src/components/Hero.jsx`):** Asymmetric editorial showcase with subtle interactive radial spotlight, availability pulse, crisp CTAs, and upgraded Profile Dossier card with `tabular-nums` stats.
- **Projects (`src/components/ProjectsSection.jsx` & `ProjectModal.jsx`):** Spotlight visual header cards for flagship projects (`VitalsScout`, `BacktestLab`, `AlGallad`), clean bento grid for supporting apps, prominent Live Demo buttons on all 8 deployed repos, and polished modal with `overscroll-behavior: contain`.
- **Skills, Experience, Contact, Footer:** Hover-illuminated bento cards, vertical accent timeline, high-conversion Contact Hub, and Footer with Replay Intro control.
