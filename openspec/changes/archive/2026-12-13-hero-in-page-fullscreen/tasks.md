# Fall back to an in-page landscape fullscreen for the hero where native fullscreen is missing

## 1. Hook

- [x] 1.1 In `CinematicHero.types.ts`, add `isInPageFullscreen: boolean` to `UseHeroFullscreenResult`
- [x] 1.2 In `useHeroFullscreen.ts`, add the `isInPageFullscreen` state and return `isFullscreen` as native-or-in-page
- [x] 1.3 Rework `toggleFullscreen` to the order in design §2: leave in-page; else exit native; else try native when `requestFullscreen` is a function and `document.fullscreenEnabled !== false`, entering in-page when it is not or when the request rejects (keep `lockLandscape` on native success only)
- [x] 1.4 Add the scroll-lock effect keyed on `isInPageFullscreen` (design §3): record `scrollY` and the body's inline `overflow`, set `overflow: hidden`, restore it in cleanup, and scroll back to the recorded position only when leaving through the toggle

## 2. Hero

- [x] 2.1 In `CinematicHero.tsx`, add a `PORTRAIT_VIEWPORT` media-query constant beside `HOVER_CAPABLE_POINTER`
- [x] 2.2 Apply the in-page styles of design §4 to the hero container when `isInPageFullscreen` is true: fixed over the viewport with a `zIndex` above `theme.zIndex.modal` and below the spinner, and the portrait quarter turn under `PORTRAIT_VIEWPORT`
- [x] 2.3 Make `sizeIframe` read `container.clientWidth` / `clientHeight` instead of `getBoundingClientRect()`
- [x] 2.4 Run `sizeIframe` when `isFullscreen` changes, and drop the `document.fullscreenElement` guard from the orientation `change` handler

## 3. Tests

- [x] 3.1 In `useHeroFullscreen.test.ts`, replace "does not throw when the fullscreen API is unavailable" with: toggling without `requestFullscreen` enters in-page (`isFullscreen` and `isInPageFullscreen` true) and locks body scroll
- [x] 3.2 Add: a rejected `requestFullscreen` enters in-page
- [x] 3.3 Add: toggling again leaves in-page, restores the body's previous `overflow` and scrolls back to the recorded position
- [x] 3.4 Add: unmounting while in-page restores the body's `overflow` without scrolling
- [x] 3.5 Add: when `requestFullscreen` resolves, in-page stays false (the existing native tests keep passing)

## 4. Verification

- [x] 4.1 Run `/axl:verify`
- [x] 4.2 On an iPhone in Safari, held in portrait, open a country page and tap ⛶: the video covers the screen rotated so it reads landscape when the phone is turned counter-clockwise, with no black bands; the back button and the theme/language toggles are not visible; swiping on the video does not scroll the page
- [x] 4.3 In that state, tap mute and the centre play/pause: both work; the bottom scrim, country headline and scroll hint are not shown; the ⛶ button shows the compress icon
- [x] 4.4 With rotation lock off, turn the iPhone to landscape and back: the video fills the screen unrotated in landscape and rotated in portrait, with no black bands after each turn
- [x] 4.5 Tap the compress icon: the hero returns to its normal layout at the top of the page and the page scrolls again
- [x] 4.6 Open the same country link from inside WhatsApp or Instagram on a phone and tap ⛶: the in-page fullscreen appears instead of nothing
- [x] 4.7 On desktop Chrome and on Android Chrome, tap ⛶: native fullscreen as before, and on Android the screen locks to landscape
