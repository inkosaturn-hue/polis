# Project memory

## Product intent & audience

- Browser-based (Vite + React) recreation of an existing Android habit/gamification app used as the visual reference.
- UI is in Portuguese; the user's primary concern in this turn was pixel-accurate header layout matching reference screenshots, not features or data.

## Brand personality & voice

- Playful gamification aesthetic: colorful attribute icons, coins, diamonds, pet companion, progress bars (life/experience).
- Tone of reference UI: compact, game-like, friendly.

## Visual design & UX direction

- Reference design width: 832 px; scale proportionally for other widths (prefer real sizing/scale factors, never `transform: scale()` or negative margins).
- Six attribute circles: uniform 75 px diameter, 3 px gap (centers ~78 px apart), group width = (6×75)+(5×3) = 465 px (~56% of screen width). Centers at ~27.8%, 37.1%, 46.5%, 55.9%, 65.1%, 74.4% of width. Flexbox row, `width: max-content`, icons centered, individual progress arcs preserved, numbers centered below each circle. Container must have full available width — never `space-between` in a narrow container.
- Header vertical order: "Today" title + date → user avatar + life/XP bars → coins/diamonds indicators + attribute circles (same horizontal band; currency indicators to the left of circles) → attribute numbers → lower progress indicators.
- Life/XP bars: start ~X=230; life ends ~X=656, XP ends ~X=564; ~42 px tall, left circular indicators overlapping bar starts, bars horizontally aligned with regular vertical spacing.
- Avatar: user avatar left of bars (smaller), pet on right (larger, own visual region, must not compress the attribute row). Names below each avatar.
- Target header (blue region) height ≈ 563 px at reference width — keep vertical spacing compact; fix spacing before shrinking text.
- Overall: avoid overlapping elements, negative margins, and excessive empty vertical gaps.

## Decisions, constraints & rationale

- Layout-only changes requested: do not alter functionality, icons, or displayed data.
- Fix container width first, then circle sizes — resizing icons alone doesn't solve distribution.
- Prior fix applied: app max width up to 832 px; attributes use 75 px/3 px spec; coins/bars/pet in separate regions; math verified against reference coordinates. No interactive visual verification available in the environment (only automated type/build checks).

## Open questions & assumptions

- Assumed the 832 px reference measurements can be linearly scaled to smaller viewports; exact behavior on very narrow screens unverified visually.
- Precise colors/typography of the original app not yet captured in memory; may need confirmation from user or reference assets.