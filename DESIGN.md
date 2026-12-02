# DESIGN.md — Obsidian Emerald Gold Glass

> Architectural luxury design system for a Software House Portfolio showcasing projects, completion percentages, delivery status, and full engineering scope.

## 1. Color Tokens & Palette
- **Obsidian Void (Canvas)**: `#060908` (Deep volcanic obsidian with cool emerald mineral undertone)
- **Obsidian Elevated**: `#0C1210`
- **Obsidian Glass Surface**: `rgba(12, 20, 17, 0.58)` with `backdrop-filter: blur(22px) saturate(165%)`
- **Obsidian Glass Elevated**: `rgba(17, 29, 25, 0.72)`
- **Imperial Emerald (Base)**: `#064E3B`
- **Luminous Emerald (Interactive / Progress)**: `#10B981`
- **Emerald Glow**: `rgba(16, 185, 129, 0.22)`
- **Sovereign Gold (Primary Metallic Accent)**: `#D4AF37`
- **Champagne Gold (Highlight Rim / Text)**: `#F3D37A`
- **Amber / In-Progress Status**: `#F59E0B`
- **Text Primary (Warm Alabaster)**: `#F2EFE9`
- **Text Secondary (Muted Sage-Slate)**: `#9CA8A2`
- **Glass Rim Border**: `rgba(212, 175, 55, 0.18)` (Default) / `rgba(243, 211, 122, 0.42)` (Hover)

## 2. Typography
- **Display (EN)**: `Syne` & `Cormorant Garamond` (editorial serif accents)
- **Body (EN)**: `Plus Jakarta Sans`
- **Arabic (RTL)**: `Cairo`
- **Telemetry / Percentages / Codes**: `JetBrains Mono`

## 3. Glassmorphism & Lighting Rules
- Every card is a multi-layered Obsidian Glass container with `backdrop-filter: blur(22px)`, subtle inner top specular highlight (`inset 0 1px 0 rgba(255,255,255,0.08)`), and a hairline gold/emerald rim.
- Ambient emerald and gold radial mesh orbs sit behind the glass layer to create real optical depth.
- Gold is used deliberately for high-value indicators (100% completion, delivered seals, luxury borders, active tabs) rather than noisy fills.
- Progress bars combine deep emerald track fills transitioning into a luminous emerald-to-gold tip.

## 4. Domain-Specific Requirements
- **Delivery Status**: Distinct visual badge per state:
  - `delivered` ("Delivered" / "تم التسليم") — Emerald glow + Gold check seal
  - `in-progress` ("In Progress" / "قيد التنفيذ") — Gold/Amber pulse dot
  - `maintenance` ("Live & Maintained" / "تشغيل وصيانة") — Teal/Emerald pulse
- **Completion Percentage**: Always rendered in `JetBrains Mono` alongside a gradient progress bar and phase breakdown in the modal.
- **Full Work Scope**: Displays modular deliverables, tech stack, platforms, and phase-by-phase completion checklist.
