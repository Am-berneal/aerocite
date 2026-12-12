<p align="center">
  <img src="public/aerocite-logo.png" alt="AeroCite logo" width="420">
</p>

<h1 align="center">AeroCite</h1>

<p align="center">AI-verified aircraft maintenance assistant — citation-locked, not claims-locked.</p>

<p align="center">
  <img alt="status" src="https://img.shields.io/badge/status-prototype-0077C8">
  <img alt="version" src="https://img.shields.io/badge/version-v0.1.0-003C71">
  <img alt="next.js" src="https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white">
  <img alt="react" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white">
  <img alt="typescript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white">
  <img alt="tailwind" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white">
  <img alt="framer motion" src="https://img.shields.io/badge/Framer_Motion-animated-F2A900">
  <img alt="docker" src="https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white">
  <a href="LICENSE"><img alt="license" src="https://img.shields.io/badge/license-MIT-146C2E"></a>
</p>

> **Honest status badge, on purpose:** this reads "prototype," not "production" or a
> fake coverage/CI percentage — the UI and interaction model are complete and demoable,
> but the vision/RAG backend behind it is not wired in yet (see *Notes for the demo* below).

# 🎯 What Is AeroCite?

AeroCite is an AI-powered aircraft inspection and maintenance assistant. It pairs
computer-vision defect detection — cracks, dents, corrosion — with a citation-locked
retrieval system that answers a technician's maintenance questions by pointing to the
*exact page* of the AMM/SRM it came from, and abstains out loud the moment its
confidence drops below a set threshold instead of guessing.

### The Problem We Solve

Technicians today split their time between visually inspecting aircraft structures and
manually paging through thousand-page maintenance manuals to confirm a single torque
value, tolerance, or repair step. Two failure modes show up constantly:

- **Inspection fatigue.** Subtle corrosion, hairline cracks, and early-stage dents are
  easy to miss on a visual pass, especially late in a long shift, and defects that slip
  through surface in later, more expensive checks.
- **Unverifiable AI answers.** Generic AI copilots built on top of manuals will happily
  state a torque spec or clearance limit with total confidence — but give no reliable,
  checkable page reference, and regulators (FAA/EASA) won't accept "the AI said so" as
  a basis for a sign-off. A technician still has to go find the real page anyway,
  which erases most of the time saved.

AeroCite is built around closing that second gap specifically: every answer carries a
revision-stamped citation a technician can open and verify in one tap, every flagged
or abstained answer is logged for review, and the whole citation pipeline ships with a
live, judge-runnable test suite instead of a claims-only pitch.

## ✨ Key Features

| Feature | Description | Unique? |
|---|---|---|
| 📷 Defect Scan Capture | Live camera viewfinder with ROI framing, lighting-quality feedback, and flash control for structural inspection | — |
| 🧭 Citation-Locked Q&A | Every answer to a technician's question links to the exact AMM/SRM page and revision it came from — never a bare claim | ★ Unique |
| 🚫 Confidence Abstention | Answers below a trust threshold abstain out loud instead of guessing, and surface the top candidate pages for human review | ★ Unique |
| 🔁 Revision Diff Viewer | Side-by-side comparison when a cited manual page has since been revised, with the changed clause highlighted | — |
| 🗂️ Manuals Catalog | Searchable library of AMM/SRM/handbook documents with live re-indexing status on new revisions | — |
| 🛩️ Fleet & Findings | Per-tail-number inspection timeline, severity-tagged findings, and linked source documents | — |
| 📋 Technician Review Queue | Low-confidence detections and citations routed to a sign-off queue — confirm or correct, logged either way | — |
| 📜 Audit Log | Filterable, timestamped trail of every citation, scan, and abstention for compliance review | — |
| 🧪 Live Citation-Accuracy Dashboard | Running pass/fail test suite against known question → page-number assertions, not just a claimed accuracy number | ★ Unique |
| 📤 Compliance Export | Configurable report export (period + sections) for maintenance records | — |

## 🏗️ Architecture

<p align="center">
  <img src="public/architecture-diagram.png" alt="AeroCite system architecture diagram" width="900">
