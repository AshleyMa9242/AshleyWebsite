# CLAUDE.md — AshleyWebsite rules

Portfolio site for Ashley Ma (ashleymadesign.com). Plain HTML / CSS / JS, deployed on Vercel. The owner is a beginner and edits the code herself, so keep everything simple and readable.

## Source of truth
- Figma file **PortfolioDesign**: https://www.figma.com/design/y5V8aIqmdl1Vg8T7e9GwVI/PortfolioDesign
  - Homepage = frame **"Layout B — v4 · greeting"** on page "ASH Portfolio". Ignore older frames (v1–v3).
  - Specs = page **"designSystem"** (color, typography, spacing, radius, icons & logos).
- `css/tokens.css` mirrors the Figma variables and text styles. `docs/brand-guidelines.md` explains the rules.
- If something in the code and Figma disagree, ask the owner. Do not guess.

## Stack (do not change without asking)
- Plain CSS. **No Tailwind, no frameworks, no build step.**
- Files: `index.html`, `project.html`, `work.html`, `css/tokens.css`, `css/style.css`, `js/site.js`, `js/project.js`.
- Load order in HTML: Google Fonts → `css/tokens.css` → `css/style.css`.
- Fonts: Newsreader (display + headings), Hanken Grotesk 300 (body), IBM Plex Mono (labels), Inter (logo), Reenie Beanie (poster notes only).

## Tokens
- Use only variables from `tokens.css`: `--color-*`, `--space-*`, `--radius-*`, `--font-*`, and the `.text-*` classes.
- No raw hex values and no new colors. Icons use `--color-icon-*`.
- Every `.text-*` class uses cap-height trim (`text-box: trim-both cap alphabetic`), the same as Figma's vertical trim.

## Assets
- Brand: `assets/brand/ash-logo.svg`, `assets/brand/favicon.svg`.
- Organization logos: `assets/logo/` (square tile 40×40, radius 8, 0.5px `--color-border-default`, image covers the tile).
- Images: `assets/images/<project>/`, videos: `assets/videos/`. File names are kebab-case.

## Code style
- Simple, readable code. Short plain-English comment above each section.
- Do not add features the owner did not ask for (no extra keyboard handlers, scroll tricks, etc.).
- Animate only `transform` and `opacity`. Never `transition: all`. Respect `prefers-reduced-motion`.
- Every clickable element needs hover and focus-visible states.

## Workflow
- Ask before anything unclear. Do not guess content, numbers or links.
- Commit in small steps with clear messages. **Never `git push`** unless the owner asks.
- After a change, list what still does not match Figma.
