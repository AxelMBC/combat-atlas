# Review: mobile-landing-caption

Snapshot: 8f39f28067b48bdc87932d60ef7a8ae9645dc371

No findings.

## Decisions

- `PHONE_CAPTION_HEIGHT` (2.75rem) in `LandingStage.tsx` reserves the caption row from the caption's type in `StagePortrait.tsx` (two lines at 0.95rem and 0.85rem, line-height 1.5 = 2.7rem). If that type grows or a fighter name wraps, the globe and caption outgrow the phone stage; revisit the constant, or give the globe its own `minmax(0, 1fr)` row, when the caption's type changes.