</p>

AeroCite is structured as three layers with a single, deliberate seam between what
exists today and what comes next:

| Layer | Role | Code |
|---|---|---|
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" width="24"> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" width="24"> **Presentation** | All 16 routes, fully interactive. Every screen's state — filters, the review queue, abstention flow, export configuration — runs client-side against realistic mock data. Complete today. | [`app/`](app) |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" width="24"> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framermotion/framermotion-original.svg" width="24"> **UI System** | A shared, token-driven design language — motion, color, type, and spacing defined once and consumed everywhere — so new screens inherit the same feel by construction, not convention. | [`components/ui.tsx`](components/ui.tsx), [`app/globals.css`](app/globals.css) |
| 🧭🔬 **Next Step** *(not yet built)* | Vision model for defect detection + RAG pipeline for page-level manual citation — the scoped integration point where AeroCite moves from a fully-functional interaction model to a fully-functional product. | *planned* |

That boundary is drawn on purpose, not left implicit — see *Why These Choices* and
*Limitations* below.

## 🔄 How It Works

A technician's path through AeroCite follows the same loop the hackathon brief
describes — inspect, ask, verify, record — with every step designed to leave a
checkable trail:

1. **Capture.** The technician opens `/scan` and frames a structural area with the
   live viewfinder. In the target system, this frame is passed to a vision model
   trained to flag cracks, dents, and corrosion; in this prototype, it routes to a
   representative scan result.
2. **Detect & score.** `/scan/result` returns a defect classification with a
   confidence score and similar historical findings for comparison — never a bare
   "defect found" with no basis to evaluate it against.
3. **Ask & cite.** On `/ask`, a technician's question is answered with a
   revision-stamped citation pointing to the exact AMM/SRM page it came from, openable
   in one tap via `/manuals/document`.
4. **Abstain when uncertain.** If confidence on either a detection or a citation falls
   below threshold, AeroCite says so explicitly — surfacing the top candidate pages or
   comparable findings — rather than presenting a guess as fact.
5. **Route for sign-off.** Anything abstained or flagged lands in `/review`, where a
   technician confirms or corrects it; both outcomes are recorded, not silently
   dropped.
6. **Audit & export.** Every scan, citation, and decision is written to `/audit` as a
   filterable, timestamped trail, and `/settings/export` turns a selected period into a
   compliance-ready report.
