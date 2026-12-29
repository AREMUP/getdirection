# DESIGN.md — Get Direction Global Solutions (V2 Sovereign Academic Design System)

## 1. Visual Thesis & Positioning
**Get Direction Global Solutions** (est. 2012) bridges aspiring doctors, engineers, and postgraduate scholars across India, Azerbaijan, the Middle East, Europe, and North America. To surpass `getdirectionglobal.com`, the V2 interface pairs **Sovereign Oxford Institutional Authority** with **Interactive Precision Tools**—combining editorial university publishing with instant real-time calculators, university side-by-side comparators, and country visa dossiers.

## 2. Semantic Color Tokens
| Token | Value | Role & Contrast Rules |
| :--- | :--- | :--- |
| `--gd-oxford` | `#0B1D42` | Deep architectural dark bands (Top utility bar, MBBS & GD Dorm flagship section, 3-Office Footer) |
| `--gd-navy` | `#1E3A8A` | Primary institutional brand accent, primary buttons on light surfaces, active pills |
| `--gd-navy-2` | `#152C6B` | Hover/pressed state for primary navy actions |
| `--gd-emerald` | `#0D9F6E` | High-trust action CTA (`Talk to Expert Live`), verified visa badges, readiness gauges |
| `--gd-emerald-bright` | `#10B981` | Live status indicator dots, dark-surface emerald highlights |
| `--gd-gold` | `#D97706` | Official AMU Partnership seal, scholarship callouts, distinction tags |
| `--gd-ink` | `#0B1220` | Primary body & display ink on light surfaces (>15:1 contrast on white) |
| `--gd-slate` | `#475569` | Secondary copy & metadata (>7:1 AAA contrast on white) |
| `--gd-canvas` | `#F6F8FC` | Cool architectural alabaster page canvas |
| `--gd-surface` | `#FFFFFF` | Elevated interactive cards with crisp `1px solid rgba(15, 37, 87, 0.10)` hairline borders |

## 3. Typography & Hierarchy
- **Display (`--font-display`)**: `'Plus Jakarta Sans', 'Space Grotesk', sans-serif` — crisp geometric authority for headlines, stat counters, and section titles (`letter-spacing: -0.025em`).
- **Editorial Accent (`--font-editorial`)**: `'Instrument Serif', Georgia, serif` — italic/roman academic emphasis inside hero and flagship titles for university-press distinction.
- **Body & UI (`--font-sans`)**: `'IBM Plex Sans', system-ui, sans-serif` — engineered legibility across dense comparison tables, tuition figures, and visa checklists.
- **Numeric Discipline**: All tuition figures, EMI calculations, visa percentages, and counters enforce `font-variant-numeric: tabular-nums`.

## 4. Spatial Rhythm & Surface Alternation
1. **Executive Utility Bar** (`#0B1D42`) — Direct phones for Coimbatore HQ, Baku Office & Dubai Desk + `Ctrl+K` Global Search trigger.
2. **Sticky Mega-Header** (Translucent white glass) — Brand mark, interactive Destinations & MBBS mega-popovers, section navigation, WhatsApp & Live Counseling CTA.
3. **Editorial Split Hero + Quick-Match Bar** (`#F6F8FC` mesh) — Headline, instant 3-parameter University Quick-Match bar, 4 verified stat counters, and interactive Campus Spotlight switcher.
4. **Course & University Finder + Side-by-Side Comparator** (`#FFFFFF`) — 18 curated partner universities, keyword filter, IELTS-waiver toggle, Saved Shortlist, and up-to-3 University Comparison Drawer/Modal.
5. **Flagship MBBS & GD Dorm Baku Showcase** (`#0B1D42` Sovereign Oxford dark band) — 3-tab deep dive: AMU Baku (Official Partner Since 2018), GD Dorm (300+ Beds in Baku), and Global MBBS Licensing Matrix.
6. **29+ Destinations Atlas + Country Dossier Modal** (`#F6F8FC`) — Regional tabs + interactive Country Dossier cards with SVG circular visa gauges.
7. **Tuition, Scholarship & GD Edu Loan Calculator** (`#FFFFFF`) — Interactive total cost & monthly EMI planner with collision-proof SVG stacked cost breakdown chart and 5-step GD Edu Loan workflow.
8. **Smart Visa Document Checklist** (`#F6F8FC`) — 8 country tabs, SVG progress ring, persistent `localStorage` checkboxes, and `.txt` checklist download.
9. **6-Pillar Services & Admission Journey** (`#FFFFFF`) — Authentic GDGS services + 6-step chronological roadmap.
10. **Verified Student Stories & FAQ** (`#F6F8FC` -> `#FFFFFF`) — Filterable alumni stories from AMU Baku, UCD Ireland, Brunel UK, RMIT Australia & Lambton Canada + Radix FAQ Accordion.
11. **3-Office Global Footer & Callback Desk** (`#0B1D42`) — Interactive Coimbatore, Baku & Dubai office cards, Callback capture, Newsletter signup, and Admin CRM link.

## 5. Anti-Slop & Accessibility Guardrails
- Zero placeholder links (`href="#"`), dead buttons, or fake search bars: every control mutates real state, filters data, downloads a real file, or persists to `localStorage`.
- Zero neon purple/magenta AI gradients; all icons are crisp geometric SVGs (`lucide-react` + bespoke brand SVGs).
- Full `prefers-reduced-motion: reduce` compliance, keyboard-accessible Radix primitives (`Dialog`, `Popover`, `Sheet`, `Tabs`, `Select`, `Accordion`), and resilient inline SVG `onError` image fallbacks.
