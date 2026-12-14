## ADDED Requirements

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

## MODIFIED Requirements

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
