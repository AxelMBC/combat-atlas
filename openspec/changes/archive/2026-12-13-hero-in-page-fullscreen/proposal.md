## Why

The hero's fullscreen control does nothing on iPhone and in in-app browsers (WhatsApp, Instagram, Facebook): iPhone Safari only takes `<video>` elements fullscreen and has no orientation lock, so `requestFullscreen` on the hero section is missing or rejected and `useHeroFullscreen` swallows it. Phone viewers, the bulk of shared-link traffic, get a dead button instead of a landscape video like YouTube's.

## What Changes

- When native fullscreen is unavailable or rejected, the control falls back to an in-page fullscreen: the hero covers the viewport above every page control and the page stops scrolling.
- While in in-page fullscreen with the viewport in portrait, the hero is shown rotated a quarter turn so the video fills the screen in landscape, as the YouTube app does; physically turning the phone to landscape drops the rotation and the video still fills the screen.
- The hero treats in-page fullscreen exactly like native fullscreen: the fullscreen icon and label switch to exit, and the bottom scrim, country headline and scroll hint hide.
- The iframe cover-sizing measures the hero's layout box instead of its on-screen box, so a rotated hero is covered with no black gaps.
- Native fullscreen and the landscape lock stay as they are on desktop, Android and iPad.

## Capabilities

### New Capabilities

- none

### Modified Capabilities

- `hero-fullscreen`: "Graceful degradation on unsupported platforms" no longer leaves the control inert when fullscreen is unsupported; a new in-page fullscreen fallback requirement defines what happens instead.

## Out of Scope

- Hiding Safari's toolbar or iOS's status bar, which a web page cannot do on iPhone.
- Exiting in-page fullscreen with the browser's back gesture or with `Esc`; the fullscreen control is the exit.
- Handing fullscreen to YouTube's own player, which `hero-playback-controls` rules out.
- Any change to native fullscreen on platforms where it already works.

## Impact

- `src/pages/countries/components/CinematicHero/useHeroFullscreen.ts`: fallback state, scroll lock and its cleanup.
- `src/pages/countries/components/CinematicHero/CinematicHero.types.ts`: `UseHeroFullscreenResult` gains the in-page flag.
- `src/pages/countries/components/CinematicHero/CinematicHero.tsx`: in-page fullscreen styles on the hero container, iframe sizing from the layout box, re-sizing when the mode changes.
- `src/pages/countries/components/CinematicHero/useHeroFullscreen.test.ts`: the "API unavailable" case now expects the fallback.
- No new dependencies, requests or i18n keys.
