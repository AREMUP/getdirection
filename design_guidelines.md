{
  "brand": {
    "name": "Get Direction Global Portal",
    "tagline": "Explore a New Way of Learning. Your Global Education Starts Here!",
    "attributes": [
      "high-trust",
      "elite academic",
      "premium but approachable",
      "mobile-first",
      "conversion-focused",
      "tasteful glassmorphism"
    ],
    "logo_direction": {
      "concept": "Minimal airplane/compass mark (navigation + global direction) paired with wordmark.",
      "shape_language": "Geometric, slightly rounded corners (8–12px feel), no sharp spikes.",
      "color_usage": "Navy mark with emerald ‘north/star’ accent. Avoid gradients in logo.",
      "svg_notes": [
        "Use 2 paths max for easy scaling.",
        "Keep stroke width consistent (2.25–2.5).",
        "Provide mono version (navy only) for favicon and watermark.",
        "Wordmark: title case; ‘Global Portal’ lighter weight."
      ]
    }
  },

  "design_tokens": {
    "css_custom_properties": {
      "instructions": "Update /app/frontend/src/index.css :root tokens to match below (light mode only). Keep .dark unused.",
      "tokens": {
        "--background": "210 40% 98%",
        "--foreground": "222 47% 11%",

        "--card": "0 0% 100%",
        "--card-foreground": "222 47% 11%",

        "--popover": "0 0% 100%",
        "--popover-foreground": "222 47% 11%",

        "--primary": "221 83% 32%",
        "--primary-foreground": "210 40% 98%",

        "--secondary": "210 40% 96%",
        "--secondary-foreground": "222 47% 11%",

        "--muted": "210 40% 96%",
        "--muted-foreground": "215 16% 35%",

        "--accent": "160 84% 39%",
        "--accent-foreground": "210 40% 98%",

        "--destructive": "0 84% 60%",
        "--destructive-foreground": "210 40% 98%",

        "--border": "214 32% 91%",
        "--input": "214 32% 91%",
        "--ring": "221 83% 32%",

        "--radius": "0.9rem",

        "--gd-navy": "#1e3a8a",
        "--gd-emerald": "#10b981",
        "--gd-ink": "#0b1220",
        "--gd-slate": "#334155",
        "--gd-surface": "#ffffff",
        "--gd-surface-2": "#f3f6fb",
        "--gd-glass": "rgba(255,255,255,0.62)",
        "--gd-glass-strong": "rgba(255,255,255,0.78)",
        "--gd-glass-border": "rgba(30,58,138,0.14)",
        "--gd-shadow": "0 18px 50px rgba(2, 6, 23, 0.10)",
        "--gd-shadow-soft": "0 10px 30px rgba(2, 6, 23, 0.08)",
        "--gd-noise-opacity": "0.06"
      }
    },

    "tailwind_usage_notes": {
      "container": "Use `mx-auto w-full max-w-6xl px-4 sm:px-6` for most sections; hero can be max-w-7xl.",
      "section_spacing": "Mobile: `py-14`; Desktop: `py-20`. Between stacked blocks: `gap-6` mobile, `gap-10` desktop.",
      "radius": "Prefer `rounded-2xl` for glass cards, `rounded-xl` for inputs/buttons.",
      "shadows": "Avoid heavy shadows; use `shadow-[var(--gd-shadow-soft)]` on hover only."
    }
  },

  "typography": {
    "google_fonts": {
      "display": {
        "family": "Space Grotesk",
        "weights": ["500", "600", "700"],
        "usage": "Hero H1, section titles, stat numbers"
      },
      "body": {
        "family": "IBM Plex Sans",
        "weights": ["400", "500", "600"],
        "usage": "Body, UI labels, forms, nav"
      },
      "implementation": {
        "notes": "Load via Google Fonts in index.html. Set body font to IBM Plex Sans; headings use Space Grotesk via utility class (e.g., `font-display`).",
        "tailwind_classes": {
          "h1": "font-display tracking-tight text-4xl sm:text-5xl lg:text-6xl",
          "h2": "font-display tracking-tight text-2xl sm:text-3xl",
          "section_kicker": "text-xs font-semibold tracking-[0.18em] uppercase text-slate-600",
          "body": "text-sm sm:text-base text-slate-700 leading-relaxed",
          "fine_print": "text-xs text-slate-500"
        }
      }
    },
    "text_size_hierarchy": {
      "h1": "text-4xl sm:text-5xl lg:text-6xl",
      "h2": "text-base md:text-lg (for subheading lines under H1/H2)",
      "body": "text-sm (mobile) / text-base (desktop)",
      "small": "text-xs / text-sm"
    }
  },

  "visual_personality": {
    "style": "Elite academic light-mode with tasteful glassmorphism",
    "background_treatment": {
      "base": "Very light cool-gray/blue background with subtle noise overlay.",
      "allowed_gradient": {
        "usage": "Hero background overlay only (<=20% viewport).",
        "spec": "Use a mild navy-to-transparent overlay + a faint cool highlight (no saturated multi-color gradients).",
        "tailwind_example": "bg-[radial-gradient(1200px_600px_at_20%_0%,rgba(30,58,138,0.14),transparent_60%),radial-gradient(900px_500px_at_90%_10%,rgba(16,185,129,0.10),transparent_55%)]"
      },
      "noise": {
        "css_snippet": ".noise::before{content:'';position:absolute;inset:0;background-image:url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22120%22 height=%22120%22 filter=%22url(%23n)%22 opacity=%220.35%22/%3E%3C/svg%3E');opacity:var(--gd-noise-opacity);pointer-events:none;mix-blend-mode:multiply;}",
        "usage": "Apply `relative noise` to hero wrapper and 1–2 section backgrounds max."
      }
    }
  },

  "glassmorphism_recipe": {
    "do": [
      "Use glass on cards, navbar, filter panel, testimonial tiles.",
      "Keep text areas mostly solid white for readability; glass is for containers.",
      "Use thin borders and subtle shadows; rely on spacing and hierarchy."
    ],
    "dont": [
      "Don’t stack multiple glass layers in the same viewport.",
      "Don’t blur behind long paragraphs.",
      "Don’t use dark/saturated gradients behind glass."
    ],
    "tailwind_class_recipe": {
      "glass_card": "bg-[var(--gd-glass)] backdrop-blur-xl border border-[var(--gd-glass-border)] shadow-[0_10px_30px_rgba(2,6,23,0.08)] rounded-2xl",
      "glass_card_hover": "hover:shadow-[0_18px_50px_rgba(2,6,23,0.10)] hover:border-[rgba(16,185,129,0.22)]",
      "glass_nav": "bg-[rgba(255,255,255,0.72)] backdrop-blur-2xl border-b border-[rgba(30,58,138,0.10)]"
    }
  },

  "layout_grid": {
    "global": {
      "max_width": "max-w-6xl (content), max-w-7xl (hero)",
      "grid": "Use 12-col grid on desktop; 4-col mental model on mobile.",
      "section_pattern": "Kicker → H2 → supporting copy → content block",
      "reading_width": "Keep long text to `max-w-prose` or `max-w-[65ch]`."
    },
    "hero_layout": {
      "pattern": "Split layout on lg: left copy + CTAs, right image with overlay + floating badges.",
      "mobile": "Image first (cropped), then headline + CTA; keep CTA above the fold.",
      "badge_placement": "3 floating badges anchored to image corners; avoid covering faces."
    }
  },

  "components": {
    "component_path": {
      "shadcn_primary": [
        "/app/frontend/src/components/ui/button.jsx",
        "/app/frontend/src/components/ui/card.jsx",
        "/app/frontend/src/components/ui/badge.jsx",
        "/app/frontend/src/components/ui/dialog.jsx",
        "/app/frontend/src/components/ui/input.jsx",
        "/app/frontend/src/components/ui/textarea.jsx",
        "/app/frontend/src/components/ui/select.jsx",
        "/app/frontend/src/components/ui/tabs.jsx",
        "/app/frontend/src/components/ui/table.jsx",
        "/app/frontend/src/components/ui/carousel.jsx",
        "/app/frontend/src/components/ui/avatar.jsx",
        "/app/frontend/src/components/ui/sonner.jsx"
      ],
      "notes": "Use shadcn components only (no raw HTML dropdowns/toasts). Compose with Tailwind utilities."
    },

    "button_system": {
      "base": {
        "shape": "Luxury/Elegant: rounded-xl, slightly tall",
        "sizes": {
          "sm": "h-9 px-3 text-sm",
          "md": "h-11 px-5 text-sm",
          "lg": "h-12 px-6 text-base"
        },
        "focus": "focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-2",
        "motion": "transition-colors duration-200 (no transition-all)"
      },
      "variants": {
        "primary": {
          "use": "Main CTAs: Talk to Expert, Check Eligibility, Register",
          "classes": "bg-[var(--gd-navy)] text-white hover:bg-[#17307a] shadow-sm"
        },
        "accent": {
          "use": "Success/WhatsApp adjacent CTA, eligibility highlights",
          "classes": "bg-[var(--gd-emerald)] text-white hover:bg-[#0ea371]"
        },
        "secondary_glass": {
          "use": "Secondary CTA: Explore Destinations",
          "classes": "bg-[rgba(255,255,255,0.70)] text-[var(--gd-ink)] border border-[rgba(30,58,138,0.16)] hover:bg-white"
        },
        "ghost": {
          "use": "Nav links, subtle actions",
          "classes": "bg-transparent hover:bg-[rgba(30,58,138,0.06)] text-slate-700"
        },
        "pulsating_live": {
          "use": "Navbar ‘Talk to Expert Live’",
          "classes": "relative bg-[var(--gd-emerald)] text-white hover:bg-[#0ea371]",
          "pulse_css": ".pulse-ring::after{content:'';position:absolute;inset:-6px;border-radius:9999px;border:1px solid rgba(16,185,129,0.45);animation:pulse 1.6s ease-out infinite;}@keyframes pulse{0%{transform:scale(0.92);opacity:0.9}100%{transform:scale(1.25);opacity:0}}"
        }
      },
      "data_testid_examples": {
        "talk_to_expert": "data-testid=\"nav-talk-to-expert-button\"",
        "hero_primary": "data-testid=\"hero-primary-cta-button\"",
        "finder_submit": "data-testid=\"finder-check-eligibility-button\""
      }
    },

    "card_variants": {
      "elevated": "bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200",
      "glass": "(use glass_card recipe)",
      "hover_reveal": {
        "pattern": "Country card shows flag/name; on hover reveal visa success badge + quick facts slide up.",
        "tailwind": "group relative overflow-hidden rounded-2xl border border-slate-200 bg-white",
        "reveal_layer": "absolute inset-x-0 bottom-0 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-250 (ONLY if transform is not transitioned globally; prefer transition-[opacity,transform])"
      }
    }
  },

  "sections": {
    "1_navbar": {
      "layout": "Sticky top, glass nav, left logo, center links (desktop), right CTA + WhatsApp icon.",
      "mobile": "Use shadcn Sheet for menu; keep CTA visible.",
      "components": ["navigation-menu.jsx", "sheet.jsx", "button.jsx"],
      "interaction": {
        "active_link": "Underline + emerald dot indicator; smooth scroll.",
        "scroll_state": "On scroll > 12px: add border + slightly stronger blur."
      },
      "testids": [
        "nav-logo-link",
        "nav-menu-open-button",
        "nav-talk-to-expert-button",
        "nav-whatsapp-link"
      ]
    },

    "2_hero": {
      "hero_treatment": {
        "image": "Full-bleed right panel image with rounded-3xl mask on desktop; on mobile use 16:10 aspect ratio.",
        "overlay_spec": {
          "rule": "No saturated gradients; keep overlay mild.",
          "tailwind": "after:absolute after:inset-0 after:bg-[linear-gradient(90deg,rgba(30,58,138,0.78)_0%,rgba(30,58,138,0.22)_45%,rgba(255,255,255,0)_70%)]"
        },
        "floating_badges": {
          "badges": ["Free Consulting", "Visa Assistance", "Exam Coaching"],
          "style": "Glass badge with icon + short label; slight bob animation.",
          "badge_classes": "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold bg-[rgba(255,255,255,0.72)] backdrop-blur-xl border border-[rgba(255,255,255,0.55)]"
        },
        "stats_counters": {
          "stats": ["29+ Global Destinations", "700+ Certified Universities", "10+ Years of Academic Excellence"],
          "style": "3 compact stat tiles under hero copy; animate count-up on in-view.",
          "library": "framer-motion + requestAnimationFrame count-up (no heavy libs)."
        }
      },
      "primary_ctas": [
        "Talk to Expert Live (modal)",
        "Explore Destinations (scroll)",
        "WhatsApp (deep link)"
      ],
      "testids": [
        "hero-headline",
        "hero-subheadline",
        "hero-primary-cta-button",
        "hero-secondary-cta-button",
        "hero-stats"
      ]
    },

    "3_course_budget_finder": {
      "components": ["select.jsx", "card.jsx", "button.jsx"],
      "layout": "Sticky-ish filter panel (not fixed) with 3 selects in a glass card; results below as responsive cards.",
      "filters": {
        "course_type": ["Medicine/MBBS", "Engineering", "Business", "PG Diploma"],
        "budget": ["Affordable", "Medium", "Premium"],
        "destination": ["Azerbaijan", "Europe", "UK/USA/Canada"]
      },
      "results_cards": {
        "card": "University card with badge row (WHO/English Medium/Safe Campus), fee range, CTA.",
        "cta": "Check Eligibility (opens modal prefilled with selection)."
      },
      "empty_state": "Show a friendly empty state card with suggestions when no matches.",
      "testids": [
        "finder-course-type-select",
        "finder-budget-select",
        "finder-destination-select",
        "finder-results-grid",
        "finder-university-card",
        "finder-check-eligibility-button"
      ]
    },

    "4_amu_showcase": {
      "goal": "Premium spotlight block for Azerbaijan Medical University (AMU).",
      "layout": "Two-column: left story + trust bullets; right glass card with key facts + CTA.",
      "trust_bullets": [
        "WHO-recognized",
        "English-medium instruction",
        "Safe campus & student support",
        "Affordable fee structure"
      ],
      "cta": "Request AMU Counseling",
      "visual": "Use a single strong campus/building image with subtle navy overlay.",
      "testids": [
        "amu-section",
        "amu-primary-cta-button"
      ]
    },

    "5_destinations_grid": {
      "countries": [
        "USA",
        "UK",
        "Canada",
        "Australia",
        "Ireland",
        "Germany",
        "Italy",
        "France",
        "UAE Dubai",
        "New Zealand",
        "Azerbaijan"
      ],
      "pattern": {
        "card": "Image/flag top strip + country name + 2 quick facts.",
        "hover_reveal": {
          "badge": "Visa Success Rate (e.g., 99% Success)",
          "motion": "Badge slides up + fades in; card lifts 2px; border turns emerald tint.",
          "tailwind": "group hover:-translate-y-0.5 transition-transform duration-200"
        }
      },
      "testids": [
        "destinations-grid",
        "destination-card",
        "destination-visa-success-badge"
      ]
    },

    "6_visa_document_checklist": {
      "components": ["tabs.jsx", "checkbox.jsx", "card.jsx"],
      "pattern": {
        "tabs": "Country tabs (scrollable on mobile) using shadcn TabsList with `overflow-x-auto`.",
        "content": "Checklist grouped by category (Identity, Academics, Finance, Language).",
        "micro_interaction": "On check: subtle emerald highlight + progress bar at top of card."
      },
      "example_items": [
        "Passport",
        "Transcripts",
        "Financial Proof",
        "IELTS/TOEFL (if required)",
        "Medical fitness (where applicable)",
        "Offer letter"
      ],
      "testids": [
        "visa-checklist-tabs",
        "visa-checklist-tab",
        "visa-checklist-item-checkbox",
        "visa-checklist-progress"
      ]
    },

    "7_services": {
      "layout": "Clean grid (2 cols mobile, 3 cols desktop) with elevated cards; icons in navy outline.",
      "services": [
        "Career mapping",
        "Competitive exam prep (IELTS, SAT, GMAT)",
        "Visa application & lodging",
        "Pre-departure briefing",
        "Forex & travel setup"
      ],
      "card": "White card with subtle top border accent (emerald 2px) on hover.",
      "testids": [
        "services-grid",
        "service-card"
      ]
    },

    "8_reviews": {
      "layout": "Hybrid: carousel on mobile, masonry-like 2-column on desktop.",
      "components": ["carousel.jsx", "card.jsx", "avatar.jsx", "badge.jsx"],
      "review_card": {
        "elements": "Avatar + name + university badge + 5-star row + quote.",
        "stars": "Use lucide-react Star icons filled with emerald; keep size 14–16.",
        "trust": "Add ‘Verified Student’ badge in muted navy.",
        "motion": "Carousel snap + subtle scale on active slide."
      },
      "names": [
        "Silo M Saji",
        "Ridhwa Fathima",
        "Madhumitha",
        "Victor Jones",
        "Rahul Karthick"
      ],
      "testids": [
        "reviews-section",
        "review-card",
        "reviews-carousel"
      ]
    },

    "9_footer_and_lead_capture": {
      "footer": {
        "identity": {
          "phone": "+91 8015000900",
          "email": "info@getdirectionglobal.com",
          "address": "Ganapathy Pudur, Coimbatore"
        },
        "layout": "Top: callback form (glass). Bottom: links + socials + legal.",
        "form_fields": ["Name", "Phone", "Desired Intake"],
        "socials": ["WhatsApp", "Telegram", "LinkedIn", "Instagram", "YouTube"]
      },
      "sticky_widgets": {
        "whatsapp": "Floating WhatsApp button bottom-right linking to +918015000900.",
        "register": "Optional bottom-left ‘Register for Live Counseling’ mini pill that opens modal."
      },
      "testids": [
        "footer-callback-form",
        "footer-callback-name-input",
        "footer-callback-phone-input",
        "footer-callback-intake-input",
        "footer-callback-submit-button",
        "floating-whatsapp-button",
        "floating-register-button"
      ]
    }
  },

  "motion": {
    "library": "framer-motion",
    "principles": [
      "Motion supports comprehension (reveal, hierarchy), never blocks scroll.",
      "Prefer opacity + translateY (8–16px) for entrances.",
      "Avoid long springy bounces; keep premium and controlled."
    ],
    "timings": {
      "fast": "120–160ms",
      "base": "200–260ms",
      "slow": "320–420ms"
    },
    "easing": {
      "standard": "[0.22, 1, 0.36, 1]",
      "emphasized": "[0.16, 1, 0.3, 1]"
    },
    "scroll_reveal_pattern": {
      "framer_snippet_js": "const fadeUp = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } } };\n// usage: <motion.div variants={fadeUp} initial=\"hidden\" whileInView=\"show\" viewport={{ once: true, amount: 0.25 }} />",
      "stagger": "Use staggerChildren 0.06–0.10 for grids."
    },
    "micro_interactions": {
      "buttons": "Hover: slight brightness + shadow; Press: scale 0.98 (transition-transform duration-150).",
      "cards": "Hover: translateY -2px + border tint emerald; keep transition-[transform,box-shadow,border-color]",
      "badges": "Slow float animation (CSS keyframes) only on hero badges."
    },
    "reduced_motion": "Respect prefers-reduced-motion: disable float/pulse and reduce entrance animations."
  },

  "dynamic_features_notes": {
    "course_finder": "Use local JSON dataset for universities; filter in-memory for instant results; keep UI responsive.",
    "modal_forms": "Use shadcn Dialog; validate phone; show Sonner toast on submit.",
    "admin_leads": "Use shadcn Table with sticky header; add search input + status badge."
  },

  "accessibility": {
    "requirements": [
      "WCAG AA contrast: navy text on white; emerald only for accents and buttons with white text.",
      "Visible focus rings on all interactive elements.",
      "Tabs and selects must be keyboard navigable (shadcn defaults).",
      "Touch targets >= 44px height for primary actions.",
      "Use aria-labels for icon-only buttons (WhatsApp, socials)."
    ]
  },

  "image_urls": {
    "hero_campus": {
      "category": "hero",
      "description": "Real campus walkway / students walking (use as hero image with overlay).",
      "urls": [
        "https://images.unsplash.com/photo-1663162550938-60f70fab5d31?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1663162551013-8bb8ab151e11?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1741637335289-c99652d3155f?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1556560957-9b6c2b102581?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85"
      ]
    },
    "amu_or_medical": {
      "category": "amu_showcase",
      "description": "Medical university / campus building detail (use sparingly; prefer a cleaner building shot if available).",
      "urls": [
        "https://images.unsplash.com/photo-1769283995938-24f1f721e458?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85"
      ],
      "note": "If this image feels too signage-heavy, replace with a more architectural medical campus photo (same query: 'medical university campus building exterior')."
    },
    "testimonial_avatars": {
      "category": "testimonials",
      "description": "Stock professional headshots (diverse). Use as Avatar images.",
      "urls": [
        "https://images.unsplash.com/photo-1563630423918-b58f07336ac9?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1570296121313-bcea275c0519?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1611691187779-33dbb5f76361?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85"
      ]
    }
  },

  "implementation_snippets_js": {
    "whatsapp_link": {
      "note": "Use wa.me deep link with prefilled message.",
      "example": "const whatsappHref = 'https://wa.me/918015000900?text=' + encodeURIComponent('Hi, I want counseling for studying abroad.');"
    },
    "country_card_hover_reveal": {
      "tailwind_structure": "<div data-testid=\"destination-card\" className=\"group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[rgba(16,185,129,0.35)]\">\n  <div className=\"flex items-start justify-between\">...country...<Badge data-testid=\"destination-visa-success-badge\" className=\"bg-emerald-50 text-emerald-800 border border-emerald-200\">99% Success</Badge></div>\n  <div className=\"mt-3 text-sm text-slate-600\">Avg processing: 2–4 weeks</div>\n  <div className=\"pointer-events-none absolute inset-x-0 bottom-0 translate-y-6 opacity-0 transition-[opacity,transform] duration-250 group-hover:translate-y-0 group-hover:opacity-100\">\n    <div className=\"m-3 rounded-xl bg-[rgba(30,58,138,0.06)] p-3\">Quick checklist: Passport • Funds • Offer letter</div>\n  </div>\n</div>"
    },
    "visa_tabs_pattern": {
      "note": "Use shadcn Tabs with horizontally scrollable TabsList on mobile.",
      "tailwind": "<Tabs data-testid=\"visa-checklist-tabs\" defaultValue=\"azerbaijan\">\n  <div className=\"-mx-4 px-4 overflow-x-auto\">\n    <TabsList className=\"w-max bg-[rgba(30,58,138,0.06)]\">...TabsTrigger...</TabsList>\n  </div>\n  <TabsContent value=\"azerbaijan\">...checklist...</TabsContent>\n</Tabs>"
    }
  },

  "libraries": {
    "required": [
      {
        "name": "framer-motion",
        "why": "Scroll reveals, hero badge float, CTA micro-interactions",
        "install": "npm i framer-motion"
      },
      {
        "name": "lucide-react",
        "why": "Icons (stars, phone, globe, check) consistent with shadcn",
        "install": "npm i lucide-react"
      }
    ],
    "optional": [
      {
        "name": "react-intersection-observer",
        "why": "Trigger counters and reveals reliably",
        "install": "npm i react-intersection-observer"
      }
    ]
  },

  "instructions_to_main_agent": [
    "Remove default CRA App.css centering/dark header styles; do not use `.App { text-align: center; }`.",
    "Implement light-mode only; keep backgrounds bright and high-contrast.",
    "Use shadcn Select/Tabs/Dialog/Table/Carousel; no native HTML dropdowns/toasts.",
    "Every interactive element and key info must include `data-testid` in kebab-case.",
    "Keep gradients limited to hero background overlays (<=20% viewport).",
    "Glassmorphism: apply to containers (nav, filter panel, cards) with blur + thin border; avoid glass behind long text.",
    "Optimize images: use `loading=\"lazy\"` below the fold; set explicit aspect ratios; compress hero image.",
    "Implement 3 conversion CTAs: navbar live modal, footer callback form, floating WhatsApp.",
    "Admin leads page: shadcn Table + search input + status badges; keep it utilitarian but consistent with tokens."
  ],

  "general_ui_ux_design_guidelines_appendix": "<General UI UX Design Guidelines>  \n    - You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms\n    - You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text\n   - NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json\n\n **GRADIENT RESTRICTION RULE**\nNEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc\nNEVER use dark gradients for logo, testimonial, footer etc\nNEVER let gradients cover more than 20% of the viewport.\nNEVER apply gradients to text-heavy content or reading areas.\nNEVER use gradients on small UI elements (<100px width).\nNEVER stack multiple gradient layers in the same viewport.\n\n**ENFORCEMENT RULE:**\n    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors\n\n**How and where to use:**\n   • Section backgrounds (not content backgrounds)\n   • Hero section header content. Eg: dark to light to dark color\n   • Decorative overlays and accent elements only\n   • Hero section with 2-3 mild color\n   • Gradients creation can be done for any angle say horizontal, vertical or diagonal\n\n- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**\n\n</Font Guidelines>\n\n- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. \n   \n- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.\n\n- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.\n   \n- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly\n    Eg: - if it implies playful/energetic, choose a colorful scheme\n           - if it implies monochrome/minimal, choose a black–white/neutral scheme\n\n**Component Reuse:**\n\t- Prioritize using pre-existing components from src/components/ui when applicable\n\t- Create new components that match the style and conventions of existing components when needed\n\t- Examine existing components to understand the project's component patterns before creating new ones\n\n**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component\n\n**Best Practices:**\n\t- Use Shadcn/UI as the primary component library for consistency and accessibility\n\t- Import path: ./components/[component-name]\n\n**Export Conventions:**\n\t- Components MUST use named exports (export const ComponentName = ...)\n\t- Pages MUST use default exports (export default function PageName() {...})\n\n**Toasts:**\n  - Use `sonner` for toasts\"\n  - Sonner component are located in `/app/src/components/ui/sonner.tsx`\n\nUse 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals.\n</General UI UX Design Guidelines>"
}
