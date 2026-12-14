# Review: hero-in-page-fullscreen

Snapshot: 0cea318109b3a09cc80ed097dd133424046a38bf

1. [minor] src/pages/countries/components/CinematicHero/useHeroFullscreen.ts:51 — the scroll position before entering is read in a passive effect, after the commit that already made the hero `position: fixed`; the page is then shorter by the hero's height, so on a page under ~3 viewports with the user scrolled part-way into the hero the browser may have clamped `scrollY`, and leaving scrolls back to the clamped value instead of the original · fixed
   Fix: record `window.scrollY` in a ref inside `enterInPage` (line 75), before `setIsInPageFullscreen(true)`, and have the effect's cleanup scroll back to that ref; keep the body-overflow save/restore in the effect. Add a test that the value recorded at entry is the one restored at exit.

## Decisions

- Focus is not contained during in-page fullscreen: Tab reaches the covered back button, theme/language toggles and page links (and focusing them scrolls the page behind). Only keyboard users on the fallback path are affected. Decide whether to mark the rest of the page `inert` while in in-page mode, or accept it next to the "no Esc / back-gesture exit" trade-off.
- iOS 15 and older ignore `overflow: hidden` on body for touch scrolling, so the page behind can still scroll there (the exit scroll-back masks it). The design's risk list doesn't mention it; note it as accepted or leave it.