7. **Verify, continuously.** Independently of any single technician's session,
   `/tests` runs a standing set of question → expected-page assertions against the
   citation pipeline, so the system's reliability is something a judge — or a future
   CI pipeline — can check directly rather than take on faith.

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [npm](https://www.npmjs.com/)

### 1. Install dependencies

```bash
npm install
```

### 2. Run the dev server

```bash
npm run dev
```

Open http://localhost:3000 — it starts on the onboarding screen, then `/home`.

### 3. Production build

```bash
npm run build
npm start
```

## 🐳 Docker Setup

```bash
docker compose up --build
```

Access at **http://localhost:3000**.

This uses [Next.js](https://nextjs.org/)'s standalone output mode (`output: "standalone"` in
`next.config.ts`) with a multi-stage [`Dockerfile`](Dockerfile), so the final image only ships
the pruned server bundle — not the full `node_modules` tree. No environment
variables are required to run the demo.

## 📁 Project Structure

| Path | Purpose |
|---|---|
| [`app/`](app) | All 16 routes — App Router pages |
| [`app/page.tsx`](app/page.tsx) | Onboarding / role select |
| [`app/home/page.tsx`](app/home/page.tsx) | Dashboard |
| [`app/scan/page.tsx`](app/scan/page.tsx) | Live camera capture (fullscreen) |
| [`app/scan/result/page.tsx`](app/scan/result/page.tsx) | Defect scan result + similar findings |
| [`app/ask/page.tsx`](app/ask/page.tsx) | Ask the Manual (citation-locked chat) |
| [`app/manuals/page.tsx`](app/manuals/page.tsx) | Manuals catalog |
| [`app/manuals/document/page.tsx`](app/manuals/document/page.tsx) | Document viewer |
| [`app/manuals/document/compare/`](app/manuals/document/compare) | Revision diff/comparison |
| [`app/review/page.tsx`](app/review/page.tsx) | Flagged-for-review queue |
| [`app/fleet/page.tsx`](app/fleet/page.tsx) | Fleet overview |
| [`app/fleet/[tail]/page.tsx`](app/fleet/%5Btail%5D/page.tsx) | Aircraft detail |
| [`app/audit/page.tsx`](app/audit/page.tsx) | Audit log |
| [`app/tests/page.tsx`](app/tests/page.tsx) | Citation-accuracy live test dashboard |
| [`app/settings/page.tsx`](app/settings/page.tsx) | Settings |
| [`app/settings/export/page.tsx`](app/settings/export/page.tsx) | Compliance report export |
| [`app/assistant/page.tsx`](app/assistant/page.tsx) | ASME × Aviation Lab desktop assistant |
| [`components/ui.tsx`](components/ui.tsx) | Shared primitives (`Card`, `Reveal`, `Stagger`, `StatRing`...) |
| [`components/AppShell.tsx`](components/AppShell.tsx) | Fullscreen vs. shell-wrapped routing |
| [`components/Sidebar.tsx`](components/Sidebar.tsx) / [`components/BottomNav.tsx`](components/BottomNav.tsx) | Desktop / mobile navigation |
| [`components/Icon.tsx`](components/Icon.tsx) | Material Symbols icon wrapper |
| [`public/aerocite-logo.png`](public/aerocite-logo.png) | Logo asset |
| [`Dockerfile`](Dockerfile) | Multi-stage standalone container build |
| [`docker-compose.yml`](docker-compose.yml) | One-command local container run |
| [`README.md`](README.md) | You are here |

## 📄 Pages

| Route | Screen | Source |
|---|---|---|
| `/` | Onboarding / role select | [`app/page.tsx`](app/page.tsx) |
| `/home` | Dashboard | [`app/home/page.tsx`](app/home/page.tsx) |
| `/scan` | Live camera capture (fullscreen) | [`app/scan/page.tsx`](app/scan/page.tsx) |
| `/scan/result` | Defect scan result + similar findings | [`app/scan/result/page.tsx`](app/scan/result/page.tsx) |
| `/ask` | Ask the Manual (citation-locked chat, abstention state) | [`app/ask/page.tsx`](app/ask/page.tsx) |
| `/manuals` | Manuals catalog (search, revision status) | [`app/manuals/page.tsx`](app/manuals/page.tsx) |
| `/manuals/document` | Document viewer (highlighted citation page) | [`app/manuals/document/page.tsx`](app/manuals/document/page.tsx) |
| `/manuals/document/compare` | Revision diff/comparison | [`app/manuals/document/compare/page.tsx`](app/manuals/document/compare/page.tsx) |
| `/review` | Flagged-for-review technician queue | [`app/review/page.tsx`](app/review/page.tsx) |
| `/fleet` | Fleet overview (ATA chapter chart) | [`app/fleet/page.tsx`](app/fleet/page.tsx) |
| `/fleet/[tail]` | Aircraft detail (findings / history / documents tabs) | [`app/fleet/[tail]/page.tsx`](app/fleet/%5Btail%5D/page.tsx) |
| `/audit` | Audit log (filterable timeline) | [`app/audit/page.tsx`](app/audit/page.tsx) |
| `/tests` | Citation-accuracy live test dashboard | [`app/tests/page.tsx`](app/tests/page.tsx) |
| `/settings` | Settings | [`app/settings/page.tsx`](app/settings/page.tsx) |
| `/settings/export` | Compliance report export | [`app/settings/export/page.tsx`](app/settings/export/page.tsx) |
| `/assistant` | ASME × Aviation Lab desktop assistant | [`app/assistant/page.tsx`](app/assistant/page.tsx) |

## 🎨 Design System

Colors, type scale, radii and motion timings are lifted directly from the
ASME Aviation Portal design system (`asme-blue #003C71`, `aviation-sky-blue #0077C8`,
`abstention-amber #F2A900`) and defined as [Tailwind CSS v4](https://tailwindcss.com/)
`@theme` tokens in [`app/globals.css`](app/globals.css). Typography pairs
[**Space Grotesk**](https://fonts.google.com/specimen/Space+Grotesk) (headlines),
[**Inter**](https://fonts.google.com/specimen/Inter) (body/title/label), and
[**JetBrains Mono**](https://www.jetbrains.com/lp/mono/) (data/mono).

## Why These Choices

- **Citation-lock over claims.** A maintenance answer with no checkable page reference
  isn't useful to a technician and isn't acceptable to a regulator — so every answer in
  AeroCite is designed around *where it came from*, not just *what it says*.
- **Abstention over confident guessing.** A wrong answer stated confidently is more
  dangerous than no answer. The abstention threshold exists so the system says "I'm not
  sure, here are the 3 most likely pages" instead of fabricating a torque value.
- **A live test dashboard instead of a claimed accuracy number.** Anyone can write "94%
  accurate" in a README. The `/tests` screen is built as a real pass/fail harness
  against known question → page-number assertions, so the number is something a judge
  (or a future CI run) can actually re-check, not just a claim.
- **Revision diffing, not silent overwrites.** When a cited page is superseded, the
  technician sees exactly what changed between revisions rather than a single "updated"
  badge — because in aviation maintenance, *what* changed matters as much as *that* it
  changed.

## Limitations

- **No vision or RAG backend yet.** All defect detections, citations, and confidence
  scores on screen are realistic mock data wired into working React state — the
  interaction model (filters, abstention flow, review queue, export) is fully
  functional, but nothing is reading a real image or a real manual PDF yet.
- **No live manual ingestion.** The manuals catalog, revision tracking, and page
  citations are illustrative content, not an indexed corpus.
- **No authentication or multi-user state.** This is a single-session prototype; there's
  no backend persistence, so nothing a technician does (review sign-offs, flags) survives
  a reload.
- **No real accuracy numbers to report.** Once a real RAG backend exists, the `/tests`
  dashboard is built to report genuine pass/fail numbers against it — right now it's
  running against representative mock data, so no accuracy claim is made in this README.

## 🛠️ Stack

| | Layer | Technology | Version | Why |
|:---:|---|---|---|---|
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" width="28"> | Framework | [Next.js](https://nextjs.org/) | 16 (App Router) | File-system routing across 16 screens, server/client components, and a standalone output mode that makes the Docker image small |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" width="28"> | UI library | [React](https://react.dev/) | 19 | Component model and client-side state for every interactive flow (filters, review queue, abstention, export) |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" width="28"> | Language | [TypeScript](https://www.typescriptlang.org/) | 5 | Type safety across components, routes, and shared UI primitives |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" width="28"> | Styling | [Tailwind CSS](https://tailwindcss.com/) | v4 (`@theme` tokens) | One token source for the ASME Aviation Portal palette, type scale, and radii — consumed consistently across all 16 pages |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framermotion/framermotion-original.svg" width="28"> | Motion | [Framer Motion](https://motion.dev/) | latest | Page transitions, scroll reveals, layout springs, and micro-interactions — the "best transitions" requirement, applied app-wide rather than per-page |
| <img src="https://cdn.simpleicons.org/googlefonts/4285F4" width="26"> | Icons | [Material Symbols](https://fonts.google.com/icons) | Outlined | Matches the original Stitch mockups exactly; wrapped in a swappable `Icon` component (`components/Icon.tsx`) |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" width="28"> | Containerization | [Docker](https://www.docker.com/) | multi-stage build | Reproducible, judge-runnable environment — `docker compose up` with no local Node setup required |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" width="28"> | Runtime | [Node.js](https://nodejs.org/) + [npm](https://www.npmjs.com/) | 18+ | Standard, zero-config local dev and build toolchain |

## Notes for the demo

All data on screen (findings, citations, audit entries, test results) is static
mock data wired into interactive React state — filters, toggles, the review
queue, and the export flow all actually work client-side. Wiring these to a
real vision/RAG backend is the next step; the UI and interaction model are complete.

## 📄 License

[MIT License](LICENSE).
