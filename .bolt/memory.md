# Project memory

## Product intent & audience

- Gamified habit-tracking app (Vite + React) with a pet/companion: pet avatar with profile, XP bar, currency (coins, diamonds), six attribute icons, and stats like Focus Time / Habits Done in the header area.
- User reference (PT-BR) guided header layout: attribute icons should sit higher with more spacing, matching a reference image.

## Brand personality & voice

- Playful, game-like tone driven by pet/currency/attribute mechanics (inferred).

## Visual design & UX direction

- Header is the key visual zone: pet image + profile + XP bar at top; currencies (coins/diamonds) and six attribute icon circles close to it; stats row (Focus Time, Habits Done, etc.) below.
- Attribute icons: smaller circular badges, evenly distributed using real available width, increased gap between them, reduced vertical gap above the stats row.
- Layout uses responsive width variables at the header band level so scaling propagates correctly; avoid compressing icon rows.
- User values minimal-change iteration: adjust only the targeted region, preserve all icons, texts, data, and functionality.

## Decisions, constraints & rationale

- Two-row header structure reworked: upper band for currencies + attributes with tighter vertical padding, stats row moved up to reduce empty space; header height may grow if needed for spacing.
- Validation via build/type check after each layout edit (visual preview not always available in environment).

## Open questions & assumptions

- Exact spacing/sizing vs. the user's reference image is unverified (no visual capture); user confirmation pending.
- Six attributes assumed fixed; if count changes, icon row width distribution may need revisiting.