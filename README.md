<div align="center">

<img src="./src/assets/images/readme_hero_banner_1796146376869.jpg" alt="Storycraft Narrative Design Studio — Cartography, Branching Dialogue Cards, and Script" width="100%" />

# Storycraft — Narrative Design & Game Writing Studio

**Write for games. Build for your portfolio.**  
A self-paced game narrative design bootcamp, iterative project workspace, branching dialogue playtester, studio writer test lab, and portfolio case study builder.

<p>
  <a href="https://vincentkovar.github.io/storycraft/" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/Live_Demo-GitHub_Pages-1D4ED8?style=for-the-badge" alt="Launch Live Site on GitHub Pages" />
  </a>
  <img src="https://img.shields.io/badge/Curriculum-8_Modules_%C2%B7_16_Iterations-0F172A?style=for-the-badge" alt="8 Modules and 16 Iterations" />
  <img src="https://img.shields.io/badge/AI_Mode-Instructor_Only_(No_Ghostwriting)-059669?style=for-the-badge" alt="Instructor Only Mode" />
</p>

<p>
  <strong>Live site:</strong>
  <a href="https://vincentkovar.github.io/storycraft/">https://vincentkovar.github.io/storycraft/</a>
</p>

</div>

---

## Overview

**Storycraft** transforms the full game narrative design pipeline into a structured, self-paced studio where every writer builds **one cohesive flagship project** across **8 sequential deliverables and 16 iterations**—then compiles their self-created drafts, revision rationales, and studio writing tests into a hire-ready portfolio case study.

Unlike generic AI writing tools, Storycraft's built-in **AI Craft Instructor** operates under strict non-ghostwriting guardrails: it **never writes or rewrites your story prose, dialogue, or lore**. Instead, it evaluates your work against studio rubrics, checks congruency with your worldbuilding and character arc pillars, and asks Socratic revision questions to sharpen your craft.

---

## Visual Showcase

<table>
  <tr>
    <td width="50%">
      <img src="./src/assets/images/hero_narrative_studio_1796145722727.jpg" alt="Narrative Design Desk and Project Workspace" width="100%" />
      <p align="center"><strong>Worldbuilding, Cartography & Script Iteration</strong><br/>Anchor your flagship project once and carry thematic pillars through all 8 deliverables.</p>
    </td>
    <td width="50%">
      <img src="./src/assets/images/readme_portfolio_preview_1796146377719.jpg" alt="Editorial Portfolio Case Study and VO Cue Sheet" width="100%" />
      <p align="center"><strong>Editorial Case Study & VO Production</strong><br/>Compile Iteration 1 → Revision Rationale → Final Draft, Bark Matrices, and Booth-Ready VO Cue Sheets.</p>
    </td>
  </tr>
  <tr>
    <td colspan="2">
      <img src="./src/assets/images/module_vo_booth_1796145724033.jpg" alt="Voice-Over Recording Booth Script Direction" width="100%" />
      <p align="center"><strong>Studio Production Standards</strong><br/>Author deterministic Cue IDs, vocal effort levels (1–5), actor intention notes, and CSV exports alongside 3 tiered Studio Writer Tests.</p>
    </td>
  </tr>
</table>

---

## Core Capabilities

### 1. Self-Paced Research Curriculum (8 Modules + 4 Career Prep Guides)
- **Foundations (`01–02`)**: Geography-to-culture causality chains, ludonarrative themes, cultural congruency in architecture, and level-design spatial handoff specs.
- **Characters & Dialogue (`03–05`)**: Character arc architecture (**Positive, Flat, and Tragic arcs**; Ghost/Wound, Lie vs. Truth, Want vs. Need), weapons & combat kits as psychological expression, tactical **Bark Matrices**, and subtext-first dialogue formatting.
- **Systems & Production (`06–08`)**: Cinematic storyboarding & camera grammar, **Interactive Branching Dialogue Architecture** (Branch-and-Bottleneck, Hub-and-Spoke, state flags), and **Voice-Over (VO) Scripts** with booth direction and CSV export.
- **Portfolio & Hiring Prep (`Guides 01–04`)**: Game Writer vs. Narrative Designer roles, case study attention-retention framing, ATS/LinkedIn strategy, and cross-genre game deconstruction.

### 2. Interactive Project Workspace & Specialized Studio Tools
- **Two-Stage Iteration Workflow**: Maintain `Iteration 1 (Draft)`, `Iteration 2 (Revised)`, and explicit `Revision Rationale` notes for every deliverable.
- **Interactive Branching Dialogue Builder & Playtester (Module 07)**: Create dialogue nodes, define state-flag conditions, author player choices with tone tags, and click **Playtest Scene** to walk through branches and watch flags update live.
- **Tactical Bark Matrix (Module 04)**: Track triggers, cooldowns, emotion cues, and automatic word-budget breathability checks.
- **VO Recording Cue Sheet (Module 08)**: Author booth-ready cues with deterministic IDs, effort levels, audio FX notes, and one-click `.csv` export.

