# Poster Redesign Implementation Plan

> **For agentic workers:** built natively in one session, at Wes's "run with it". Steps use checkbox (`- [ ]`) syntax.

**Goal:** Replace the calm look with a hand-printed café-noticeboard poster look on every page.

**Architecture:** One stylesheet driven by colour tokens, with full-width bands. Drawings are inline SVG partials whose colour fills sit slightly off their ink lines, like a misregistered print. Tests check the built site.

**Tech Stack:** Eleventy 3, Nunjucks, plain CSS, `node --test` (no new dependencies).

**Spec:** [2026-12-12-poster-design.md](../specs/2026-12-12-poster-design.md)

## Global Constraints

- `src/_headers` is unchanged: no scripts, no inline styles, nothing loaded from other sites.
- Existing wording stays the same. The only new text is the "Free for charities" stamp.
- Text contrast is at least 4.5:1 in light and dark mode.
- All motion sits inside `@media (prefers-reduced-motion: no-preference)`.
- Headlines use League Gothic in capitals and body text uses Source Sans 3 (picked by Wes from mock-ups), both OFL, self-hosted in `src/fonts/` with licences.

## Review Focus

- 320px-wide phone: no sideways scrolling, including the long email button.
- Dark mode: every band stays legible.
- Reduced motion: nothing moves, and the steam is still drawn.
- Fonts fail to load: layout holds with fallback fonts.
- Screen reader: drawings are silent and card text reads as before.

### Task 1: Tests, fonts and shared look

**Files:** create `test/site.test.js`, `src/fonts/*`; modify `package.json`, `eleventy.config.js`, `src/style.css`, `src/_includes/base.njk`

- [x] Write tests: no `<script>`, `<style>` or `style=`; local assets exist; SVGs have `aria-hidden="true"`; colour pairs meet 4.5:1; animation is gated
- [x] Run `npm test` and see it fail
- [x] Add fonts, tokens, bands, header and footer

### Task 2: Homepage

**Files:** modify `src/index.njk`; create `src/_includes/art/*.svg`

- [x] Hero with mug, steam and stamp; tool card wall; illustrated steps; menu board

### Task 3: Other pages

**Files:** modify `src/bigger-jobs.njk`, `src/beyond-work.njk`, `src/blog.njk`, `src/404.njk`, `src/_includes/post.njk`, `README.md`

- [x] Quiet Bigger jobs, lively Beyond work, readable blog and posts
- [x] `npm test` passes; compare wording with `main`; screenshots checked at desktop and phone widths, light and dark
