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
- Fluid on every screen: type, spacing, icons and buttons scale smoothly from the Figma
  sizes at 390px to desktop sizes at 1024px (e.g. headline 40px -> 64px, buttons 48px -> 64px),
  using `clamp()` tokens in `styles/tokens.css`.
- Backgrounds (hero photo, top bar, lime stat bar, tab bar) run edge to edge; content
  (logo/profile, stats, cards, buttons) stays in a centered 700px column.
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
- In the Figma frame, the Money and Settings nav icons have no 40px icon box, so their labels
  sit about 8px higher than the others. Here every tab uses the same box so the active
  highlight works on all of them.
- Font licenses: Anton and Barlow Condensed are under the SIL Open Font License; Clash Display
  is under the Fontshare (ITF) Free Font License.
