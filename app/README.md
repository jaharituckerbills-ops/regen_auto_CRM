# Regen Light CRM: web app (first screen)

The **Today** tab of the staff CRM, built from the Figma file "Sovereign Detail",
frame `iPhone 13 & 14 - 2` (node `3113:103`).

Plain HTML, CSS and JavaScript modules: no build step and no dependencies, so it does not
commit us to a stack yet (see `BRIEF.md`, "Target stack — NOT DECIDED").

## Run it

ES modules need a web server (opening `index.html` from disk won't work):

```bash
python3 -m http.server 8000 --directory app
```

Then open http://localhost:8000.

## Layout

| Path | What |
|---|---|
| `index.html` | App shell and bottom tab bar |
| `styles/tokens.css` | Design tokens (`--pl-*` custom properties, per spec 11) |
| `styles/fonts.css` | Self-hosted Anton, Barlow Condensed, Clash Display |
| `styles/app.css` | Components and layout |
| `scripts/app.js` | Hash router (`#today`, `#jobs-1002`, …) and Today view rendering |
| `scripts/data/sample-today.js` | Sample data matching the design; swap for the API later |
| `assets/` | Logo, hero photo, icons and fonts exported from Figma |

## What works

- Today tab matches the Figma frame exactly at 390px wide (iPhone 13/14).
- Fluid on every screen: type, spacing, icons and buttons scale in a straight line from the
  Figma sizes at 390px to large-screen sizes at 1200px (headline 40 -> 64px, small text
  12 -> 17px, buttons 48 -> 64px), using `clamp()` tokens in `styles/tokens.css`. Below 390px
  they keep shrinking to a 280px pane without dropping under a legible minimum.
- Components also cap text to their own width (container query units), so squeezed cards
  shrink their text instead of colliding: stat values scale down while their labels wrap;
  later-today times, names and prices shrink with the row.
- Truncation: the next-up vehicle line, later-today vehicle lines and service tags stay on
  one line with "…"; the materials list stops at two lines.
- Backgrounds (hero photo, top bar, lime stat bar, tab bar) run edge to edge; content
  (logo/profile, stats, cards, buttons) stays in a centered 700px column.
- Bottom nav: compact, icon stacked over label at every size, not scaled up (Figma sizes:
  40px icon box, 6px gap, 14px label; 10px top/bottom padding on phones, 12px from 640px).
  Tabs never get narrower than 72px; below that (under ~384px wide) the row swipes sideways
  by finger, trackpad or mouse drag, sized so half a tab peeks at the edge, with a fade on
  whichever side has more tabs.
- Greeting (morning/afternoon/evening), date and job count are computed live.
- The address opens Google Maps directions; job rows, Open Job, the materials alert and the
  to-do cards link to their tabs.
- The bottom tab bar switches tabs. Jobs, Clients, Money and Settings are placeholders
  until they are designed.
- Call Out Sick asks for confirmation in an in-page dialog; it, notifications and profile are
  demo stubs (no backend yet).

## Notes

- The hero photo is the Figma export re-encoded as WebP at 1440px (95 KB) and 2560px
  (183 KB, for large screens) with a JPEG fallback, instead of the original 5.3 MB PNG.
- Font licenses: Anton and Barlow Condensed are under the SIL Open Font License; Clash Display
  is under the Fontshare (ITF) Free Font License.
