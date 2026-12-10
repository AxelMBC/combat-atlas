# Review: compact-landing-bill

Snapshot: 6304f4fac1a22614b026d119390d2e494ffc56f0

1. [minor] src/pages/Landing/LandingStage/LandingStage.tsx:18 — on `md` the globe is `min(64vw, 82svh)` but its stage is
   only `100vw - max(400px, 28%)`, so below about 1110 px wide (when tall enough) the globe is wider than its column: at
   900×700 the stage is 500 px and the globe 574 px, at 1024×768 624 px vs 630 px, at 1024×1366 624 px vs 655 px. It is
   centred, so ~37 px slides under the bill's padding and the rest is cut off by `overflow: hidden` on `<main>`
   (Landing.tsx:151) as a straight edge on the sphere's right side. Before the change it fitted (414 px in a 480 px
   stage at 900 wide). · fixed — the stage is an `inline-size` container on `md` (LandingStage.tsx:44) and the globe
   is `min(88cqw, 82svh)` (LandingStage.tsx:18): 440 px in a 500 px stage at 900×700, 549 px in 624 px at 1024×768
   Fix: cap the `md` size by the stage as well, e.g. `md: 'min(64vw, 100vw - max(400px, 28vw), 82svh)'`, or make the
   stage a container on `md` (`containerType: { xs: 'size', md: 'inline-size' }`) and use `min(88cqw, 82svh)`.

## Decisions

- The delta says the stage "SHALL fill the rest of the width" but never that the globe fits inside it on `md`; adding
  "the globe fits within its stage" to the "Wide desktop viewport" scenario, or a 900×700 / 1024×768 globe scenario,
  would cover finding 1.
- With the 400 px floor the column is 28% only from about 1430 px wide (29.3% at 1366, 31% at 1280, 44% at 900). The
  scenarios hold, but the requirement's "a column 28% of the viewport wide" could say the 400 px floor wins below that.
- `NAME_SIZE` uses `7vh` while the stage uses `svh`; it used `vh` before too, so only a consistency question.
