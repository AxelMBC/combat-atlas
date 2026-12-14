## Context

`useHeroFullscreen` (`src/pages/countries/components/CinematicHero/useHeroFullscreen.ts`) calls
`requestFullscreen` on the hero `<section>`, then `screen.orientation.lock('landscape')`, and swallows
every failure. iPhone Safari only takes `<video>` elements fullscreen (WebKit bug 206854) and has no
orientation lock, and many in-app browsers refuse element fullscreen too. On those platforms the call is
missing or rejects, so the control does nothing. The spec allowed that ("the control fails silently"),
and the 2026-06-26 `hero-native-fullscreen` design made an iOS fallback a non-goal. It rejected a CSS
rotation because it "breaks pointer/scroll coordinates and the YouTube controls".

That reason no longer holds. Since `hero-playback-controls`, the player runs with `controls: 0`, the
iframe has `pointerEvents: none`, and every control is an app-owned `IconButton` inside the hero.
Browsers hit-test transformed elements correctly, and the hero never computes pointer coordinates.

`CinematicHero.tsx` already reads `isFullscreen` to hide the bottom scrim, the headline block and the
scroll hint. It cover-sizes the iframe from `container.getBoundingClientRect()` on `resize`,
`fullscreenchange` and orientation `change`.

Page-level fixed controls the hero must cover: the back-to-landing button (`CountryPage.tsx`,
`zIndex: 1300`) and the theme/language toggles (`App.tsx`, `theme.zIndex.appBar + 1`). The loading
spinner overlay (`Spinner.scss`, `z-index: 9999`) must stay above everything. No ancestor of the hero
sets a `transform` or `filter`, so `position: fixed` on the hero is relative to the viewport.

## Goals / Non-Goals

**Goals:** On iPhone and in-app browsers, the fullscreen control shows the video covering the screen in
landscape, like the YouTube app, with the same exit control. Native fullscreen stays untouched wherever
it works.

**Non-Goals:**

- Hiding Safari's toolbar or the iOS status bar (impossible from a page).
- Exiting with the back gesture or `Esc`.
- Detecting in-app browsers that resolve `requestFullscreen` without actually showing fullscreen.

## Decisions

### 1. Fall back to an in-page fullscreen with a CSS quarter turn

When native fullscreen is unavailable or rejected, the hero becomes `position: fixed` over the
viewport. While the viewport is in portrait it is also rotated 90° clockwise and sized to the swapped
viewport, so the video reads landscape.

Alternatives it beat:

- **Hide the control where fullscreen is unsupported.** Honest and cheap, but iPhone viewers get
  nothing.
- **Hand fullscreen to YouTube's player (`fs: 1`).** It needs YouTube's controls back, which
  `hero-playback-controls` forbids. It also has no trigger from outside a cross-origin iframe.
- **Leave it inert (current spec).** That is the bug.

Rotating clockwise puts the video's top on the screen's right edge. The viewer turns the phone
counter-clockwise and the home indicator ends on the right, which is the landscape iOS video players
use.

### 2. The hook owns the mode; the component stays declarative

`useHeroFullscreen` adds an `isInPageFullscreen` state and returns
`{ isFullscreen, isInPageFullscreen, toggleFullscreen }`. `isFullscreen` is true in either mode, so every
existing reader (scrim, headline, scroll hint, icon, label) works unchanged.

Toggle order:

1. In-page active → leave in-page.
2. `document.fullscreenElement` set → exit native, as today.
3. Otherwise enter:
   - Try native when the element has a `requestFullscreen` function and `document.fullscreenEnabled`
     is not `false`.
   - Otherwise, or when that request's promise rejects, enter in-page.

The orientation lock still runs only after native resolves. `UseHeroFullscreenResult` in
`CinematicHero.types.ts` gains the flag.

### 3. Scroll lock as an effect keyed on the in-page flag

While `isInPageFullscreen` is true, an effect records `window.scrollY` and the body's inline `overflow`,
and sets `overflow: hidden` on the body, the same element MUI's Modal locks.

- **Cleanup** restores the inline value, so unmounting (navigating away) always releases the lock.
- **Exit through the control** also scrolls back to the recorded position. The hero leaves the document
  flow while fixed, and the page height changes under it.
- **Unmount** does not scroll, so it never moves the page being navigated to.

### 4. Styles on the hero container

When `isInPageFullscreen` is set, the `sx` adds:

- `position: 'fixed'`, `inset: 0`, `height: 'auto'`.
- A `zIndex` above `theme.zIndex.modal` (the back button's 1300) and below the spinner's 9999.
- Under a named `PORTRAIT_VIEWPORT = '@media (orientation: portrait)'` constant, next to the existing
  `HOVER_CAPABLE_POINTER`. It is an orientation query, not a width query, so the `sx` breakpoint rule
  doesn't cover it:
  - `inset: 'auto'`, `top: '50%'`, `left: '50%'`.
  - `width: '100dvh'`, `height: '100vw'`.
  - `transform: 'translate(-50%, -50%) rotate(90deg)'`.

The media query flips the rotation by itself when the phone turns; no JS listens for it.

### 5. Iframe sizing from the layout box

`sizeIframe` reads `container.clientWidth` and `container.clientHeight` instead of
`getBoundingClientRect()`. The bounding rect of a rotated element is its on-screen box, with width and
height swapped, which would size the video for portrait and leave black bands. The layout size ignores
transforms and is identical for an unrotated hero.

Entering or leaving in-page fullscreen fires no `fullscreenchange`, so `CinematicHero` also runs
`sizeIframe` in an effect on `isFullscreen` changes.

The orientation `change` handler's guard (`document.fullscreenElement === containerRef.current`) is
dropped: `resize` already re-sizes unconditionally, and `sizeIframe` is idempotent.

## Risks / Trade-offs

- **Safari's toolbar and the status bar stay visible,** along one long edge in the rotated view →
  accepted. `100dvh` tracks the visible height, so the video still covers the area between the bars.
- **iOS Safari's `dvh` and fixed-position behavior around its floating toolbar varies by version** →
  the manual check on a real iPhone decides. If the rotated hero overflows, switch the rotated size to
  the visual viewport (`window.visualViewport`) in a follow-up.
- **A future ancestor with `transform` or `filter` would pin the fixed hero to that ancestor** →
  noted here. The manual check catches it as a hero that no longer covers the screen.
- **The back gesture leaves the page instead of leaving fullscreen** → accepted. The cleanup releases
  the scroll lock, so the next page scrolls.

## Open Questions

- Which device showed the bug. If Android Chrome with the link opened directly also fails, that is a
  separate native-path defect to debug on the device (`chrome://inspect`). This change does not fix it.
