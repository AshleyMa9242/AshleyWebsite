# ASH — Brand Guidelines

Brand: **ASH** (Ashley Ma). Version 6, 18 December 2026.
Use: reference for building Ashley's portfolio website.

**Source of truth:** Figma file "PortfolioDesign" (page "ASH Portfolio" for foundations, page "Layouts — review" for layouts).
https://www.figma.com/design/y5V8aIqmdl1Vg8T7e9GwVI/PortfolioDesign?node-id=15-2
**In code:** `css/tokens.css` holds every color, spacing, radius and text style from Figma. Use those variables and classes. Do not type raw hex values or font sizes in other CSS files.

If this file, `tokens.css` and Figma disagree, Figma wins. Ask Ashley before you choose.

---

## 1. Principles

1. **Clear.** One idea per section. A visitor knows who Ashley is and what she does in five seconds.
2. **Simple.** Empty space is the main material. Contrast is soft, not loud. No decoration without a job.
3. **A little alive.** Small, calm motion (the word swap, the live clock, the mint cursor dot) shows that Ashley builds what she designs. Motion never competes with content.

When two rules conflict, **Clear** wins, then **Simple**, then **Alive**.

Not wanted: stiff template layouts, crowded pages, tickers, dot grids, code or grid textures, highlighter strokes, gradients, red.

---

## 2. Color

The page is warm paper. Cards sit on it as raised paper. Mint is the only accent, used for hover and for one feature section.

Use the **semantic** tokens (right column) in CSS. The primitives are raw values that the semantic tokens point to.

| Semantic token | Points to | HEX | Use |
|---|---|---|---|
| `--color-bg-page` | `--neutral-paper` | `#F1EEE5` | Page background |
| `--color-bg-raised` | `--neutral-paper-raised` | `#FBFAF6` | Cards |
| `--color-bg-sunken` | `--neutral-paper-sunken` | `#E6E2D6` | Image placeholders, preview window |
| `--color-bg-inverse` | `--neutral-ink` | `#141310` | Primary button, dark tags |
| `--color-bg-hover` | `--accent-mint` | `#D5FAD3` | Hover, active nav item |
| `--color-bg-sheet` | `--accent-mint` | `#D5FAD3` | One full feature section (Fun space) |
| `--color-text-primary` | `--neutral-ink` | `#141310` | Headings and body |
| `--color-text-secondary` | `--neutral-grey-700` | `#3F3D37` | Supporting paragraphs |
| `--color-text-caption` | `--neutral-grey-600` | `#5D5A52` | Captions, mono labels (smallest text allowed in this color) |
| `--color-text-disabled` | `--neutral-grey-400` | `#8C887D` | Decorative only, never for text people must read |
| `--color-text-inverse` | `--neutral-paper-raised` | `#FBFAF6` | Text on Ink |
| `--color-border-default` | `--neutral-line` | `#CFCABD` | 1 px dividers |
| `--color-border-strong` | `--neutral-grey-400` | `#8C887D` | Stronger outlines |
| `--color-icon-default` | `--neutral-grey-700` | `#3F3D37` | Icons and logo marks on paper |
| `--color-icon-muted` | `--neutral-grey-600` | `#5D5A52` | Quiet icons, favicon |
| `--color-icon-inverse` | `--neutral-paper-raised` | `#FBFAF6` | Icons on ink buttons |

Other primitives kept for later use: `--accent-blue` #BADBEE, `--accent-khaki` #9D937C, `--accent-sand` #CCC5A3, `--neutral-charcoal` #21201C.

Rules:

- Page is `--color-bg-page`. Cards are `--color-bg-raised`.
- Mint is for hover and for one feature section. Do not use it as decoration.
- Text is Ink or one of the grey text tokens. Ivory text only on Ink.
- Contrast on paper: Ink 16:1, grey-700 9.4:1, grey-600 5.9:1 (minimum for 11 px mono), grey-400 3:1 (decorative only).
- No gradients. A very faint paper grain over the page is allowed.

