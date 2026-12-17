# DESIGN.md — Lucimar S.R.L. Demo

## Direction & Personality
2027 Nordic Grid & Utility Engineering: clean architectural daylight (`#F7F8FA` / `#FFFFFF`) paired with Slate Midnight (`#0B1220`) telemetry sections, Cobalt Grid Blue (`#0A369D`) actions, and Safety Amber (`#B45309`) technical status cues.

## Typography
- Display: `"Plus Jakarta Sans Variable"`, sans-serif
- Body: `"DM Sans Variable"`, sans-serif
- Tabular / Specs (`0.4kV–20kV`, `ISO 9001`, `01`–`29`): `"JetBrains Mono Variable"`, monospace
- Type scale floor: `12px` (`text-xs`), `14px` (`text-sm`), `16px` (`text-base`), `18px` (`text-lg`), `20px` (`text-xl`), `30px` (`text-3xl`), `36px` (`text-4xl`), `48px` (`text-5xl`). No arbitrary off-ramp micro-sizes below `12px`.

## Craft Rules
- Icons from `lucide-react` exclusively (no raw emojis).
- No ALL-CAPS eyebrows above headings, no gradient text, no neon glows, no single-side `border-l-4` bars.
- Strict single-row header (`flex-nowrap`, `whitespace-nowrap`, `shrink-0`) on desktop/tablet/mobile.
- `prefers-reduced-motion: reduce` disables canvas loops, scroll reveals, marquee animation, and pointer parallax.