### 3. Studio Game Writer Tests & Mock Interview Lab
- **Test 01 · Post-Apocalyptic Strategy RPG (Mobile)**: FTUE onboarding dialogue with live `<= 120` character bubble validation, Hero Bio, and 5 tactical barks.
- **Test 02 · Open-World Mythic Action RPG (AAA)**: 3-branch systemic quest encounter, diegetic environmental lore note, and world-reactive post-quest barks.
- **Test 03 · Narrative Crime Thriller (AA)**: Interruptible vehicle ambient banter and subtext-driven cinematic confrontation script.
- **1-on-1 Mock Studio Interview**: Practice defending your saved portfolio case study with an AI interviewer calibrated to AAA, AA, Mobile, or Games Recruiter expectations.

### 4. Portfolio Case Study Builder & Exports
- Automatically assembles your self-created work into an editorial monograph.
- Export to **Markdown (`.md`)**, **Print / Save as PDF**, or **Full Project Backup (`.json`)**.

---

## Architecture & Pipeline

```mermaid
flowchart LR
    A[Project Anchor<br/>Theme · Logline · Tier] --> B[8 Craft Modules<br/>Draft 1 → Iterate 2]
    B --> C{Specialized Tools}
    C --> C1[Bark Matrix]
    C --> C2[Branching Node Playtester]
    C --> C3[VO Cue Sheet + CSV]
    B --> D[AI Craft Instructor<br/>Server-Side Rubric Critique]
    B --> E[3 Studio Writer Tests<br/>Mobile · AAA · AA]
    E --> F[Portfolio Case Study<br/>Markdown · PDF · JSON]
    F --> G[1-on-1 Mock Interview]
```

---

## Protecting API Keys & Secrets

This repository is structured to keep all credentials safe in both local development and GitHub Pages deployments:

1. **Server-Side Only AI Calls**: All `@google/genai` SDK calls live exclusively inside `server.ts` (`/api/instructor/*`) and read `process.env.GEMINI_API_KEY`. The key is never prefixed with `VITE_`, never bundled into browser code, and never committed to git.
2. **`.gitignore` Safeguards**: `.env`, `.env.local`, and all `.env*` files (except the placeholder template `.env.example`) are ignored by Git.
3. **Static GitHub Pages Safety**: GitHub Pages hosts only the compiled static `dist/` frontend (containing zero secrets). All curriculum modules, local browser persistence, branching dialogue playtesting, constraint validators, and Markdown/PDF/JSON exports work completely offline in static mode. Live AI Instructor critique and Mock Interviews activate automatically when running the Node/Express server with your `GEMINI_API_KEY`.

> **Never commit a real `.env` file or paste an API key into source files, `README.md`, or GitHub Actions logs.**

---

## Local Installation & Setup

### Prerequisites
- **Node.js** `20.19+` or `22.12+` (required by Vite 8; Node `22.x` recommended)
- **npm** `>= 10.x`

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/VincentKovar/storycraft.git
cd storycraft
npm install
```

### 2. Configure Environment Variables (Optional, for Live AI Instructor)
```bash
cp .env.example .env
```
Open `.env` in your editor and set your Gemini API key:
```env
GEMINI_API_KEY="your_actual_gemini_api_key"
APP_URL="http://localhost:3000"
```

### 3. Run Locally (Full-Stack Dev Server)
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 4. Production Build & Start
```bash
npm run build
npm start
```

---

## Activating GitHub Pages (Included Workflow)

This repository includes a pre-configured GitHub Actions workflow at `.github/workflows/deploy-pages.yml` and relative asset paths (`base: './'` in `vite.config.ts`) so it works out of the box on any GitHub Pages repository URL.

1. Push your code to the `main` branch on GitHub.
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The **Deploy Storycraft to GitHub Pages** workflow will run automatically (or trigger it manually under the **Actions** tab).
5. Once the run finishes, the site is live at **https://vincentkovar.github.io/storycraft/**.

> **Tip:** If a deploy fails, start a fresh run with **Run workflow** on the Actions tab. Avoid **Re-run all jobs**, which leaves a duplicate site package behind and makes the deploy step fail.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons
- **Build & Tooling**: Vite 8, `tsx`
- **Backend (Local / Full-Stack AI Instructor)**: Express 4, `@google/genai` (`gemini-4-hydrogen`)
- **Persistence & Export**: Browser `localStorage`, JSON archive import/export, Markdown `.md`, VO `.csv`, and Print-to-PDF stylesheets
