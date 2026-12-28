# Project memory

## Product intent & audience

- Gamified habit-tracking app (Vite + React) with a pet/companion: pet avatar with profile, XP bar, currency (coins, diamonds), six attribute icons, and stats like Focus Time / Habits Done in the header area.
- User reference (PT-BR) guided header layout: attribute icons should sit higher with more spacing, matching a reference image.

## Brand personality & voice

- Playful, game-like tone driven by pet/currency/attribute mechanics (inferred).

## Visual design & UX direction

- Header is the key visual zone: pet image + profile + XP bar at top; currencies (coins/diamonds) and six attribute icon circles close to it; stats row (Focus Time, Habits Done, etc.) below.
- Attribute icons: smaller circular badges, evenly distributed using real available width, positioned higher; small vertical offsets (~10px) are enough — avoid large shifts.
- Do NOT scale the whole app/screen width or global layout to fix a local header issue; scope changes to the targeted region only.
- User values minimal-change iteration: adjust only the targeted region, preserve all icons, texts, data, and functionality.

## Decisions, constraints & rationale

- A previous full-screen width amplification was rejected by the user and reverted; app width restored to original behavior.
- Attribute band elevation achieved via small vertical offset only, leaving coins, pet, profile, bars, and stats untouched.
- Validation via build/type check after each layout edit (visual preview not always available in environment).

## Open questions & assumptions

- Exact spacing/sizing vs. the user's reference image is unverified (no visual capture); user confirmation pending.
- Six attributes assumed fixed; if count changes, icon row width distribution may need revisiting.