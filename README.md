# Software House Portfolio — Obsidian Emerald Gold Glass

A luxury web portfolio template designed with the **Obsidian Emerald Gold Glass** aesthetic (`DESIGN.md`), built with React, Vite, and Tailwind CSS, with full **Arabic (RTL) & English (LTR)** bilingual support.

## Key Features
- **Project Showcase & Executive List Views**: Switch between Obsidian Glass cards and a compact executive progress table.
- **Completion Tracking**: Exact `%` completion bars + phase/module-by-module progress breakdown inside the Project Detail Modal.
- **Delivery Status Badges**: Clearly distinguishes `delivered` (`تم التسليم`), `in-progress` (`قيد التنفيذ`), and `maintenance` (`يعمل وتحت الصيانة`).
- **Full Scope Worked On**: Lists every module, integration, platform, and technology implemented in each project.
- **Auto-Computed Telemetry**: Hero KPI counters automatically compute total projects, delivered count, in-progress count, and average completion %.

## Where to Put Your Real Project Data
Edit **`src/data/portfolioData.js`**:
1. Update `companyProfile` (brand name, email, WhatsApp, location).
2. Replace the sample `projects` array with your real projects (or paste your project list in chat and let Antigravity populate it).

## Run Locally
```bash
npm run dev
```

## Production Build
```bash
npm run build
```
