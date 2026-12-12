# Poster redesign of wespacker.co.uk

Status: approach and design approved by Wes in conversation, 2026-12-12.

## Intent

Wes finds the site lifeless and boring. The copy is warm and funny; the design
isn't. Our reading of the aim (proposed to Wes, not stated by him): someone from a
small charity should land here, like Wes, and feel comfortable emailing.

## Goals

- The site looks like a hand-printed poster on a café noticeboard.
- "Guerrilla Training" looks as mischievous as it sounds.
- Every page gets the new look, at a volume that suits it.

## Non-goals

- No copy rewrites and no new pages.
- No change to hosting, the build tool or the blog workflow.

## Anti-goals

- Looking like a generic template, or so loud it stops being readable.
- Breaking the "no trackers, ads or cookies" promise.

## Constraints

- Static Eleventy site. The existing Content-Security-Policy stays as it is:
  no scripts, no inline styles, nothing loaded from other sites.
- Fonts are served from this site, under an open licence, with the licence included.
- Works on phones, in light and dark mode, and by keyboard.
- Text contrast meets WCAG AA. Motion stops under `prefers-reduced-motion`.
- Drawings are original SVGs; decorative ones are hidden from screen readers.

## Approaches

1. **Warm up the current design**: add colour and a better font. Least work, but
   keeps the flat structure that makes the site dull.
2. **Replace it with the poster look**: more work, and gives up the calm
   Scandinavian style adopted on 2026-11-27. **Picked by Wes.**

## Design

- **Colour:** warm paper background with solid blocks of coffee brown, tomato red
  and mustard.
- **Lettering:** big, chunky poster headlines; plain, readable body text.
- **Homepage top:** the coffee line fills the screen beside a bold drawing of a
  steaming mug, with a "Free for charities" stamp at an angle.
- **What I can show you:** a wall of colourful, slightly wonky cards, each with a
  small drawing.
- **How it works:** three illustrated steps, including the sandwich.
- **What it costs:** a café menu board.
- **Bigger jobs:** a quieter version of the same look.
- **Beyond work:** a livelier version.
- **Blog, posts and 404:** the shared look, with reading comfort first.
- **Movement:** rising steam, and cards that tilt on hover, in CSS only.

The only new wording is the "Free for charities" stamp, which restates the offer.

## Left to the builder

Exact shades, font choice, drawing details, spacing and breakpoints. A photo of Wes
is welcome later, but the design must be complete without one.

## Added during the build, at Wes's request

- Lettering changed to League Gothic capitals with Source Sans 3 for reading text.
- Beyond work gained new content: photos, a profile timeline, a Press section and a
  piece on Ch'an Buddhism. This replaces the "no copy rewrites" non-goal for that page.
- A portrait on the homepage and Bigger jobs.
- Wes confirmed on 2026-12-12 that all photos have permission.

## Update: colours

Wes chose a more muted scheme, "Oats and rust", from six mock-ups: near-black ink, rust and oatmeal on warm paper. It replaces the coffee, tomato red and mustard described above. The values are at the top of `src/style.css`.