---

## 3. Typography

| Role | Font | Weight | Source |
|---|---|---|---|
| Display and headings | **Newsreader** (variable) | Display 335, Headings 420 | Google Fonts |
| Body text | **Hanken Grotesk** | 300 (Light) | Google Fonts |
| Labels, nav, buttons, meta | **IBM Plex Mono** | 400, uppercase | Google Fonts |
| Logo text style (rare) | **Inter** | 500 | Google Fonts |
| Handwritten notes | **Reenie Beanie** | 400 | Google Fonts — Posters archive only |

Text styles (each one is a class in `tokens.css`):

| Figma style | CSS class | Size / line height | Letter spacing |
|---|---|---|---|
| ASH/Display/XL | `.text-display-xl` | 200 / 95% | -3% |
| ASH/Display/L | `.text-display-l` | 120 / 95% | -3% |
| ASH/Heading/L | `.text-heading-l` | 56 / 100% | -2% |
| ASH/Heading/M | `.text-heading-m` | 40 / 100% | -2% |
| ASH/Heading/S | `.text-heading-s` | 24 / 110% | -2% |
| ASH/Body/L (Hanken Grotesk 300) | `.text-body-l` | 18 / 140% | 0 |
| ASH/Body/M (Hanken Grotesk 300) | `.text-body-m` | 16 / 120% | 0 |
| ASH/Label/Mono | `.text-label-mono` | 11 / 130%, uppercase | 3% |
| ASH/UI/Logo | `.text-ui-logo` | 22 / 100% | 0 |
| ASH/Note/Handwritten | `.text-note-hand` | 30 / 100% | 0 |

Rules:

- Newsreader has an optical-size axis. Figma and browsers both set it automatically from the font size (`font-optical-sizing: auto` in `tokens.css`), so large text gets the finer display letter shapes. Keep it on auto.
- **Every text style** uses **Vertical trim: Cap height to baseline** (CSS `text-box: trim-both cap alphabetic`). Letters taller than capitals and descenders sit outside the text box, so any frame that holds text must have Clip content off. Padding and gaps are measured from cap height to baseline.
- Headings are an editorial serif, body text is a light sans (like Aptos: serif at large sizes, plain at reading sizes). Difference comes from size, not heavy weight.
- Mono labels are always uppercase and 11 px.
- Text is left-aligned. One text column is at most 640 px wide.
- Reenie Beanie appears only in the Posters archive, never on the homepage.

---

## 4. Logo

Files: `assets/brand/ash-logo.svg` (wordmark, 1263 × 515) and `assets/brand/favicon.svg` (the letter "A").

- **One color only:** Ink, or Ivory on Ink. No outlines or shadows.
- Use the favicon "A" where the space is small (under 64 px wide), for example the sidebar and the preview window.
- **Clear space:** ¼ of the logo height on every side.
- Never stretch, rotate, redraw, or recreate the logo with a font. Always use the SVG file.
- To color it in code, set the SVG paths to `fill="currentColor"` and control it with CSS `color`.
- In Figma, the logo and favicon are components ("ASH Logo", "ASH Favicon"). Scale an instance with Scale (K), not by resizing, or the shape stays the old size.

---

## 5. Layout

Current direction: **Layout B — Modular studio** (Figma frame "Layout B — v3").

- Desktop frame 1440 px. Sticky left sidebar 300 px, content column on the right, 12 px gap and 12 px outer margin.
- Content is a stack of cards: `--color-bg-raised`, `--radius-md` (10 px), padding 24 px (hero 32 px).
- Spacing scale (px): 4, 8, 12, 16, 24, 32, 45, 64, 96, 160 (`--space-*`).
- Radius: 0, 4 (small tags), 10 (cards, images), 999 (pills) (`--radius-*`).
- Separate items inside a card with 1 px `--color-border-default` lines.
- Use auto layout in Figma (and flex/grid in CSS) for spacing. Do not use absolute position to push something to an edge; use space-between instead.

