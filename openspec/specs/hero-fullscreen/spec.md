# hero-fullscreen Specification

## Purpose

Let users watch the cinematic hero video in the browser's native fullscreen mode, matching the behavior of a normal YouTube video, including landscape orientation on mobile, while degrading gracefully on platforms that lack fullscreen or orientation APIs.

## Requirements

### Requirement: Native fullscreen toggle

The cinematic hero SHALL provide a control that enters and exits the browser's native
fullscreen mode for the hero container, so the video fills the entire screen as it does on a
normal YouTube video.

#### Scenario: Entering fullscreen

- **WHEN** the user activates the fullscreen control while not in fullscreen
- **THEN** the hero container enters native fullscreen and the video iframe is cover-sized to
  fill the screen with no letterboxing bars

#### Scenario: Exiting fullscreen

- **WHEN** the user activates the fullscreen control while in fullscreen (or presses the
  browser's exit-fullscreen gesture, e.g. `Esc`)
- **THEN** native fullscreen is exited and the hero returns to its normal in-page layout

### Requirement: Mobile landscape orientation in fullscreen

On devices that support the Screen Orientation API, the hero SHALL lock the screen to
landscape orientation when entering fullscreen and SHALL release that lock when exiting
fullscreen, matching native YouTube behavior.

#### Scenario: Entering fullscreen on a phone held in portrait

- **WHEN** a mobile user enters hero fullscreen while holding the phone in portrait
- **THEN** the screen rotates to landscape and the video fills the screen in landscape

#### Scenario: Rotating the device while in fullscreen

- **WHEN** the user physically rotates the phone while the hero is in fullscreen landscape
- **THEN** the video remains filling the screen and re-sizes to cover the new dimensions
  without leaving black gaps

#### Scenario: Exiting fullscreen restores orientation

- **WHEN** the user exits hero fullscreen
- **THEN** the orientation lock is released and the page returns to the device's normal
  orientation behavior

### Requirement: Graceful degradation on unsupported platforms

The hero fullscreen control SHALL function without throwing on platforms that do not support fullscreen and/or the Screen Orientation API (e.g. desktop browsers, iOS Safari), and SHALL fall back to in-page fullscreen wherever native fullscreen is unavailable or rejected.

#### Scenario: Orientation lock unsupported

- **WHEN** the user enters fullscreen on a platform where orientation locking is unsupported
  or rejected
- **THEN** fullscreen still works and the unsupported orientation lock is ignored without
  surfacing an error to the user

#### Scenario: Fullscreen unsupported

- **WHEN** the platform does not support the fullscreen API, or rejects the request to take the hero fullscreen
- **THEN** no error surfaces to the user and the hero enters in-page fullscreen instead of staying in its normal layout

### Requirement: In-page fullscreen fallback

The cinematic hero SHALL, wherever native fullscreen is unavailable or rejected, enter an in-page fullscreen in which the hero covers the whole viewport above every other page control, the page behind it does not scroll, the video reads in landscape, and every hero behavior that depends on fullscreen treats the hero as fullscreen.

#### Scenario: Entering on a phone held in portrait

- **WHEN** a user on a platform without native element fullscreen (e.g. iPhone Safari, an in-app browser) activates the fullscreen control while the viewport is in portrait
- **THEN** the hero covers the whole viewport, above the back-to-landing button and the theme and language toggles
- **AND** the hero is shown rotated a quarter turn clockwise, so the video reads in landscape with its top along the screen's right edge
- **AND** the video covers the rotated hero with no black gaps
- **AND** the page behind the hero does not scroll

#### Scenario: Hero in in-page fullscreen

- **WHEN** the hero is in in-page fullscreen
- **THEN** the fullscreen control shows its exit icon and its exit label
- **AND** the bottom scrim, the country headline and the scroll hint are hidden, as in native fullscreen
- **AND** the play/pause and mute controls keep working

#### Scenario: Turning the phone while in in-page fullscreen

- **WHEN** the viewport turns from portrait to landscape, or back, while the hero is in in-page fullscreen
- **THEN** the hero is unrotated while the viewport is in landscape and rotated while it is in portrait
- **AND** the video covers the hero with no black gaps after each turn

#### Scenario: Exiting in-page fullscreen

- **WHEN** the user activates the fullscreen control while the hero is in in-page fullscreen
- **THEN** the hero returns to its normal in-page layout, unrotated
- **AND** the page scrolls again and sits at the scroll position it had before entering

#### Scenario: Leaving the page while in in-page fullscreen

- **WHEN** the user navigates away from the country page while the hero is in in-page fullscreen
- **THEN** the page they land on scrolls normally