---

## 6. Components

**Sidebar (top to bottom)**
1. Info, no card: favicon, date and live time ("Thursday, December 17 / Oakville, 10:58:24"), weather in mono. Centered.
2. Notification cards: icon + "Currently building" + one line; a smaller faded card behind it.
3. Nav card: Selected work, Posters, Fun space, About. Active item has a mint background.
4. Contact pill: Ink, full width.

**Buttons**
Mono uppercase label, pill shape. Primary: Ink background, Ivory text. Hover: Mint background, Ink text. One primary button per view.

**Hero**
Mono label top ("Portfolio · 2027"). Display headline "Design it.": the first word swaps between Design, Code and Ship every 3 seconds, on the same beat as the clock seconds. "it." sits at the right edge. One intro paragraph at the bottom.

**Selected work**
Left: text list (number, project name, type · year), one row per project. Right: one preview window. Default shows the favicon; on hover it shows that project's cover. All covers use one size. Label "Selected work / 03 projects" at the card bottom.

**Posters**
Poster strip plus an Index list. The archive (scanned-paper look, tape, Reenie Beanie notes) lives inside this section only.

**Fun space**
Card with a 16:9 preview: grey by default; on hover it turns to color and plays a short loop. "Play →" opens the Polaroid booth on its own page (`/fun/`) on the same site.

**About and Contact**
About: heading plus a list of facts with 1 px lines. Contact: mono links with lines.

**Footer**
Giant "Ashley Ma" in Newsreader, cropped so only the top part shows.

---

## 7. Motion and interaction

- **Mint cursor dot:** a small mint circle follows the pointer (multiply blend). Over key elements (headline, project rows, nav, buttons, contact links, posters) it grows into a 120 px circle. It is always a perfect circle. Hidden on touch screens.
- **Word swap:** every 3 seconds, synced to the clock.
- **Live clock:** Toronto time, updates every second.
- Animate only `transform` and `opacity`. No `transition: all`.
- Respect `prefers-reduced-motion`: stop the word swap and the cursor growth.

---

## 8. Voice and content

- Language: English. Plain, short sentences. Friendly and direct.
- Sentence case for headings. Mono labels are uppercase.
- Buttons start with a verb: "View work", "Play", "Read case study".
- Tagline: **Design × Front-end × AI**

**Facts must come from Ashley.** Do not invent experience, numbers, locations, links or project details. If something is missing, leave a clear placeholder and ask her. Web development, UX and product management are coursework, so do not present them as work experience. The resume file is not stored in this repo.

---

## 9. Accessibility

- Body text contrast is at least 4.5:1 (see section 2).
- Do not use color alone to show meaning.
- All images need alt text. The logo's alt text is "ASH".
- Keyboard focus must be visible: 2 px Ink outline with a 2 px offset. Hover effects also work on focus.
- The page must work at 320 px width.

---

## 10. Quick checklist

- [ ] Colors, spacing, radius and type come from `tokens.css`
- [ ] Page is paper `#F1EEE5`, cards are `#FBFAF6`
- [ ] Newsreader for headings, Hanken Grotesk for body, IBM Plex Mono for labels (Reenie Beanie only in Posters)
- [ ] Mint only for hover, active state and the Fun space section
- [ ] Logo and favicon are the SVG files
- [ ] Mono labels 11 px uppercase in grey-600 or darker
- [ ] Motion: only transform and opacity, reduced motion respected
- [ ] No invented facts

---

## Open items (ask Ashley)

- Final sidebar version (v1 / v2 / v3 in Figma). This file describes v3.
- Polaroid prints have a soft shadow in the demo. Confirm if shadows are allowed there.
- Text for "Currently building" and the notification cards.
- Project covers (one size) and the Fun space preview video (Jitter).
